// Builds the LiteLLM proxy config for free models, picking the strongest coding model each provider offers today.
// Reads NVIDIA_API_KEY, GEMINI_API_KEY, OPENROUTER_API_KEY, GROQ_API_KEY, COHERE_API_KEY. Writes litellm.json and prints the chain.
import { writeFileSync } from 'node:fs';

const NVIDIA_PREFS = [/qwen3-coder/i, /kimi-k2/i, /glm-?5/i, /deepseek-v[3-9]/i, /glm-?4\.[5-9]/i, /qwen3.*235b/i, /gpt-oss-120b/i];
const GROQ_PREFS = [/kimi-k2/i, /gpt-oss-120b/i, /qwen3-32b/i, /llama-3\.3-70b/i];
const COHERE_PREFS = [/^command-a-\d/i, /^command-r-plus/i];
const OPENROUTER_PREFS = [/qwen3-coder.*:free/i, /glm.*:free/i, /kimi.*:free/i, /deepseek.*:free/i, /devstral.*:free/i];

async function ids(url, headers) {
  try {
    const r = await fetch(url, { headers });
    if (!r.ok) return [];
    const j = await r.json();
    return (j.data || j.models || []).map((m) => m.id || (m.name || '').replace(/^models\//, ''));
  } catch { return []; }
}
const pick = (list, prefs) => {
  for (const p of prefs) {
    const hit = list.filter((id) => p.test(id)).sort().reverse()[0];
    if (hit) return hit;
  }
  return null;
};

const chain = [];
const env = process.env;

if (env.NVIDIA_API_KEY) {
  const m = pick(await ids('https://integrate.api.nvidia.com/v1/models', { Authorization: `Bearer ${env.NVIDIA_API_KEY}` }), NVIDIA_PREFS);
  if (m) chain.push({ model: `nvidia_nim/${m}`, api_key: 'os.environ/NVIDIA_API_KEY' });
}
if (env.GEMINI_API_KEY) {
  // Free keys list Pro models they cannot call (404), so use Flash, then Flash-Lite (largest free quota).
  const list = await ids(`https://generativelanguage.googleapis.com/v1beta/models?key=${env.GEMINI_API_KEY}`, {});
  const stable = list.filter((id) => /^gemini-[\d.]+-flash(-lite)?$/.test(id));
  const byVer = (a, b) => parseFloat(b.split('-')[1]) - parseFloat(a.split('-')[1]);
  const flash = stable.filter((id) => id.endsWith('-flash')).sort(byVer)[0];
  const lite = stable.filter((id) => id.endsWith('-flash-lite')).sort(byVer)[0];
  for (const m of [flash, lite].filter(Boolean)) chain.push({ model: `gemini/${m}`, api_key: 'os.environ/GEMINI_API_KEY' });
}
if (env.OPENROUTER_API_KEY) {
  const m = pick(await ids('https://openrouter.ai/api/v1/models', {}), OPENROUTER_PREFS);
  if (m) chain.push({ model: `openrouter/${m}`, api_key: 'os.environ/OPENROUTER_API_KEY' });
}

if (env.COHERE_API_KEY) {
  const m = pick(await ids('https://api.cohere.com/v1/models?endpoint=chat', { Authorization: `Bearer ${env.COHERE_API_KEY}` }), COHERE_PREFS);
  if (m) chain.push({ model: `cohere_chat/${m}`, api_key: 'os.environ/COHERE_API_KEY' });
}

if (env.GROQ_API_KEY) {
  const m = pick(await ids('https://api.groq.com/openai/v1/models', { Authorization: `Bearer ${env.GROQ_API_KEY}` }), GROQ_PREFS);
  if (m) chain.push({ model: `groq/${m}`, api_key: 'os.environ/GROQ_API_KEY' });
}
if (!chain.length) {
  console.error('No free model available: add NVIDIA_API_KEY, GEMINI_API_KEY, OPENROUTER_API_KEY, GROQ_API_KEY or COHERE_API_KEY as repo secrets.');
  process.exit(1);
}

const names = chain.map((_, i) => (i === 0 ? 'growth' : `growth-${i}`));
const config = {
  model_list: chain.map((p, i) => ({ model_name: names[i], litellm_params: p })),
  litellm_settings: { drop_params: true },
  router_settings: { num_retries: 4, retry_after: 60, fallbacks: names.length > 1 ? [{ growth: names.slice(1) }] : [] },
  general_settings: { master_key: 'sk-growth-local' },
};
writeFileSync(process.argv[2] || 'litellm.json', JSON.stringify(config, null, 2));
console.log('Free model chain: ' + chain.map((c) => c.model).join(' -> '));
