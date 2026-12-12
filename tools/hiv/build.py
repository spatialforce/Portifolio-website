"""People living with HIV dashboard data.

Source: WHO Global Health Observatory, indicator HIV_0000000001
(UNAIDS estimates of people of all ages living with HIV, with low and high bounds).
Borders: Natural Earth 1:110m admin 0.

  curl -L -o raw/gho.json https://ghoapi.azureedge.net/api/HIV_0000000001
  curl -L -o raw/dim.json https://ghoapi.azureedge.net/api/DIMENSION/COUNTRY/DimensionValues
  curl -L -o raw/ne.geojson https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson
  python build.py
"""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "..", "public", "dash", "hiv")
raw = lambda f: json.load(open(os.path.join(HERE, "raw", f), encoding="utf-8"))

rows = raw("gho.json")["value"]
names = {d["Code"]: d["Title"] for d in raw("dim.json")["value"]}
SHORT = {"TZA": "Tanzania", "COD": "DR Congo", "BOL": "Bolivia", "VEN": "Venezuela", "IRN": "Iran", "LAO": "Laos",
         "MDA": "Moldova", "SYR": "Syria", "PRK": "North Korea", "KOR": "South Korea", "GBR": "United Kingdom",
         "CAF": "Central African Rep.", "DOM": "Dominican Rep.", "MKD": "North Macedonia", "VNM": "Viet Nam"}
names.update(SHORT)
Y0, Y1 = 2000, max(r["TimeDim"] for r in rows)
years = list(range(Y0, Y1 + 1))

def series(rs):
    v = {r["TimeDim"]: r for r in rs if r["NumericValue"] is not None}
    pick = lambda k: [None if y not in v or v[y][k] is None else round(v[y][k]) for y in years]
    return pick("NumericValue"), pick("Low"), pick("High")

by = {}
for r in rows:
    by.setdefault((r["SpatialDimType"], r["SpatialDim"]), []).append(r)

countries = []
for (t, code), rs in by.items():
    if t != "COUNTRY": continue
    v, lo, hi = series(rs)
    if all(x is None for x in v): continue
    countries.append({"iso": code, "name": names.get(code, code), "region": rs[0]["ParentLocation"],
                      "v": v, "lo": lo, "hi": hi})
countries.sort(key=lambda c: c["name"])

regions = []
for (t, code), rs in by.items():
    if t != "REGION": continue
    v, lo, hi = series(rs)
    regions.append({"code": code, "name": rs[0]["SpatialDim"], "v": v})
gv, glo, ghi = series(by[("GLOBAL", "GLOBAL")])

json.dump({"years": years, "world": {"v": gv, "lo": glo, "hi": ghi}, "regions": regions,
           "countries": countries}, open(os.path.join(OUT, "data.json"), "w", encoding="utf-8"),
          separators=(",", ":"))

def rnd(c):
    return [rnd(x) for x in c] if isinstance(c[0], list) else [round(c[0], 2), round(c[1], 2)]

feats = []
for f in raw("ne.geojson")["features"]:
    p = f["properties"]
    iso = p["ISO_A3"] if p["ISO_A3"] != "-99" else p["ADM0_A3"]
    if iso == "ATA": continue
    feats.append({"type": "Feature", "id": iso, "properties": {"name": p["NAME"]},
                  "geometry": {"type": f["geometry"]["type"], "coordinates": rnd(f["geometry"]["coordinates"])}})
json.dump({"type": "FeatureCollection", "features": feats},
          open(os.path.join(OUT, "world.json"), "w", encoding="utf-8"), separators=(",", ":"))

have = {f["id"] for f in feats}
print(len(countries), "countries", Y0, Y1, "| not on map:", [c["iso"] for c in countries if c["iso"] not in have])
print("world", Y1, gv[-1], "regions", [(r["name"], r["v"][-1]) for r in regions])
