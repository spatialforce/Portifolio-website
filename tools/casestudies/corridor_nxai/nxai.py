"""Safest route for elephants between Hwange National Park (Zimbabwe) and Nxai Pan National Park (Botswana):
least-cost path and corridor by lowest human pressure (same five factors, classes and AHP weights as the Hwange-Chobe
study; no KAZA collar data used in the model). Checked against elephant pathways of Naidoo et al. (2024), Fig. 3,
georeferenced (georef_naidoo.py): share of the route's 2 km cells holding collar tracks against all land.
Variants: base, without the water factor (to see what drives the route). Writes data/summary.json, data/*.gpkg, data/current.tif."""
import json, sys, numpy as np, pandas as pd, rasterio, geopandas as gpd
from rasterio.features import rasterize
from scipy import ndimage as ndi, sparse
from scipy.sparse.linalg import spsolve
from skimage.graph import MCP_Geometric
from shapely.geometry import LineString

G = json.load(open("raw/grid.json")); R = G["res"]; H, W = G["h"], G["w"]
TR = rasterio.transform.from_origin(G["x0"], G["y1"], R, R); CRS = "EPSG:32735"
rd = lambda f: rasterio.open(f"raw/{f}.tif").read(1)
lc, dem, slope, pop = rd("lc"), rd("dem"), rd("slope"), rd("pop").astype("float64")
land = gpd.read_file("zip://../../corridors/raw/ne_10m_admin_0_countries.zip"); land = land[land.NAME.isin(["Zimbabwe", "Botswana"])].to_crs(CRS)
lakes = gpd.read_file("zip://../../corridors/raw/ne_10m_lakes.zip").to_crs(CRS).cx[G["x0"]:G["x0"] + W * R, G["y1"] - H * R:G["y1"]]
pa = pd.concat([gpd.read_file("../baobab/raw/wdpa.geojson").to_crs(CRS), gpd.read_file("raw/pa_bwa.gpkg").to_crs(CRS),
                gpd.read_file("raw/pa_bwa_south.gpkg").to_crs(CRS)], ignore_index=True)
pa = gpd.GeoDataFrame(pa, geometry="geometry", crs=CRS)
fences = gpd.read_file("raw/osm_fences.gpkg").to_crs(CRS); fences = fences[fences.length > 3000]
rail = gpd.read_file("raw/osm_rail.gpkg").to_crs(CRS)
roads = gpd.read_file("raw/osm_roads.gpkg").to_crs(CRS); rivers = gpd.read_file("raw/osm_rivers.gpkg").to_crs(CRS)
ras = lambda geoms: rasterize(geoms, (H, W), transform=TR, fill=0, default_value=1, all_touched=True).astype(bool)
fill = lambda geoms: rasterize(geoms, (H, W), transform=TR, fill=0, default_value=1).astype(bool)
lake = ras(lakes.geometry) if len(lakes) else np.zeros((H, W), bool)
M = fill(land.geometry) & ~lake
ZW = fill(land[land.NAME.eq("Zimbabwe")].geometry)
hw = fill(pa[pa.NAME.eq("Hwange") & pa.DESIG_ENG.eq("National Park")].geometry) & M & ZW
nx = fill(pa[pa.NAME.eq("Nxai Pan National Park")].geometry) & M & ~ZW
prot = pa[pa.DESIG_ENG.isin(["National Park", "Safari Area", "State Forest", "Recreation Park", "Forest Reserve"])]
PROT = fill(prot.geometry) & M

def classify(x, breaks, vals): return np.asarray(vals, "float32")[np.digitize(x, breaks)]
LC_R = {10: 1, 20: 5, 30: 10, 90: 20, 60: 50, 40: 80, 50: 100, 80: 100, 70: 100, 95: 20, 100: 10}
f_lc = np.vectorize(lambda v: LC_R.get(int(v), 50), otypes=["float32"])(lc)
dens = ndi.uniform_filter(pop, size=21, mode="constant") * 100
f_pop = classify(dens, [2, 5, 11, 25], [1, 10, 40, 80, 100])
road_m = ras(roads.geometry) | ras(rail.geometry); d_road = ndi.distance_transform_edt(~road_m) * R
f_road = classify(d_road, [500, 1000, 2000, 5000], [100, 70, 40, 15, 1])
wpts = gpd.read_file("raw/osm_water.gpkg").to_crs(CRS)
riv_m = ras(rivers.geometry) | ras(wpts.geometry) | (lc == 80) & ~lake; d_riv = ndi.distance_transform_edt(~riv_m) * R
f_wat = classify(d_riv, [1000, 3000, 5000, 10000], [1, 10, 30, 60, 100])
f_slp = classify(slope, [5, 10, 20, 30], [1, 10, 40, 70, 100])
FAC = {"pop": f_pop, "lc": f_lc, "road": f_road, "wat": f_wat, "slp": f_slp}
A = np.array([[1, 2, 3, 4, 5], [1 / 2, 1, 2, 3, 4], [1 / 3, 1 / 2, 1, 2, 3], [1 / 4, 1 / 3, 1 / 2, 1, 2], [1 / 5, 1 / 4, 1 / 3, 1 / 2, 1]])
ev, evec = np.linalg.eig(A); k = np.argmax(ev.real); w = np.abs(evec[:, k].real); w /= w.sum(); WTS = dict(zip(FAC, w))
FENCE = ras(fences.geometry) & M

