"""Protected areas in Botswana from OpenStreetMap (Nominatim polygons); Zimbabwe ones come from WDPA (../baobab/raw/wdpa.geojson)."""
import json, time, urllib.request, urllib.parse, geopandas as gpd
from shapely.geometry import shape
NAMES = {"Chobe National Park": "National Park", "Chobe Forest Reserve": "Forest Reserve", "Kasane Forest Reserve": "Forest Reserve",
         "Kasane Forest Reserve Extension": "Forest Reserve", "Kazuma Forest Reserve": "Forest Reserve", "Sibuyu Forest Reserve": "Forest Reserve",
         "Maikaelelo Forest Reserve": "Forest Reserve"}
rows = []
for n, d in NAMES.items():
    q = urllib.parse.urlencode({"q": n + ", Botswana", "format": "json", "polygon_geojson": 1, "limit": 3})
    r = json.load(urllib.request.urlopen(urllib.request.Request("https://nominatim.openstreetmap.org/search?" + q, headers={"User-Agent": "gis-case-study"}), timeout=60))
    poly = [x for x in r if x.get("geojson", {}).get("type") in ("Polygon", "MultiPolygon")]
    print(n, len(r), [(x["class"], x["type"], round(float(x.get("importance", 0)), 2)) for x in r][:3])
    if poly: rows.append({"NAME": n, "DESIG_ENG": d, "geometry": shape(poly[0]["geojson"])})
    time.sleep(1.5)
gpd.GeoDataFrame(rows, crs=4326).to_file("raw/pa_bwa.gpkg"); print(len(rows), "saved")
