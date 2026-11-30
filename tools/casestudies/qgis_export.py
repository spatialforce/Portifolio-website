"""Shared QGIS export for new case studies (same pattern as hydrogen/export_qgis.py).

The owner makes every map in QGIS. Each case study gets a folder tools/casestudies/<name>/qgis/ that opens in QGIS
with all symbology already set: drag a layer in and its .qml style loads automatically.

Usage from a case study script:
    from qgis_export import Folder
    q = Folder("malaria")                                     # -> tools/casestudies/malaria/qgis/
    q.raster("risk_classes", arr, transform, crs,             # uint8 classes, 255 = outside
             classes=[(1, "#fff5cc", "Very low"), (2, "#fdd49e", "Low"), (3, "#fc8d59", "Moderate"),
                      (4, "#d7301f", "High"), (5, "#7f0000", "Very high")])
    q.raster("risk_score", score, transform, crs, ramp=("#ffffcc", "#bd0026"), nodata=-9999)  # float, ramp style
    q.hillshade(dem, transform, crs)                          # grey 191..255, multiply blend
    q.vector("national_boundary", gdf, outline="#333333")     # all vectors in map_layers.gpkg
    q.vector("towns", towns, point="#222222", label="name")
    q.readme(title, maps=[("map_1_study_area", "Study area and towns"), ...], notes=["Source: ..."])

Keep each file under 5 MB: national rasters at 250 m to 500 m, uint8 where possible.
"""
import os
import sqlite3
import numpy as np
import rasterio

BASE = os.path.dirname(os.path.abspath(__file__))
HEAD = "<!DOCTYPE qgis PUBLIC 'http://mrcc.com/qgis.dtd' 'SYSTEM'>\n<qgis version=\"3.34\">\n"


