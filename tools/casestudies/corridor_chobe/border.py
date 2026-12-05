"""Border permeability from KAZA collar crossings.
The Botswana-Zimbabwe border carries a cordon fence. Elephants cross it only in some places. Fig. 4 of the KAZA policy
brief (KAZA Elephant Sub Working Group, 2023) maps border crossings by 291 collared elephants, with symbols scaled to the
number of crossings. The figure was georeferenced (raw/kaza/fig4.png) and the symbol area within 5 km of each border cell
taken as crossing intensity I (0 to 1, 1 = busiest stretch). Border cells get resistance 100 / I (100 where crossing is
heaviest, 10 000 where it is rare) and become impassable where no crossing was recorded.
Writes data/border_r.npy (resistance on border cells, NaN elsewhere) and data/border_I.csv."""
import json, numpy as np, rasterio, geopandas as gpd, pandas as pd
from PIL import Image
from rasterio.features import rasterize
from scipy import ndimage as ndi
from pyproj import Transformer

G = json.load(open("raw/grid.json")); R = G["res"]; H, W = G["h"], G["w"]
TR = rasterio.transform.from_origin(G["x0"], G["y1"], R, R); CRS = "EPSG:32735"
ne = gpd.read_file("zip://../../corridors/raw/ne_10m_admin_0_countries.zip")
bz = ne[ne.NAME.eq("Botswana")].union_all().boundary.intersection(ne[ne.NAME.eq("Zimbabwe")].union_all().boundary)
line = gpd.GeoSeries([bz], crs=4326).to_crs(CRS).iloc[0]
B = rasterize([line], (H, W), transform=TR, fill=0, default_value=1, all_touched=True).astype(bool)
B = ndi.binary_dilation(B)                                   # 3 cells wide so no diagonal step can slip through

# georeference of the KAZA figure (fitted on Katima Mulilo and Maun, scale bar 300 km = 470 px)
KY, KX = 1.567 * 110.6, 1.567 * 105.5
X0 = (803 + 653) / 2 - KX * ((24.268 + 23.416) / 2); Y0 = 363 + KY * (-17.501)
a = np.array(Image.open("raw/kaza/fig4.png").convert("RGB")).astype(int); r, g, b = a[..., 0], a[..., 1], a[..., 2]
sym = ((r < 40) & (g < 40) & (b < 40)) | ((r > 200) & (g < 60) & (b < 60)) | ((b > 200) & (r < 80) & (g < 80)) | ((r > 130) & (b > 200) & (g < 80))
# keep only symbols lying on the Botswana-Zimbabwe border (other borders and the legend excluded)
ys, xs = np.nonzero(sym); lon = (xs - X0) / KX; lat = (Y0 - ys) / KY
from shapely import distance, points
others = [ne[ne.NAME.eq(p)].union_all().boundary.intersection(ne[ne.NAME.eq(q)].union_all().boundary)
          for p, q in [("Zambia", "Zimbabwe"), ("Zambia", "Botswana"), ("Namibia", "Botswana"), ("Zambia", "Namibia")]]
pt = points(lon, lat); dbz = distance(pt, bz); doth = np.min([distance(pt, o) for o in others], axis=0)
k = (dbz < 0.25) & (dbz < doth) & (lon > 24.9)
S = np.zeros(sym.shape, float); S[ys[k], xs[k]] = 1
rad = 5 * 1.567                                              # 5 km in figure pixels
yy, xx = np.ogrid[-9:10, -9:10]; disk = (yy ** 2 + xx ** 2 <= rad ** 2).astype(float)
dens = ndi.convolve(S, disk, mode="constant")

rr, cc = np.nonzero(B); x, y = rasterio.transform.xy(TR, rr, cc)
blon, blat = Transformer.from_crs(CRS, 4326, always_xy=True).transform(np.array(x), np.array(y))
fx = np.clip(np.round(X0 + KX * blon).astype(int), 0, a.shape[1] - 1); fy = np.round(Y0 - KY * blat).astype(int)
south = fy >= a.shape[0]                                     # the figure stops at about 19.9 S: use its last row
fy = np.clip(fy, 0, a.shape[0] - 1)
I = dens[fy, fx] / dens.max()
res = np.where(I > 0, np.clip(100 / np.maximum(I, 1e-9), 100, 10000), np.inf)
BR = np.full((H, W), np.nan, "float32"); BR[rr, cc] = res
np.save("data/border_r.npy", BR)
df = pd.DataFrame({"lat": blat, "I": I}).assign(band=lambda d: pd.cut(d.lat, [-20.2, -19.3, -18.9, -18.75, -18.55, -18.3, -18.0, -17.7]))
print(df.groupby("band", observed=True).I.agg(["mean", lambda s: (s == 0).mean()]).round(2))
print("border cells", len(rr), "closed", int(np.isinf(res).sum()), "south of figure", int(south.sum()))
df.to_csv("data/border_I.csv", index=False)
