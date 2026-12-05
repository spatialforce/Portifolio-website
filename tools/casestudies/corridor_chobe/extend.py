"""Extra tests on the Hwange-Chobe corridor (run after analysis.py):
1. robustness: water cells treated as wetland, shorter fences included, corridor thresholds
2. scenarios: Pandamatenga farmland spreads 5 km; the narrowest point is blocked
3. circuit theory (500 m grid): current density between the parks and where it concentrates
Writes data/extend.json and data/current.tif."""
import json, numpy as np, rasterio, geopandas as gpd
from rasterio.features import rasterize
from scipy import ndimage as ndi, sparse
from scipy.sparse.linalg import spsolve
from skimage.graph import MCP_Geometric

G = json.load(open("raw/grid.json")); R = G["res"]; H, W = G["h"], G["w"]
TR = rasterio.transform.from_origin(G["x0"], G["y1"], R, R); CRS = "EPSG:32735"
Z = np.load("data/rasters.npz"); SM = json.load(open("data/summary.json"))
M, hw, cz = Z["M"].astype(bool), Z["hw"].astype(bool), Z["cz"].astype(bool)
FAC = {n: Z[f"f_{n}"].astype("float32") for n in ("pop", "lc", "road", "wat", "slp")}
WTS = SM["ahp"]["weights"]
lc = rasterio.open("raw/lc.tif").read(1)
ras = lambda geoms: rasterize(geoms, (H, W), transform=TR, fill=0, default_value=1, all_touched=True).astype(bool)
fences = gpd.read_file("raw/osm_fences.gpkg").to_crs(CRS)
FENCE3 = Z["FENCE"].astype(bool)
BORDER = np.load("data/border_r.npy")

def cost_of(fac=FAC, fence=FENCE3, extra=None):
    c = sum(WTS[n] * fac[n] for n in fac); c = np.where(fence & M, 100.0, c)
    if extra is not None: c = np.where(extra & M, 100.0, c)
    c = np.where(np.isnan(BORDER), c, BORDER)
    return np.where(M, c, np.inf).astype("float64")

HWC = list(zip(*np.nonzero(hw))); CZC = list(zip(*np.nonzero(cz)))
def run(c):
    mh = MCP_Geometric(c, sampling=(R / 1000, R / 1000)); ch, _ = mh.find_costs(HWC)
    mc = MCP_Geometric(c, sampling=(R / 1000, R / 1000)); cc, _ = mc.find_costs(CZC)
    S = ch + cc; mn = float(np.nanmin(S[np.isfinite(S)]))
    end = np.unravel_index(np.argmin(np.where(cz, ch, np.inf)), ch.shape); path = np.array(mh.traceback(end))
    return S, mn, path

def between(path):
    r, c = path[:, 0], path[:, 1]; o = ~(hw[r, c] | cz[r, c]); return r[o], c[o]

def length_km(r, c):
    xy = np.c_[c, r] * R; return float(np.hypot(*np.diff(xy, axis=0).T).sum() / 1000)

print("base"); S0, MN0, P0 = run(cost_of())
br, bc = between(P0); base_line = np.zeros((H, W), bool); base_line[br, bc] = True
d_base = ndi.distance_transform_edt(~base_line) * R
rel0 = (S0 - MN0) / MN0 * 100; CZ0 = (rel0 <= 10) & M & ~(hw | cz)

def compare(name, c):
    print(name); S, mn, P = run(c); r, cc = between(P)
    out = {"least_cost": round(mn, 1), "cost_change_pct": round((mn - MN0) / MN0 * 100, 1), "len_km": round(length_km(r, cc), 1),
           "within2km_pct": round(float((d_base[r, cc] <= 2000).mean() * 100), 1), "in_base_corr_pct": round(float(CZ0[r, cc].mean() * 100), 1)}
    print(out); return out, (r, cc)

res = {"base": {"least_cost": round(MN0, 1), "len_km": round(length_km(br, bc), 1)}}