class Folder:
    def __init__(self, name):
        self.dir = os.path.join(BASE, name, "qgis")
        os.makedirs(self.dir, exist_ok=True)
        self.layers = []

    def _style(self, name, body, blend=0):
        with open(os.path.join(self.dir, name + ".qml"), "w", encoding="utf-8") as f:
            f.write(HEAD + body + f"  <blendMode>{blend}</blendMode>\n</qgis>\n")

    def _tif(self, name, a, transform, crs, nodata):
        prof = dict(driver="GTiff", height=a.shape[0], width=a.shape[1], count=1, dtype=a.dtype.name, crs=crs,
                    transform=transform, nodata=nodata, compress="deflate", predictor=2 if a.dtype.kind == "f" else 1,
                    tiled=True)
        with rasterio.open(os.path.join(self.dir, name + ".tif"), "w", **prof) as d:
            d.write(a, 1)
        self.layers.append(name + ".tif")

    def raster(self, name, a, transform, crs, classes=None, ramp=None, nodata=255, blend=0):
        """classes: [(value, '#hex', 'label')] -> paletted style. ramp: ('#low', '#high') -> pseudocolor style."""
        a = np.asarray(a)
        if classes:
            a = a.astype("uint8")
        self._tif(name, a, transform, crs, nodata)
        if classes:
            items = "\n".join(f'        <paletteEntry value="{v}" color="{c}" alpha="255" label="{l}"/>' for v, c, l in classes)
            body = ("  <pipe>\n    <provider><resampling enabled=\"false\" zoomedInResamplingMethod=\"nearestNeighbour\" "
                    "zoomedOutResamplingMethod=\"nearestNeighbour\"/></provider>\n"
                    "    <rasterrenderer type=\"paletted\" band=\"1\" opacity=\"1\" alphaBand=\"-1\" nodataColor=\"\">\n"
                    f"      <colorPalette>\n{items}\n      </colorPalette>\n    </rasterrenderer>\n  </pipe>\n")
        else:
            lo, hi = ramp or ("#ffffcc", "#bd0026")
            v = a[a != nodata] if nodata is not None else a.ravel()
            mn, mx = (float(np.nanmin(v)), float(np.nanmax(v))) if v.size else (0.0, 1.0)
            rgb = lambda h: ",".join(str(int(h[i:i + 2], 16)) for i in (1, 3, 5)) + ",255"
            body = ("  <pipe>\n    <rasterrenderer type=\"singlebandpseudocolor\" band=\"1\" opacity=\"1\" alphaBand=\"-1\" "
                    f"classificationMin=\"{mn}\" classificationMax=\"{mx}\">\n      <rastershader>\n"
                    f"        <colorrampshader colorRampType=\"INTERPOLATED\" classificationMode=\"1\" minimumValue=\"{mn}\" maximumValue=\"{mx}\">\n"
                    f"          <colorramp type=\"gradient\" name=\"[source]\"><Option type=\"Map\">"
                    f"<Option name=\"color1\" type=\"QString\" value=\"{rgb(lo)}\"/><Option name=\"color2\" type=\"QString\" value=\"{rgb(hi)}\"/>"
                    "</Option></colorramp>\n"
                    f"          <item value=\"{mn}\" color=\"{lo}\" alpha=\"255\" label=\"{mn:.3g}\"/>\n"
                    f"          <item value=\"{mx}\" color=\"{hi}\" alpha=\"255\" label=\"{mx:.3g}\"/>\n"
                    "        </colorrampshader>\n      </rastershader>\n    </rasterrenderer>\n  </pipe>\n")
        self._style(name, body, blend)

    def hillshade(self, dem, transform, crs, az=315, alt=45, name="hillshade_multiply"):
        """Hillshade as grey 191..255 so it darkens gently under a multiply blend."""
        dem = np.asarray(dem, dtype="float32")
        res = abs(transform.a) * (111320 if crs and rasterio.crs.CRS.from_user_input(crs).is_geographic else 1)
        dy, dx = np.gradient(np.nan_to_num(dem, nan=np.nanmean(dem)), res)
        slope = np.arctan(np.hypot(dx, dy))
        aspect = np.arctan2(-dx, dy)
        az, alt = np.radians(360 - az + 90), np.radians(alt)
        hs = np.sin(alt) * np.cos(slope) + np.cos(alt) * np.sin(slope) * np.cos(az - aspect)
        hs = (191 + 64 * np.clip(hs, 0, 1)).astype("uint8")
        hs[np.isnan(dem)] = 0
        self._tif(name, hs, transform, crs, 0)
        body = ("  <pipe>\n    <provider><resampling enabled=\"false\" zoomedInResamplingMethod=\"bilinear\" "
                "zoomedOutResamplingMethod=\"bilinear\"/></provider>\n"
                "    <rasterrenderer type=\"singlebandgray\" grayBand=\"1\" gradient=\"BlackToWhite\" opacity=\"1\" alphaBand=\"-1\">\n"
                "      <contrastEnhancement><minValue>0</minValue><maxValue>255</maxValue>"
                "<algorithm>StretchToMinimumMaximum</algorithm></contrastEnhancement>\n    </rasterrenderer>\n  </pipe>\n")
        self._style(name, body, blend=13)

    def vector(self, name, gdf, fill=None, outline="#333333", width=0.4, point=None, size=2.0, line=None, label=None):
        """Writes a layer into map_layers.gpkg with its style stored as the default, plus a spare <name>.qml."""
        gdf.to_file(os.path.join(self.dir, "map_layers.gpkg"), layer=name, driver="GPKG")
        self.layers.append(f"map_layers.gpkg | {name}")
        if point:
            sym = (f"<symbol type=\"marker\" name=\"0\" alpha=\"1\"><layer class=\"SimpleMarker\"><Option type=\"Map\">"
                   f"<Option name=\"color\" type=\"QString\" value=\"{point}\"/><Option name=\"size\" type=\"QString\" value=\"{size}\"/>"
                   "<Option name=\"outline_color\" type=\"QString\" value=\"#ffffff\"/></Option></layer></symbol>")
        elif line:
            sym = (f"<symbol type=\"line\" name=\"0\" alpha=\"1\"><layer class=\"SimpleLine\"><Option type=\"Map\">"
                   f"<Option name=\"line_color\" type=\"QString\" value=\"{line}\"/><Option name=\"line_width\" type=\"QString\" value=\"{width}\"/>"
                   "</Option></layer></symbol>")
        else:
            style = "solid" if fill else "no"
            sym = (f"<symbol type=\"fill\" name=\"0\" alpha=\"1\"><layer class=\"SimpleFill\"><Option type=\"Map\">"
                   f"<Option name=\"color\" type=\"QString\" value=\"{fill or '#ffffff'}\"/><Option name=\"style\" type=\"QString\" value=\"{style}\"/>"
                   f"<Option name=\"outline_color\" type=\"QString\" value=\"{outline}\"/><Option name=\"outline_width\" type=\"QString\" value=\"{width}\"/>"
                   "</Option></layer></symbol>")
        lab = ""
        if label:
            lab = (f"  <labeling type=\"simple\"><settings><text-style fieldName=\"{label}\" fontFamily=\"Arial\" fontSize=\"8\" "
                   "textColor=\"34,34,34,255\"/><text-buffer bufferDraw=\"1\" bufferSize=\"0.8\" bufferColor=\"255,255,255,255\"/>"
                   "</settings></labeling>\n")
        body = f"  <renderer-v2 type=\"singleSymbol\"><symbols>{sym}</symbols></renderer-v2>\n{lab}"
        doc = HEAD + body + "</qgis>\n"
        with open(os.path.join(self.dir, name + ".qml"), "w", encoding="utf-8") as f:
            f.write(doc)
        # Also store it inside the GeoPackage as the default style, so QGIS applies it on open.
        con = sqlite3.connect(os.path.join(self.dir, "map_layers.gpkg"))
        con.execute("CREATE TABLE IF NOT EXISTS layer_styles (id INTEGER PRIMARY KEY AUTOINCREMENT, f_table_catalog TEXT, "
                    "f_table_schema TEXT, f_table_name TEXT, f_geometry_column TEXT, styleName TEXT, styleQML TEXT, "
                    "styleSLD TEXT, useAsDefault BOOLEAN, description TEXT, owner TEXT, ui TEXT, update_time DATETIME)")
        con.execute("DELETE FROM layer_styles WHERE f_table_name = ?", (name,))
        con.execute("INSERT INTO layer_styles (f_table_catalog, f_table_schema, f_table_name, f_geometry_column, styleName, "
                    "styleQML, styleSLD, useAsDefault, description, owner, update_time) "
                    "VALUES ('', '', ?, 'geom', ?, ?, '', 1, '', '', datetime('now'))", (name, name, doc))
        con.commit()
        con.close()

    def readme(self, title, maps, notes=()):
        """maps: [(file_name_to_export, what_the_map_shows)]. The owner exports each map as webp with that name."""
        lines = [f"# {title}: QGIS folder", "", "Open QGIS and drag the layers in. Every layer opens already styled: rasters read the .qml beside them and",
                 "map_layers.gpkg holds its own styles. The spare .qml files are there if a style needs reloading.", "",
                 "## Layers", ""] + [f"- {l}" for l in self.layers] + ["", "## Maps to make", "",
                 "Export each layout as webp into src/assets/casestudies/<name>/ with these names, then the page step can run.", ""]
        lines += [f"- {f}.webp: {d}" for f, d in maps]
        if notes:
            lines += ["", "## Notes", ""] + [f"- {n}" for n in notes]
        with open(os.path.join(self.dir, "README.md"), "w", encoding="utf-8") as f:
            f.write("\n".join(lines) + "\n")
        for fn in sorted(os.listdir(self.dir)):
            mb = os.path.getsize(os.path.join(self.dir, fn)) / 1e6
            print(f"{fn:40s} {mb:6.2f} MB" + ("  TOO BIG (limit 5 MB)" if mb > 5 else ""))
