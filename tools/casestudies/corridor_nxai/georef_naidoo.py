"""Georeference Fig. 3 of Naidoo et al. (2024) (elephant pathways in KAZA from about 300 GPS collars).
Affine fit from UTM 35S to figure pixels, maximising the overlap of Hwange, Chobe and Nxai Pan national parks drawn
in the figure (green) with their real outlines (WDPA Zimbabwe, OpenStreetMap Botswana).
Writes raw/existing/naidoo_affine.json and raw/existing/naidoo_tracks.tif (track pixels on the figure, georeferenced
as a 4326 point layer raw/existing/naidoo_tracks.gpkg)."""
import json, numpy as np, pandas as pd, geopandas as gpd
from PIL import Image
from scipy import ndimage as ndi, optimize
from rasterio.features import rasterize
from affine import Affine

CRS = "EPSG:32735"
a = np.array(Image.open("raw/existing/fig3_raw.jpeg").convert("RGB")).astype(int); r, g, b = a[..., 0], a[..., 1], a[..., 2]
G = np.load("raw/existing/green.npy"); L, n = ndi.label(G)
FIG = {"Hwange": np.isin(L, [42, 43]), "Chobe": L == 20, "Nxai": L == 45}

w = gpd.read_file("../baobab/raw/wdpa.geojson"); w = w[w.NAME.eq("Hwange") & w.DESIG_ENG.eq("National Park")]
bw = gpd.read_file("raw/pa_bwa.gpkg"); bs = gpd.read_file("raw/pa_bwa_south.gpkg")
REAL = {"Hwange": w.to_crs(CRS).union_all(), "Chobe": bw[bw.NAME.eq("Chobe National Park")].to_crs(CRS).union_all(),
        "Nxai": bs[bs.NAME.eq("Nxai Pan National Park")].to_crs(CRS).union_all()}

# initial guess: bounding boxes (x scale/offset and y scale/offset by least squares)
X, P = [], []
for k in FIG:
    ys, xs = np.nonzero(FIG[k]); x0, y0, x1, y1 = REAL[k].bounds
    X += [(x0, y0), (x1, y1)]; P += [(xs.min(), ys.max()), (xs.max(), ys.min())]
X, P = np.array(X), np.array(P)
ax = np.polyfit(X[:, 0], P[:, 0], 1); ay = np.polyfit(X[:, 1], P[:, 1], 1)
p0 = np.array([ax[0], 0, ax[1], 0, ay[0], ay[1]])
print("initial km per px", 1 / ax[0] / 1000, -1 / ay[0] / 1000)

H, W = G.shape; S = 4                                          # fit on a 1/4 grid for speed
F = {k: v[::S, ::S] for k, v in FIG.items()}
def iou(p):
    A = Affine(p[0] / S, p[1] / S, p[2] / S, p[3] / S, p[4] / S, p[5] / S)  # world -> small pixels
    inv = ~A
    tot = 0
    for k in F:
        m = rasterize([REAL[k]], F[k].shape, transform=inv, fill=0, default_value=1).astype(bool)
        tot += (m & F[k]).sum() / max((m | F[k]).sum(), 1)
    return -tot / len(F)
sc = np.array([abs(p0[0]) * 0.02, abs(p0[0]) * 0.02, 20, abs(p0[0]) * 0.02, abs(p0[0]) * 0.02, 20])
print("initial IoU", -iou(p0))
best = p0
for it in range(3):
    res = optimize.minimize(lambda z: iou(best + z * sc), np.zeros(6), method="Nelder-Mead", options={"xatol": 1e-3, "fatol": 1e-4, "maxiter": 1500})
    best = best + res.x * sc; print("round", it, "IoU", round(-res.fun, 3))
per = {k: round(-iou_k, 3) for k, iou_k in []}
json.dump({"world_to_px": best.tolist(), "iou": round(-iou(best), 3)}, open("raw/existing/naidoo_affine.json", "w"))

# tracks: navy pixels (not park green, not red boxes, not grey basemap, not black lines)
T = (b > 45) & (b < 140) & (r < 50) & (g < 70) & (b - r > 30)
ys, xs = np.nonzero(T)
A = Affine(*best); inv = ~A
wx, wy = inv * (xs + 0.5, ys + 0.5)
gpd.GeoDataFrame(geometry=gpd.points_from_xy(wx, wy), crs=CRS).to_file("raw/existing/naidoo_tracks.gpkg")
print("track pixels", len(xs), "metres per px", round(1 / np.hypot(best[0], best[3]), 1))
