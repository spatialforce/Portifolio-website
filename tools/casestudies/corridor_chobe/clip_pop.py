"""Mosaic WorldPop 2020 (Global Project, unconstrained, 100 m) for Botswana and Zimbabwe, clipped to the study box -> raw/pop_ll.tif."""
import numpy as np, rasterio
from rasterio.windows import from_bounds
from rasterio.transform import from_origin
X0, Y1, D = 23.8, -17.55, None
out = None
for c in ("bwa", "zwe"):
    s = rasterio.open(f"raw/{c}_ppp_2020.tif"); D = s.transform.a
    w = from_bounds(23.8, -20.05, 27.6, -17.55, s.transform).round_offsets().round_lengths()
    a = s.read(1, window=w, boundless=True, fill_value=-99999); a[a < 0] = 0
    out = a if out is None else np.maximum(out, a[:out.shape[0], :out.shape[1]])
    tr = s.window_transform(w)
p = dict(driver="GTiff", width=out.shape[1], height=out.shape[0], count=1, dtype="float32", crs="EPSG:4326", transform=tr, compress="deflate")
with rasterio.open("raw/pop_ll.tif", "w", **p) as o: o.write(out.astype("float32"), 1)
print("people in box", round(float(out.sum())), out.shape)