# 1. robustness
f2 = dict(FAC); f2["lc"] = np.where(lc == 80, 20, FAC["lc"]).astype("float32")
res["water_as_wetland"], _ = compare("water as wetland", cost_of(fac=f2))
fen1 = ras(fences[fences.length > 1000].geometry) & M; fen0 = ras(fences.geometry) & M
res["fences_over_1km"], _ = compare("fences > 1 km", cost_of(fence=fen1))
res["all_fences"], _ = compare("all fences", cost_of(fence=fen0))
res["thresholds_km2"] = {str(t): round(float(((rel0 <= t) & M & ~(hw | cz)).sum() * R * R / 1e6), 0) for t in (2.5, 5, 10, 15, 20, 30)}

# 2. scenarios
crop = lc == 40
from pyproj import Transformer
t = Transformer.from_crs(4326, CRS, always_xy=True)
(xa, ya), (xb, yb) = t.transform(25.35, -19.00), t.transform(25.95, -18.30)
c0, c1 = int((xa - G["x0"]) / R), int((xb - G["x0"]) / R); r0, r1 = int((G["y1"] - yb) / R), int((G["y1"] - ya) / R)
win = np.zeros((H, W), bool); win[r0:r1, c0:c1] = True
pcrop = crop & win; grow = (ndi.distance_transform_edt(~pcrop) * R <= 5000) & win & M & ~(hw | cz)
res["panda_crop_km2"] = {"now": round(float(pcrop.sum() * R * R / 1e6), 0), "after": round(float((grow | pcrop).sum() * R * R / 1e6), 0)}
f3 = dict(FAC); f3["lc"] = np.where(grow, 80, FAC["lc"]).astype("float32")
f3["pop"] = FAC["pop"]
res["farms_plus_5km"], (sr, sc) = compare("Pandamatenga farms +5 km", cost_of(fac=f3))
px, py = SM["pinch"]["xy"]; pr_, pc_ = int((G["y1"] - py) / R), int((px - G["x0"]) / R)
yy, xx = np.ogrid[:H, :W]; block = ((yy - pr_) ** 2 + (xx - pc_) ** 2) * R * R <= 4000 ** 2
res["pinch_blocked"], (qr, qc) = compare("narrowest point blocked (4 km radius)", cost_of(extra=block))
for nm, (r, c) in (("farms", (sr, sc)), ("block", (qr, qc))):
    xy = np.c_[G["x0"] + (c + 0.5) * R, G["y1"] - (r + 0.5) * R]
    from shapely.geometry import LineString
    gpd.GeoDataFrame({"scenario": [nm]}, geometry=[LineString(xy)], crs=CRS).to_file(f"data/scen_{nm}.gpkg")
gpd.GeoDataFrame(geometry=gpd.GeoSeries.from_xy([px], [py]).buffer(4000), crs=CRS).to_file("data/scen_block_area.gpkg")
gpd.GeoDataFrame(geometry=[g for g in gpd.GeoSeries([__import__("shapely").geometry.shape(s) for s, v in rasterio.features.shapes(grow.astype("uint8"), mask=grow, transform=TR)])], crs=CRS).dissolve().to_file("data/scen_farms_area.gpkg")

# 3. circuit theory on a 500 m grid (block means of resistance), Hwange at 1 V, Chobe at 0 V
print("circuit")
k = 5; h2, w2 = H // k, W // k
c = cost_of()[:h2 * k, :w2 * k]; fin = np.isfinite(c)
cs = np.where(fin, c, 0).reshape(h2, k, w2, k).sum((1, 3)); n = fin.reshape(h2, k, w2, k).sum((1, 3))
m2 = n >= 13; r2 = np.where(m2, cs / np.maximum(n, 1), np.inf)
hw2 = hw[:h2 * k, :w2 * k].reshape(h2, k, w2, k).mean((1, 3)) > 0.5
cz2 = cz[:h2 * k, :w2 * k].reshape(h2, k, w2, k).mean((1, 3)) > 0.5
idx = -np.ones((h2, w2), int); idx[m2] = np.arange(m2.sum()); N = int(m2.sum())
rows, cols, vals = [], [], []
for dy, dx in ((0, 1), (1, 0)):
    a = m2[:h2 - dy, :w2 - dx] & m2[dy:, dx:]
    i = idx[:h2 - dy, :w2 - dx][a]; j = idx[dy:, dx:][a]
    g = 2.0 / (r2[:h2 - dy, :w2 - dx][a] + r2[dy:, dx:][a])
    rows += [i, j]; cols += [j, i]; vals += [-g, -g]
