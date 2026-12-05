"""Hwange-Chobe elephant corridor: QGIS layouts (from ../corridor_chobe/analysis.py)."""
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

st = Study("hwange-chobe-corridor", "Hwange-Chobe Elephant Corridor", CRS,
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

st.raster_file("land_cover", f"{S}/raw/lc.tif", mask=M, legend="Land cover (2021)",
               st={"classes": [[10, "#2f6b2f", "Tree cover"], [20, "#a9b85a", "Shrubland"], [30, "#e8d98a", "Grassland"],
                               [40, "#e08a3c", "Cropland"], [50, "#c0282d", "Built-up"], [60, "#c9bfb2", "Bare ground"],
                               [80, "#5a8fc7", "Open water"], [90, "#4fb3a9", "Wetland"]]})
RES5 = {"classes": [[0, "#1a9850", "1"], [1, "#a6d96a", "5 - 15"], [2, "#fee08b", "20 - 40"], [3, "#f46d43", "50 - 80"],
                    [4, "#a50026", "100"]]}
W = SM["ahp"]["weights"]
fac = [("f_pop", "Population density", W["pop"]), ("f_lc", "Land cover", W["lc"]), ("f_road", "Distance to roads", W["road"]),
       ("f_wat", "Distance to water", W["wat"]), ("f_slp", "Slope", W["slp"])]
for k, _, _ in fac:
    st.raster(k, inside(np.digitize(Z[k], [1.5, 17, 45, 90]).astype("uint8"), 255), TR, CRS, 255, RES5, "Resistance (1 - 100)")
st.raster("cost", inside(np.digitize(Z["cost"], [10, 25, 50]).astype("uint8"), 255), TR, CRS, 255,
          {"classes": [[0, "#fff5d6", "Under 10"], [1, "#fdbf6f", "10 - 25"], [2, "#e0592b", "25 - 50"], [3, "#7f1d0e", "Over 50"]]},
          "Resistance (1 - 100)")
cls = np.where(M & (Z["cls"] > 0), Z["cls"], 255).astype("uint8")
st.raster("corridor", cls, TR, CRS, 255, {"classes": [[3, "#0b6e4f", "Up to 5"], [2, "#5dbb8a", "5 - 10"], [1, "#c7ead2", "10 - 20"]]},
          "Corridor (% above least cost)")
st.vector("lcp", gpd.read_file(f"{S}/data/lcp.gpkg"), {"line": "#111111", "width": 0.7}, "Least-cost path")
st.vector("nowater", gpd.read_file(f"{S}/data/sens_5.gpkg"), {"line": "#111111", "width": 0.5, "dash": True},
          "Path without the water factor")
st.vector("pinch", gpd.read_file(f"{S}/data/pinch.gpkg"), {"point": "#ffffff", "shape": "star", "size": 4.2, "outline": "#000000"},
          f"Narrowest point ({SM['pinch']['width_km']:g} km)")
gb = gpd.read_file(f"{S}/data/gbif.gpkg")
st.vector("gbif", gb, {"point": "#ffffff", "size": 1.4, "outline": "#000000"}, "Elephant record (GBIF)")
d = Z["dens"]
st.raster("people", np.where(M & (d >= 2), np.digitize(d, [2, 10, 25]), 255).astype("uint8"), TR, CRS, 255,
          {"classes": [[1, "#fcbba1", "2 - 10"], [2, "#ef3b2c", "10 - 25"], [3, "#99000d", "Over 25"]]},
          "Population (people/km²)")
core = ((Z["cls"] >= 2) & M).astype("uint8")
cg = [shape(g) for g, v in features.shapes(core, mask=core == 1, transform=TR)]
st.vector("core", gpd.GeoDataFrame(geometry=cg, crs=CRS).dissolve(), {"outline": "#0b6e4f", "width": 0.6}, "Corridor")

r, c = np.where(M); xa, ya = TR * (np.array([c.min(), c.max() + 1]), np.array([r.max() + 1, r.min()]))
EXT = [xa[0], ya[0], xa[1], ya[1]]
st.map("map1_study_area", "Study Area Map", ["towns", "nation", "roads", "rivers", "fences", "parks", "safari", "basemap"],
       legend=["parks", "safari", "rivers", "roads", "fences", "towns", "nation"], extent=EXT, inset="area")
st.map("map2_land_cover", "Land Cover Map", ["towns", "nation", "park_lines", "land_cover", "basemap"],
       legend=["land_cover", "park_lines", "towns"], extent=EXT)
st.map("map3_factors", "Resistance Factors Map", ["park_lines", "basemap"], legend=["f_pop", "park_lines"], extent=EXT,
       panels=[(f"{t} (weight {w_:.2f})", ["park_lines", k, "basemap"]) for k, t, w_ in fac])
st.map("map4_resistance", "Resistance Surface Map", ["towns", "nation", "park_lines", "cost", "basemap"],
       legend=["cost", "park_lines", "towns"], extent=EXT)
st.map("map5_corridor", "Least-Cost Corridor Map", ["towns", "lcp", "nowater", "nation", "roads", "park_lines", "corridor", "basemap"],
       legend=["corridor", "lcp", "nowater", "park_lines", "roads", "towns"], extent=EXT)
st.map("map6_pressures", "Corridor Pressures Map", ["pinch", "towns", "lcp", "fences", "roads", "park_lines", "core", "people", "basemap"],
       legend=["people", "core", "lcp", "pinch", "fences", "roads", "park_lines"], extent=EXT)
st.map("map7_records", "Elephant Records Map", ["gbif", "lcp", "nation", "park_lines", "cost", "basemap"],
       legend=["gbif", "lcp", "cost", "park_lines"], extent=EXT)
st.save()
