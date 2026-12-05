"""OpenStreetMap roads (trunk to tertiary), settlements, rivers, fences and railways for the Hwange-Nxai Pan study box, via Overpass."""
import json, time, urllib.request, geopandas as gpd
from shapely.geometry import LineString, Point
BB = "-20.75,23.75,-17.5,27.65"
Q = {"roads": 'way["highway"~"^(motorway|trunk|primary|secondary|tertiary)(_link)?$"]({b});out geom tags;',
     "places": 'node["place"~"^(city|town|village|hamlet)$"]({b});out;',
     "rivers": 'way["waterway"="river"]({b});out geom tags;',
     "fences": 'way["barrier"="fence"]({b});out geom tags;',
     "rail": 'way["railway"="rail"]({b});out geom tags;',
     "water": '(nwr["natural"="water"]({b});nwr["natural"="spring"]({b});nwr["amenity"="watering_place"]({b});nwr["water"~"pond|lake|reservoir"]({b}););out center tags;'}
import sys
for n, q in [(k, Q[k]) for k in (sys.argv[1:] or Q)]:
    for a in range(3):
        try:
            req = urllib.request.Request("https://overpass-api.de/api/interpreter", data=("[out:json][timeout:240];" + q.format(b=BB)).encode(),
                                         headers={"User-Agent": "gis-case-study"})
            el = json.load(urllib.request.urlopen(req, timeout=300))["elements"]; break
        except Exception as e:
            print(n, "retry", e); time.sleep(30)
    if n == "water":
        pts = [(e.get("lon", e.get("center", {}).get("lon")), e.get("lat", e.get("center", {}).get("lat")), e["tags"].get("name", "")) for e in el]
        g = gpd.GeoDataFrame([{"name": p[2]} for p in pts if p[0] is not None], geometry=[Point(p[0], p[1]) for p in pts if p[0] is not None], crs=4326)
    elif n == "places":
        g = gpd.GeoDataFrame([{"name": e["tags"].get("name", ""), "place": e["tags"]["place"]} for e in el],
                             geometry=[Point(e["lon"], e["lat"]) for e in el], crs=4326)
    else:
        rows = [e for e in el if len(e.get("geometry", [])) > 1]
        g = gpd.GeoDataFrame([{"name": e["tags"].get("name", ""), "kind": e["tags"].get("highway", e["tags"].get("waterway", e["tags"].get("barrier", e["tags"].get("railway")))), "desc": " ".join(str(e["tags"].get(k, "")) for k in ("fence_type", "description", "note")), "ref": e["tags"].get("ref", "")} for e in rows],
                             geometry=[LineString([(p["lon"], p["lat"]) for p in e["geometry"]]) for e in rows], crs=4326)
    g.to_file(f"raw/osm_{n}.gpkg"); print(n, len(g))