rows, cols, vals = np.concatenate(rows), np.concatenate(cols), np.concatenate(vals)
A = sparse.csr_matrix((vals, (rows, cols)), shape=(N, N)); A = A - sparse.diags(np.asarray(A.sum(1)).ravel())
fixed = np.zeros(N, bool); V = np.zeros(N)
fixed[idx[hw2 & m2]] = True; V[idx[hw2 & m2]] = 1.0; fixed[idx[cz2 & m2]] = True
fr = ~fixed; Aff = A[fr][:, fr].tocsc(); b = -A[fr][:, fixed] @ V[fixed]
V[fr] = spsolve(Aff, b)
Ii = np.zeros(N)
coo = A.tocoo(); off = coo.row != coo.col
flow = np.abs(-coo.data[off] * (V[coo.row[off]] - V[coo.col[off]]))
np.add.at(Ii, coo.row[off], 0.5 * flow)
cur = np.full((h2, w2), np.nan, "float32"); cur[m2] = Ii; cur[hw2 | cz2] = np.nan
T2 = rasterio.transform.from_origin(G["x0"], G["y1"], R * k, R * k)
with rasterio.open("data/current.tif", "w", driver="GTiff", height=h2, width=w2, count=1, dtype="float32", crs=CRS, transform=T2, nodata=np.nan) as d:
    d.write(cur, 1)
valid = np.isfinite(cur)
pct = lambda v: round(float((cur[valid] < v).mean() * 100), 1)
cur_pinch = float(np.nanmax(cur[max(pr_ // k - 1, 0):pr_ // k + 2, max(pc_ // k - 1, 0):pc_ // k + 2]))
path_cur = cur[np.clip(br // k, 0, h2 - 1), np.clip(bc // k, 0, w2 - 1)]
cor2 = CZ0[:h2 * k, :w2 * k].reshape(h2, k, w2, k).mean((1, 3)) > 0.5
tot = float(np.nansum(cur))
top = np.nanpercentile(cur[valid], 99)
away = valid & (ndi.distance_transform_edt(~(hw2 | cz2)) > 4)        # ignore the 2 km next to each park, where current crowds onto the boundary
iy, ix = np.unravel_index(np.nanargmax(np.where(away, cur, -1)), cur.shape)
mx, my = G["x0"] + (ix + 0.5) * R * k, G["y1"] - (iy + 0.5) * R * k
res["circuit"] = {"grid_m": R * k, "nodes": N, "pinch_current_pctile": pct(cur_pinch),
                  "path_current_median_pctile": pct(float(np.nanmedian(path_cur))),
                  "share_current_in_corridor_pct": round(float(np.nansum(np.where(cor2, cur, 0)) / tot * 100), 1),
                  "corridor_area_share_pct": round(float((cor2 & valid).sum() / valid.sum() * 100), 1),
                  "max_current_xy": [round(mx), round(my)], "max_current_km_from_pinch": round(float(np.hypot(mx - px, my - py) / 1000), 1),
                  "top1pct_in_corridor_pct": round(float((cor2 & valid & (cur >= top)).sum() / (valid & (cur >= top)).sum() * 100), 1)}
print(res["circuit"])
json.dump(res, open("data/extend.json", "w"), indent=1)
