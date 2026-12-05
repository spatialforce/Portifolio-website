"""Page numbers for the Hwange-Nxai Pan study (reads data/ and raw/; writes data/stats.json)."""
import json, numpy as np, pandas as pd, geopandas as gpd, rasterio
from rasterio.features import rasterize
from scipy import ndimage as ndi
G = json.load(open("raw/grid.json")); R = G["res"]; H, W = G["h"], G["w"]; CRS = "EPSG:32735"
TR = rasterio.transform.from_origin(G["x0"], G["y1"], R, R)
Z = np.load("data/rasters.npz"); M, hw, nx, PROT = (Z[k].astype(bool) for k in ["M", "hw", "nx", "PROT"])
cls, cost, dens = Z["cls"], Z["cost"], Z["dens"]
lc = rasterio.open("raw/lc.tif").read(1); dem = rasterio.open("raw/dem.tif").read(1)
o = {}
op = M & ~(hw | nx)
o["land_km2"] = round(float(M.sum() * R * R / 1e6))
dh = ndi.distance_transform_edt(~hw) * R; o["straight_km"] = round(float(dh[nx].min() / 1000), 1)
c = cost[op & (cost > 0)]
o["res_classes_pct"] = [round(float(((c >= a) & (c < b)).mean() * 100), 1) for a, b in [(0, 10), (10, 25), (25, 50), (50, 1e9)]]
o["res_mean"], o["res_median"] = round(float(c.mean()), 1), round(float(np.median(c)), 1)
o["fac_mean"] = {k: round(float(Z["f_" + k][op].mean()), 1) for k in ["pop", "lc", "road", "wat", "slp"]}
for k, v in {"high": 1, "moderate": 2, "low": 3}.items():
    o[f"people_{k}"] = int(rasterio.open("raw/pop.tif").read(1)[cls == v].sum()) if k != "low" else None
corr = (cls == 1) | (cls == 2)
lcv = lc[corr]; o["corr_lc_pct"] = {int(v): round(float((lcv == v).mean() * 100), 1) for v in np.unique(lcv) if (lcv == v).mean() > 0.005}
o["corr_protected_pct"] = round(float(PROT[corr].mean() * 100), 1)
o["corr_mean_density"] = round(float(Z["dens"][corr].mean()), 2)
for th in [2.5, 5, 10, 15, 20]: pass
# path
p = gpd.read_file("data/lcp_base.gpkg").geometry.iloc[0]; xy = np.array(p.coords)
rr = ((G["y1"] - xy[:, 1]) / R).astype(int); cc = ((xy[:, 0] - G["x0"]) / R).astype(int)
step = np.r_[0, np.hypot(*np.diff(xy, axis=0).T)]; km = np.cumsum(step) / 1000
lp = lc[rr, cc]; o["path_lc_km"] = {int(v): round(float(step[lp == v].sum() / 1000), 1) for v in np.unique(lp)}
o["path_elev"] = [int(dem[rr, cc].min()), int(dem[rr, cc].max())]
o["path_mean_cost"] = round(float(cost[rr, cc].mean()), 1)
pa = pd.concat([gpd.read_file("../baobab/raw/wdpa.geojson").to_crs(CRS), gpd.read_file("raw/pa_bwa.gpkg").to_crs(CRS),
                gpd.read_file("raw/pa_bwa_south.gpkg").to_crs(CRS)], ignore_index=True)
pts = gpd.GeoDataFrame(geometry=gpd.points_from_xy(xy[:, 0], xy[:, 1]), crs=CRS); pts["s"] = step
j = gpd.sjoin(pts, pa[["NAME", "DESIG_ENG", "geometry"]], predicate="within")
o["path_pa_km"] = {f"{n} ({d})": round(float(g.s.sum() / 1000), 1) for (n, d), g in j.groupby(["NAME", "DESIG_ENG"])}
roads = gpd.read_file("raw/osm_roads.gpkg").to_crs(CRS); rail = gpd.read_file("raw/osm_rail.gpkg").to_crs(CRS)
from shapely.geometry import LineString
L = LineString(xy)
for nm, g in [("roads", roads), ("rail", rail)]:
    h = g[g.intersects(L)]
    o[f"{nm}_hit"] = [[str(r.get("name")), str(r.get("ref")), str(r.get("kind")), round(L.project(r.geometry.intersection(L).representative_point()) / 1000, 1)] for _, r in h.iterrows()]
# corridor width along path
inC = corr | hw | nx; dE = ndi.distance_transform_edt(corr) * R
wid = 2 * dE[rr, cc] / 1000; keep = (km > 2) & (km < km[-1] - 2) & corr[rr, cc]
o["width_median_km"] = round(float(np.median(wid[keep])), 1); i = np.argmin(np.where(keep, wid, 1e9))
nb = gpd.GeoSeries.from_xy([xy[i, 0]], [xy[i, 1]], crs=CRS).to_crs(4326).iloc[0]
o["narrowest"] = {"km": round(float(km[i]), 1), "width_km": round(float(wid[i]), 1), "lonlat": [round(nb.x, 3), round(nb.y, 3)],
                  "density": round(float(dens[rr[i], cc[i]]), 1), "lc": int(lc[rr[i], cc[i]])}
o["path_end_lonlat"] = [round(v, 3) for v in gpd.GeoSeries.from_xy([xy[-1, 0]], [xy[-1, 1]], crs=CRS).to_crs(4326).iloc[0].coords[0]]
ZW = rasterize(gpd.read_file("zip://../../corridors/raw/ne_10m_admin_0_countries.zip").query("NAME=='Zimbabwe'").to_crs(CRS).geometry, (H, W), transform=TR).astype(bool)
wp = gpd.read_file("raw/osm_water.gpkg").to_crs(CRS); wr = ((G["y1"] - wp.geometry.y) / R).astype(int).clip(0, H - 1); wc = ((wp.geometry.x - G["x0"]) / R).astype(int).clip(0, W - 1)
o["water_pts"] = {"total": len(wp), "zimbabwe": int(ZW[wr, wc].sum()), "in_hwange": int(hw[wr, wc].sum()), "in_nxai": int(nx[wr, wc].sum())}
o["counts"] = {"roads": len(roads), "rail": len(rail), "rivers": len(gpd.read_file("raw/osm_rivers.gpkg"))}
print(json.dumps(o)); json.dump(o, open("data/stats.json", "w"), indent=1)
