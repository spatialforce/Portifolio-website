"""Hwange-Chobe corridor, extra tests (../corridor_chobe/extend.py): circuit current and scenarios. Own folder so the main project is untouched."""
from kit import *
import json
import pandas as pd
from affine import Affine
from shapely.geometry import box
from rasterio import features
from shapely.geometry import shape

S = os.path.join(CS, "corridor_chobe")
CRS = "EPSG:32735"
G = json.load(open(f"{S}/raw/grid.json")); TR = Affine(G["res"], 0, G["x0"], 0, -G["res"], G["y1"])
Z = np.load(f"{S}/data/rasters.npz"); M = Z["M"].astype(bool); SM = json.load(open(f"{S}/data/summary.json"))
inside = lambda a, nd: np.where(M, a, nd)
X0, X1, Y0, Y1 = 23.8, 27.6, -20.05, -17.55

st = Study("hwange-chobe-corridor-tests", "Hwange-Chobe Elephant Corridor", CRS,
           "Source: Copernicus GLO-30; ESA WorldCover 2021; WorldPop 2020; OpenStreetMap; WDPA; Natural Earth. Basemap: Esri World Terrain.")
w = st.context()
st.basemap()
st.vector("area", gpd.GeoDataFrame(geometry=[box(X0, Y0, X1, Y1)], crs=4326), {"outline": "#111111", "width": 0.5}, "Study area")
nat = w[w.name.isin(["Zimbabwe", "Botswana"])].boundary.clip(box(X0, Y0, X1, Y1))
st.vector("nation", gpd.GeoDataFrame(geometry=nat, crs=4326), {"line": "#111111", "width": 0.6}, "National boundary")
pz = gpd.read_file(f"{S}/../baobab/raw/wdpa.geojson").to_crs(4326).cx[X0:X1, Y0:Y1][["NAME", "DESIG_ENG", "geometry"]]
pb = gpd.read_file(f"{S}/raw/pa_bwa.gpkg").to_crs(4326)
pa = gpd.GeoDataFrame(pd.concat([pz, pb], ignore_index=True), crs=4326)
from shapely.geometry import MultiPolygon
def polys(g):
    p = [x for x in getattr(g, "geoms", [g]) if x.geom_type in ("Polygon", "MultiPolygon")]
    p = [q for x in p for q in getattr(x, "geoms", [x])]
    return MultiPolygon(p) if p else None
pa["geometry"] = pa.geometry.apply(polys); pa = pa[pa.geometry.notna()]
NP = pa[pa.DESIG_ENG.eq("National Park") & pa.NAME.str.contains("Hwange|Chobe|Zambezi|Victoria")].copy()
NP["label"] = NP["NAME"].str.replace(" National Park", "").str.upper() + "\nNATIONAL PARK"
NP.loc[~NP.NAME.str.contains("Hwange|Chobe"), "label"] = ""
OT = pa[pa.DESIG_ENG.isin(["Safari Area", "State Forest", "Forest Reserve"])].copy()
st.vector("parks", NP, {"fill": "#f5c518", "opacity": 0.45, "outline": "#7a5a00", "width": 0.5, "label": "label",
                        "label_size": 7, "label_bold": True}, "National park")
st.vector("park_lines", NP, {"outline": "#111111", "width": 0.5}, "National park")
st.vector("safari", OT, {"outline": "#2e6b2e", "width": 0.35, "dash": True}, "Safari area or forest reserve")
roads = gpd.read_file(f"{S}/raw/osm_roads.gpkg")
main_rd = roads[roads.kind.str.replace("_link", "").isin(["motorway", "trunk", "primary"])]
st.vector("roads", main_rd, {"line": "#7a2e0e", "width": 0.4}, "Main road")
fen = gpd.read_file(f"{S}/raw/osm_fences.gpkg").to_crs(CRS); fen = fen[fen.length > 3000]
st.vector("fences", fen, {"line": "#6a3d9a", "width": 0.35, "dash": True}, "Fence (over 3 km)")
riv = gpd.read_file(f"{S}/raw/osm_rivers.gpkg")
riv = riv[riv.name.fillna("").str.contains("Zambezi|Chobe|Gwayi|Deka|Matetsi|Nata|Lukosi|Inyantue|Kazuma", regex=True)]
st.vector("rivers", riv, {"line": "#3d7fb8", "width": 0.3}, "River")

st.points("towns", [("Kasane", 25.15, -17.80), ("Victoria Falls", 25.84, -17.93), ("Pandamatenga", 25.63, -18.53),
                    ("Hwange", 26.50, -18.36), ("Dete", 26.86, -18.62)],
          {"point": "#ffffff", "size": 1.8, "outline": "#000000", "label": "name"}, "Town")
import rasterio
cd = rasterio.open(f"{S}/data/current.tif"); cur = cd.read(1); ok = np.isfinite(cur)
q = np.nanpercentile(cur[ok], [50, 80, 95, 99])
st.raster("current", np.where(ok, np.digitize(cur, q), 255).astype("uint8"), cd.transform, CRS, 255,
          {"classes": [[0, "#fcfdbf", "Lowest half"], [1, "#fc8961", "50 - 80"], [2, "#b73779", "80 - 95"], [3, "#51127c", "95 - 99"],
                       [4, "#000004", "Top 1 %"]]}, "Current density (percentile)")
st.vector("lcp", gpd.read_file(f"{S}/data/lcp.gpkg"), {"line": "#00c2d1", "width": 0.7}, "Least-cost path")
st.vector("lcp_k", gpd.read_file(f"{S}/data/lcp.gpkg"), {"line": "#111111", "width": 0.7}, "Least-cost path")
cls = np.where(M & (Z["cls"] >= 2), 1, 255).astype("uint8")
st.raster("corr", cls, TR, CRS, 255, {"classes": [[1, "#9fd8b4", "Within 10 %"]]}, "Corridor (% above least cost)")
st.vector("farms", gpd.read_file(f"{S}/data/scen_farms_area.gpkg"), {"fill": "#e08a3c", "opacity": 0.55, "outline": "#a0521a", "width": 0.3},
          "Farmland spread by 5 km")
st.vector("block", gpd.read_file(f"{S}/data/scen_block_area.gpkg"), {"fill": "#c0282d", "opacity": 0.6, "outline": "#7a1010", "width": 0.4},
          "Narrowest point blocked")
st.vector("detour", gpd.read_file(f"{S}/data/scen_block.gpkg"), {"line": "#c0282d", "width": 0.6, "dash": True}, "Path with the point blocked")
r, c = np.where(M); xa, ya = TR * (np.array([c.min(), c.max() + 1]), np.array([r.max() + 1, r.min()]))
EXT = [xa[0], ya[0], xa[1], ya[1]]
st.map("map8_current", "Circuit Current Map", ["towns", "nation", "lcp", "park_lines", "current", "basemap"],
       legend=["current", "lcp", "park_lines", "towns"], extent=EXT)
st.map("map9_scenarios", "Corridor Scenarios Map", ["towns", "nation", "detour", "lcp_k", "block", "farms", "park_lines", "corr", "basemap"],
       legend=["corr", "lcp_k", "detour", "block", "farms", "park_lines", "towns"], extent=EXT)
st.save()
