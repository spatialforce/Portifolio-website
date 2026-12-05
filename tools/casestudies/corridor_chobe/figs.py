"""Charts for the Hwange-Chobe corridor (same three as ../corridor/maps.py)."""

import json, pandas as pd, matplotlib.pyplot as plt, os

os.makedirs("out", exist_ok=True)

AUTHOR = "© Kudzanai Chakavarika"

SM = json.load(open("data/summary.json")); PROF = pd.read_csv("data/profile.csv")

COL = {"Tree cover": "#2f6b2f", "Shrubland": "#a9b85a", "Grassland": "#e8d98a", "Cropland": "#e08a3c"}



def chart(title, ylab, xlab=None, size=(7.2, 4.4)):

    fig, ax = plt.subplots(figsize=size, dpi=200)

    ax.text(0.5, 1.05, title, transform=ax.transAxes, ha="center", fontsize=12.5, fontweight="bold")

    ax.set_ylabel(ylab, fontsize=10.5); ax.tick_params(labelsize=10)

    if xlab: ax.set_xlabel(xlab, fontsize=10.5)

    for sp in ("top", "right"): ax.spines[sp].set_visible(False)

    ax.grid(axis="y", color="#e5e5e5", lw=0.6); ax.set_axisbelow(True)

    return fig, ax



def done(fig, ax, name, y=-0.16):

    ax.text(1, y, AUTHOR, transform=ax.transAxes, ha="right", fontsize=7.5, color="#777777")

    fig.savefig(f"out/{name}.png", dpi=200, bbox_inches="tight", pad_inches=0.15, facecolor="white"); plt.close(fig); print("saved", name)



d = SM["lcp"]["lc_km"]; k = sorted(d, key=lambda x: -d[x])

fig, ax = chart("Land Cover Along the Least-Cost Path", "Length of path (km)")

ax.bar(k, [d[x] for x in k], width=0.5, color=[COL.get(x, "#888") for x in k])

for i, x in enumerate(k): ax.text(i, d[x] + 1.5, f"{d[x]:g} km", ha="center", fontsize=10.5)

ax.set_ylim(0, 110); done(fig, ax, "fig1_path_cover")



s = PROF.cost.rolling(15, center=True, min_periods=1).mean()

fig, ax = chart("Resistance Along the Least-Cost Path", "Cost per cell", "Distance from Hwange National Park (km)", size=(8.4, 4.2))

ax.plot(PROF.km, s, color="#0b6e4f", lw=2)

med = SM["cost"]["median"]; ax.axhline(med, color="#7f1d0e", lw=1.2)

ax.text(PROF.km.max(), med + 0.6, f"Median for the whole area, {med:g}", ha="right", va="bottom", fontsize=9.5, color="#7f1d0e")

pk = SM["pinch"]["km_along"]; iy = (PROF.km - pk).abs().idxmin()

ax.plot(pk, s[iy], "o", ms=7, mfc="white", mec="#111111", mew=1.2)

ax.text(pk + 1.5, s[iy] - 1.2, "Narrowest point", ha="left", va="top", fontsize=9.5)
ax.text(1.5, 23.5, "Border crossing (cordon fence, off the scale)", ha="left", va="top", fontsize=9.5)

ax.set_xlim(0, PROF.km.max()); ax.set_ylim(0, max(25, med + 5)); done(fig, ax, "fig2_path_profile", y=-0.2)



S = SM["sens"]; k = list(S)

lab = [x.replace(" (base)", "\n(base)").replace("Land cover first", "Land cover\nfirst").replace("People only doubled", "People\ndoubled")

       .replace("Equal weights", "Equal\nweights").replace("Without water", "Without\nwater") for x in k]

v = [S[x]["within2km_pct"] for x in k]

fig, ax = chart("Agreement With the Base Path", "Path within 2 km of the base path (%)", size=(7.6, 4.4))

ax.bar(lab, v, width=0.5, color=["#0b6e4f"] + ["#5dbb8a"] * (len(k) - 1))

for i, x in enumerate(k): ax.text(i, v[i] + 1.5, f"{v[i]:g} %\n{S[x]['len_km']:g} km", ha="center", fontsize=9.5)

ax.set_ylim(0, 125); ax.set_yticks(range(0, 101, 20)); done(fig, ax, "fig3_sensitivity", y=-0.22)



# fig4: share of the border crossings by stretch: circuit model (after the border correction) and KAZA collar crossings

import numpy as np

B = json.load(open("data/border_compare.json"))

lab = ["North of\n18.0° S", "18.0 –\n18.3° S", "18.3 –\n18.55° S", "18.55 –\n18.75° S", "18.75 – 18.9° S\n(least-cost path)", "18.9 –\n19.3° S", "South of\n19.3° S"]

x = np.arange(len(B)); m = [b[2] for b in B]; k = [b[3] for b in B]

fig, ax = chart("Border Crossings: Model and Collared Elephants", "Share of crossings on the border (%)", size=(9.0, 4.6))

ax.bar(x - 0.19, m, width=0.36, color="#b73779", label="Circuit model (current)")

ax.bar(x + 0.19, k, width=0.36, color="#444444", label="KAZA collared elephants")

for i in range(len(B)):

    ax.text(x[i] - 0.19, m[i] + 0.6, f"{m[i]:g}", ha="center", fontsize=8.5); ax.text(x[i] + 0.19, k[i] + 0.6, f"{k[i]:g}", ha="center", fontsize=8.5)

ax.set_xticks(x); ax.set_xticklabels(lab, fontsize=8.5); ax.set_ylim(0, 36); ax.legend(frameon=False, fontsize=9.5, loc="upper left")

done(fig, ax, "fig4_border_current", y=-0.3)