# collar tracks (Naidoo et al. 2024, Fig. 3) on 2 km blocks
EX = "raw/existing/"
pts = gpd.read_file(EX + "naidoo_tracks.gpkg")
r_ = ((G["y1"] - pts.geometry.y) / R).astype(int).values; c_ = ((pts.geometry.x - G["x0"]) / R).astype(int).values
k_ = (r_ >= 0) & (r_ < H) & (c_ >= 0) & (c_ < W); T = np.zeros((H, W), bool); T[r_[k_], c_[k_]] = True
B = 20; hb, wb = H // B, W // B
blk = lambda a: a[:hb * B, :wb * B].reshape(hb, B, wb, B)
landb = blk(M & ~(hw | nx)).mean((1, 3)) > 0.5; trk = blk(T).any((1, 3)); BASE = float(trk[landb].mean())

def cost_of(wts):
    c = sum(wts[n] * FAC[n] for n in wts); c = c / sum(wts.values()); c = np.where(FENCE, 100.0, c)
    return np.where(M, c, np.inf).astype("float64")

def run(name, wts, save=False):
    cost = cost_of(wts)
    mh = MCP_Geometric(cost, sampling=(R / 1000, R / 1000)); ch, _ = mh.find_costs(list(zip(*np.nonzero(hw))))
    mn = MCP_Geometric(cost, sampling=(R / 1000, R / 1000)); cn, _ = mn.find_costs(list(zip(*np.nonzero(nx))))
    S = ch + cn; MN = float(np.nanmin(S[np.isfinite(S)]))
    end = np.unravel_index(np.argmin(np.where(nx, ch, np.inf)), ch.shape); path = np.array(mh.traceback(end))
    o = ~(hw[path[:, 0], path[:, 1]] | nx[path[:, 0], path[:, 1]]); i0 = np.argmax(o); i1 = len(o) - np.argmax(o[::-1])
    seg = path[max(i0 - 1, 0):i1 + 1]; sr, sc = seg[:, 0], seg[:, 1]
    xy = np.c_[G["x0"] + (sc + 0.5) * R, G["y1"] - (sr + 0.5) * R]; line = LineString(xy)
    step = np.r_[0, np.hypot(*np.diff(xy, axis=0).T)]; km = np.cumsum(step) / 1000
    j = np.argmax(~ZW[sr, sc]); bx = gpd.GeoSeries.from_xy([xy[j, 0]], [xy[j, 1]], crs=CRS).to_crs(4326).iloc[0]
    hits = road_m[sr, sc]; xings = int(((hits[1:]) & ~(hits[:-1])).sum())
    pb = np.zeros((hb, wb), bool); pb[np.clip(sr // B, 0, hb - 1), np.clip(sc // B, 0, wb - 1)] = True; pb &= landb
    out = {"least_cost": round(MN, 1), "path_km": round(line.length / 1000, 1), "border_cross_lonlat": [round(bx.x, 3), round(bx.y, 3)],
           "border_cross_km": round(float(km[j]), 1),
           "track_blocks_pct": round(float(trk[pb].mean() * 100), 1), "track_ratio": round(float(trk[pb].mean() / BASE), 2),
           "max_density_on_path": round(float(dens[sr, sc].max()), 1), "cropland_km": round(float(step[lc[sr, sc] == 40].sum() / 1000), 1),
           "built_km": round(float(step[lc[sr, sc] == 50].sum() / 1000), 1), "road_crossings": xings,
           "protected_km": round(float(step[PROT[sr, sc]].sum() / 1000), 1), "mean_dist_water_km": round(float(d_riv[sr, sc].mean() / 1000), 2)}
    print(name, json.dumps(out), flush=True)
    gpd.GeoDataFrame({"name": [name]}, geometry=[line], crs=CRS).to_file(f"data/lcp_{name}.gpkg")
    if save:
        rel = (S - MN) / MN * 100; cls = np.zeros((H, W), "uint8"); op = M & ~(hw | nx)
        cls[(rel <= 20) & op] = 3; cls[(rel <= 10) & op] = 2; cls[(rel <= 5) & op] = 1
        cb = blk((cls >= 1) & (cls <= 2)).mean((1, 3)) > 0.5
        out["corridor_km2"] = {"high": round(float((cls == 1).sum() * R * R / 1e6)), "moderate": round(float((cls == 2).sum() * R * R / 1e6)), "low": round(float((cls == 3).sum() * R * R / 1e6))}
        out["corridor_track_pct"] = round(float(trk[cb & landb].mean() * 100), 1); out["corridor_track_ratio"] = round(float(trk[cb & landb].mean() / BASE), 2)
        out["corridor_people"] = int(pop[(cls >= 1) & (cls <= 2)].sum())
        np.savez_compressed("data/rasters.npz", cls=cls, M=M, hw=hw, nx=nx, PROT=PROT, cost=np.where(np.isfinite(cost), cost, -1).astype("float32"),
                            dens=dens.astype("float32"), d_riv=d_riv.astype("float32"), T=T,
                            **{"f_" + k_: FAC[k_].astype("uint8") for k_ in FAC})
    return out

SM = {"weights": {k_: round(float(v), 3) for k_, v in WTS.items()}, "all_land_track_pct": round(BASE * 100, 1),
      "water_points": int(len(wpts)), "hw_km2": round(float(hw.sum() / 100)), "nx_km2": round(float(nx.sum() / 100))}
SM["base"] = run("base", WTS, save=True)
SM["no_water"] = run("no_water", {k_: v for k_, v in WTS.items() if k_ != "wat"})
SM["no_water"]["note"] = "weights renormalised without water"
json.dump(SM, open("data/summary.json", "w"), indent=1)
