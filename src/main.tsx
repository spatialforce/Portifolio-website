import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Built pages already hold the page as HTML (tools/prerender.mjs): take it over in place.
// In npm run dev the page is empty, so draw it from scratch.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
