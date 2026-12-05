import CaseLayout, { Facts } from "./CaseLayout";
import map1 from "../assets/casestudies/hwange-nxai-corridor/map1_study_area.webp";
import map2 from "../assets/casestudies/hwange-nxai-corridor/map2_land_cover.webp";
import map3 from "../assets/casestudies/hwange-nxai-corridor/map3_factors.webp";
import map4 from "../assets/casestudies/hwange-nxai-corridor/map4_resistance.webp";
import map5 from "../assets/casestudies/hwange-nxai-corridor/map5_corridor.webp";
import map6 from "../assets/casestudies/hwange-nxai-corridor/map6_pressures.webp";

function Fig({ src, cap }: { src: string; cap: string }) {
  return (
    <figure>
      <a href={src} target="_blank" rel="noopener noreferrer"><img src={src} alt={cap} loading="lazy" /></a>
      <figcaption>{cap}</figcaption>
    </figure>
  );
}

function Table({ cap, head, rows, num, src }: { cap: string; head: string[]; rows: string[][]; num: number; src: string }) {
  return (
    <>
      <p className="tc__cap">{cap}</p>
      <div className="tc__tw">
        <table>
          <thead><tr>{head.map((h, i) => <th key={h} className={i >= num ? "n" : undefined}>{h}</th>)}</tr></thead>
          <tbody>{rows.map((r) => <tr key={r.join("|")}>{r.map((c, i) => <td key={i} className={i >= num ? "n" : undefined}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <p className="tc__src">{src}</p>
    </>
  );
}

const T2: [string, string, [string, string][]][] = [
  ["Population density (people per km²)", "0.419", [["< 2", "1"], ["2 – 5", "10"], ["5 – 11", "40"], ["11 – 25", "80"], ["> 25", "100"]]],
  ["Land cover", "0.263", [["Tree cover", "1"], ["Shrubland", "5"], ["Grassland", "10"], ["Wetland", "20"], ["Bare ground", "50"], ["Cropland", "80"], ["Built-up and water", "100"]]],
  ["Distance to a road or railway (m)", "0.160", [["< 500", "100"], ["500 – 1 000", "70"], ["1 000 – 2 000", "40"], ["2 000 – 5 000", "15"], ["> 5 000", "1"]]],
  ["Distance to water (m)", "0.097", [["< 1 000", "1"], ["1 000 – 3 000", "10"], ["3 000 – 5 000", "30"], ["5 000 – 10 000", "60"], ["> 10 000", "100"]]],
  ["Slope (degrees)", "0.062", [["< 5", "1"], ["5 – 10", "10"], ["10 – 20", "40"], ["20 – 30", "70"], ["> 30", "100"]]],
];

function FactorTable() {
  return (
    <>
      <p className="tc__cap">Table 2. Factors, classes, resistance values and AHP weights</p>
      <div className="tc__tw">
        <table>
          <thead><tr><th>Factor</th><th>Class</th><th className="n">Resistance</th><th className="n">Weight</th></tr></thead>
          <tbody>
            {T2.map(([f, w, cls]) => cls.map(([c, r], i) => (
              <tr key={f + c}>
                {i === 0 && <td rowSpan={cls.length}>{f}</td>}
                <td>{c}</td>
                <td className="n">{r}</td>
                {i === 0 && <td rowSpan={cls.length} className="n">{w}</td>}
              </tr>
            )))}
          </tbody>
        </table>
      </div>
      <p className="tc__src">Source: this study. Consistency ratio 0.015. Cells on a fence longer than 3 km were set to 100.</p>
    </>
  );
}

const T1 = [
  ["ESA WorldCover v200", "10 m, resampled to 100 m (majority)", "2021", "Land cover factor"],
  ["Copernicus DEM GLO-30", "30 m, slope averaged to 100 m", "2011 to 2015", "Slope factor and elevation"],
  ["WorldPop unconstrained population, Botswana and Zimbabwe", "3 arc-seconds (about 100 m)", "2020", "Population density factor"],
  ["OpenStreetMap roads and railways", "Lines (1 329 roads, 346 railway lines)", "2026", "Road factor"],
  ["OpenStreetMap rivers, pans, waterholes, dams and springs", "814 rivers, 6 119 water points", "2026", "Water factor"],
  ["OpenStreetMap fences", "Lines longer than 3 km", "2026", "Barriers"],
  ["WDPA (Zimbabwe) and OpenStreetMap (Botswana) protected areas", "Areas", "2026", "Parks, safari areas and forest reserves"],
  ["Elephant pathways from GPS collars (Naidoo et al., 2024, Fig. 3)", "Map, georeferenced (error 1 to 4 km)", "Published 2024", "Check of the route"],
  ["Natural Earth countries and lakes", "Areas", "2023", "Land mask"],
];

const T3 = [
  ["Low (1 to 10)", "47.2"],
  ["Moderate (10 to 25)", "38.2"],
  ["High (25 to 50)", "11.0"],
  ["Very high (50 and over)", "3.6"],
];

const T4 = [
  ["High (within 5 % of the least cost)", "1 838", "2 021"],
  ["Moderate (5 to 10 %)", "817", "824"],
  ["Low (10 to 20 %)", "1 719", "—"],
];

const T5 = [
  ["Sibuyu Forest Reserve", "Forest reserve, Botswana", "37.7"],
  ["Land outside protected areas", "—", "99.1"],
];

const T6 = [
  ["Length (km)", "136.9", "120.1"],
  ["Border crossing", "25.80° E, 18.79° S", "25.84° E, 18.83° S"],
  ["Cropland and built-up land crossed (km)", "0", "0"],
  ["Main road crossings", "1", "1"],
  ["Highest population density on the path (people per km²)", "4.9", "2.1"],
  ["Mean distance from water (km)", "1.6", "7.0"],
  ["Path cells (2 km) holding collar pathways (%)", "57.6", "45.2"],
];

const T7 = [
  ["All land outside the two parks", "12.3", "1.0"],
  ["Corridor within 10 % of the least cost", "54.4", "4.4"],
  ["Least-cost path", "57.6", "4.7"],
];

const A = ({ href }: { href: string }) => <a href={href} target="_blank" rel="noopener noreferrer">{href}</a>;

export default function CorridorCaseStudy() {
  return (
    <CaseLayout slug="hwange-nxai-corridor">
      <h1>Least-Cost Corridor Analysis for Elephant Movement Between Hwange and Nxai Pan National Parks, Zimbabwe and Botswana</h1>
      <p className="tc__by">Five weighted resistance factors used to trace the route with the least human pressure between the two parks, inside a KAZA wildlife dispersal area.</p>
      <p className="tc__by" style={{ marginTop: 10 }}>Kudzanai Chakavarika (5 December 2026)</p>
      <Facts rows={[["Place", "Hwange District, Zimbabwe, and Chobe and Central Districts, Botswana"], ["Period", "2020 to 2021"], ["Data", "ESA WorldCover, Copernicus DEM, WorldPop, OpenStreetMap, WDPA, published elephant pathways"], ["Methods", "AHP cost surface, least-cost path and corridor"], ["Tools", "Python (scikit-image, SciPy, rasterio, GeoPandas), QGIS"]]} />

      <h2>1 Introduction</h2>
      <p>Hwange National Park in western Zimbabwe and Nxai Pan National Park in northern Botswana both lie in the Kavango–Zambezi Transfrontier Conservation Area (KAZA), which holds the largest population of savannah elephants in Africa. The land between them is one of six Wildlife Dispersal Areas named in the KAZA development plan, the Hwange–Makgadikgadi–Nxai Pan WDA (KAZA TFCA Secretariat, 2015). Tracks of GPS-collared elephants show many dispersed pathways between the two parks, across dry land with few people and few barriers (Naidoo et al., 2024). Between the parks lie the Botswana–Zimbabwe border, the A33 road from Kasane to Nata, the Pandamatenga farms and scattered settlements.</p>
      <p>Least-cost modelling is a common way of finding where animals can most easily cross such land (Adriaensen et al., 2003; Beier et al., 2008). Every cell of a resistance surface carries a cost of crossing, and the route with the lowest total cost is the one that meets the fewest obstacles. Here the surface was built mainly from human pressure, so that the route marks where elephants can move between the parks with the least chance of meeting people, farms and roads. It is a planning route, not a forecast of where every elephant goes.</p>

      <h2>2 Objectives</h2>
      <ol>
        <li>To model the resistance of the landscape between Hwange and Nxai Pan National Parks to elephant movement from five weighted factors.</li>
        <li>To delineate the least-cost path and the least-cost corridor between the two parks.</li>
        <li>To examine the land cover, people, roads and protection along the corridor and identify its narrowest point.</li>
        <li>To test the route against the water factor and against published elephant pathways from GPS collars.</li>
      </ol>

      <h2>3 Study area</h2>
      <p>The study area is a box from 23.8° E to 27.6° E and from 20.7° S to 17.55° S, holding 127 397 km² of land in Zimbabwe and Botswana (Map 1). Zambia, Namibia and the Zambezi were treated as closed to movement. The box holds the whole of Hwange National Park (14 664 km²) and of Nxai Pan National Park (2 479 km²), the northern part of Makgadikgadi Pans National Park and the forest reserves of northern Botswana. The shortest straight line between Hwange and Nxai Pan is 112.3 km. The land is flat, from about 900 m to 1 100 m, and covered mainly by shrubland. The main settlements are Victoria Falls, Kasane, Hwange, Dete, Pandamatenga and Nata.</p>
      <Fig src={map1} cap="Map 1. Study Area Map, showing Hwange and Nxai Pan National Parks and the protected areas around them." />

      <h2>4 Data and methods</h2>
      <p>All data were projected to UTM zone 35S and placed on one grid of 100 m cells (Table 1). Areas and distances were measured on this grid.</p>
      <Table cap="Table 1. Data used in the study" head={["Dataset", "Resolution", "Date", "Use"]} rows={T1} num={9}
        src="Source: Zanaga et al. (2022); European Space Agency (2021); WorldPop (2018); OpenStreetMap contributors (2026); UNEP-WCMC and IUCN (2026); Naidoo et al. (2024); Natural Earth (2023)." />

      <h3>Resistance surface</h3>
      <p>Five factors known to slow or turn back elephants were taken from the literature (Table 2). Population density was measured as the number of people within a moving window of 2.1 km, so that a single village counts across the land around it. Woodland and shrubland got the lowest resistance and cropland, built-up land and open water the highest. Resistance falls away from roads and railways and rises away from water, because elephants must drink every day or two. Water included rivers, pans, waterholes, dams and springs mapped in OpenStreetMap and open water in WorldCover. Slope was included because climbing steep ground costs elephants energy (Wall et al., 2006). Each factor was reclassified to a scale from 1 (easy to cross) to 100 (hard to cross). Cells on a fence longer than 3 km were given the highest resistance.</p>
      <p>The weights were set by the Analytic Hierarchy Process (Saaty, 1977). The five factors were compared in pairs, with population ranked above land cover, land cover above roads, roads above water and water above slope, so that human pressure carries most of the weight. The weights were taken from the principal eigenvector of the comparison matrix. The consistency ratio was 0.015, well below the limit of 0.10. This shows that the comparisons agree with each other, not that the weights are right for elephants. The resistance surface was the weighted sum of the five factors (Map 4).</p>
      <FactorTable />

      <h3>Least-cost path and corridor</h3>
      <p>The cost of reaching every cell from Hwange National Park and from Nxai Pan National Park was found with a cost-distance algorithm that moves in eight directions and allows for the longer diagonal steps (van der Walt et al., 2014). The least-cost path was traced back from the cell of Nxai Pan that was cheapest to reach from Hwange. Adding the two cost surfaces gives, in every cell, the cost of the cheapest route between the parks that passes through it. Cells within 5 % of the least cost were classed as high corridor, within 5 to 10 % as moderate and within 10 to 20 % as low. Here, the corridor means the high and moderate classes together.</p>

      <h3>Conditions along the corridor</h3>
      <p>Land cover, people and protected areas were summarised for the path and for the corridor. Road crossings were found where the path cut an OpenStreetMap road. The width of the corridor was measured at every cell of the path as twice the distance from the path to the edge of the corridor. The narrowest point was taken from these widths, leaving out the first and last 2 km where the corridor opens into a park.</p>

      <h3>Water factor and elephant pathways</h3>
      <p>The path was traced again without the water factor, with the other four weights scaled to sum to one, to see how much the water layer shapes the route. The route was then compared with the elephant pathways mapped from about 300 GPS collars across KAZA (Naidoo et al., 2024, Fig. 3). The figure was georeferenced by fitting the outlines of Hwange, Chobe and Nxai Pan National Parks drawn in it to their real outlines (overlap 0.72, error about 1 to 4 km), and the pathway lines were taken from its colours. Because of that error, the comparison was made on cells of 2 km. For the path, the corridor and all land outside the two parks, the share of 2 km cells holding a pathway was measured. The pathways were not used to build the model, so this is an independent check.</p>

      <h2>5 Results</h2>
      <h3>Resistance to elephant movement</h3>
      <p>Shrubland covers most of the land between the parks (Map 2). Cropland is found mainly around Pandamatenga, and settlement around Hwange town, Victoria Falls, Kasane, Dete and Nata. Outside the two parks, distance to water had the highest mean resistance of the five factors (44.0 out of 100), followed by population density (14.2), roads (11.6) and land cover (8.7), while slope had the lowest (1.8) (Map 3).</p>
      <Fig src={map2} cap="Map 2. Land Cover Map (2021)." />
      <Fig src={map3} cap="Map 3. Resistance Factors Map, each factor reclassified from 1 (easy to cross) to 100 (hard to cross)." />
      <p>Outside the two parks, the combined resistance had a mean of 14.5 and a median of 11.3. Almost half of the land (47.2 %) fell in the low class and 3.6 % in the very high class (Table 3). The highest values follow the roads and towns, the Zambezi valley around Victoria Falls and Kasane, and the farms around Pandamatenga.</p>
      <Table cap="Table 3. Share of the land in each resistance class" head={["Resistance class", "Share of land (%)"]} rows={T3} num={1}
        src="Source: this study. Land in Zimbabwe and Botswana inside the study area, outside the two parks." />
      <Fig src={map4} cap="Map 4. Resistance Surface Map, the weighted sum of the five factors." />

      <h3>Least-cost path and corridor</h3>
      <p>The least-cost path leaves Hwange National Park at its north-western corner and crosses the border at once (25.80° E, 18.79° S). It then runs south-west through the Sibuyu Forest Reserve and the open shrubland of northern Botswana to enter Nxai Pan National Park at its north-eastern corner (25.00° E, 19.54° S) (Map 5). At 136.9 km it is 1.22 times the straight line between the parks. Its accumulated cost was 471.9 and its mean cost per cell 3.6. The path stays between 950 m and 1 066 m.</p>
      <p>The corridor within 10 % of the least cost covers 2 655 km², of which 1 838 km² is high corridor and 817 km² moderate (Table 4). A further 1 719 km² falls in the low class. The median width of the corridor along the path is 13.4 km.</p>
      <Table cap="Table 4. Area and population of the corridor classes" head={["Corridor class", "Area (km²)", "People"]} rows={T4} num={1}
        src="Source: this study, from WorldPop 2020. People are not given for the low class, which lies outside the corridor used in this study." />
      <Fig src={map5} cap="Map 5. Least-Cost Corridor Map, the corridor classes and the least-cost path between Hwange and Nxai Pan National Parks." />

      <h3>Conditions along the corridor</h3>
      <p>Shrubland made up 135.3 km of the path, tree cover 0.9 km and grassland 0.7 km. The path crosses no cropland and no built-up land. In the corridor as a whole shrubland was 97.0 % of the land and grassland 2.9 %. About 2 850 people live in the corridor, 2 021 of them in the high class, at a mean density of 1.1 people per km². The highest density on the path itself was 4.9 people per km².</p>
      <p>Besides the border, the path crosses one main road, the A33 from Kasane to Nata, at km 24.3. It crosses no railway and no mapped fence. Of its length, 37.7 km lies in the Sibuyu Forest Reserve and 99.1 km on land outside protected areas (Table 5). Of the corridor as a whole, 28.8 % is protected land. The path stays close to water, at a mean distance of 1.6 km.</p>
      <Table cap="Table 5. Length of the least-cost path in each type of land" head={["Area", "Type", "Length (km)"]} rows={T5} num={2}
        src="Source: this study, from OpenStreetMap protected area boundaries for Botswana. Total 136.9 km." />
      <p>The narrowest point of the corridor (3.7 km) lies at km 2.0, at 25.79° E, 18.79° S, just inside Botswana where the corridor leaves the corner of Hwange. The land there is shrubland with under 1 person per km².</p>
      <Fig src={map6} cap="Map 6. Corridor Pressures Map, population density, roads and fences around the corridor and the least-cost path." />

      <h3>Water factor</h3>
      <p>Without the water factor the path was 16.8 km shorter but left Hwange at the same corner and crossed the border about 6 km to the south-east (Table 6). It also crossed no cropland and one main road. It ran on average 7.0 km from water, against 1.6 km for the base path, and fewer of its cells held collar pathways. The starting corner therefore comes from the shape of the parks and the border, and the water factor bends the route towards water.</p>
      <Table cap="Table 6. Least-cost path with and without the water factor" head={["Measure", "Base model", "Without water"]} rows={T6} num={1}
        src="Source: this study. Without water, the other four weights were scaled to sum to one." />

      <h3>Elephant pathways from GPS collars</h3>
      <p>Of the 2 km cells on land outside the two parks, 12.3 % held an elephant pathway mapped by Naidoo et al. (2024). On the least-cost path the share was 57.6 %, 4.7 times as high, and in the corridor 54.4 %, 4.4 times as high (Table 7). The route therefore runs over land that collared elephants were recorded using, although the pathways also spread widely beyond the corridor.</p>
      <Table cap="Table 7. Share of 2 km cells holding elephant pathways" head={["Area", "Cells with pathways (%)", "Times all land"]} rows={T7} num={1}
        src="Source: this study; Naidoo et al. (2024), Fig. 3, georeferenced. The pathways are not shown on the maps because the article's licence does not allow derivatives." />

      <h2>6 Discussion</h2>
      <p>The route found here avoids people and farmland almost entirely: it crosses no cropland or built-up land, one main road and no railway, and the corridor holds about 1.1 people per km². It lies inside an official KAZA Wildlife Dispersal Area, and more than half of its 2 km cells hold elephant pathways mapped from GPS collars, against an eighth of all land. This supports reading it as a safe line of movement between the parks. It does not mean elephants follow this one line. Naidoo et al. (2024) describe the Hwange–Nxai Pan pathways as many and dispersed, and most of them lie outside the corridor.</p>
      <p>Some limits remain. OpenStreetMap shows no fence along the Botswana–Zimbabwe border, so the model lets elephants cross it anywhere. The KAZA policy brief records collared elephants crossing the border near Hwange's north-western corner, where the path crosses, though less often than further north or south (KAZA Elephant Sub Working Group, 2023), but the fence and its openings were not mapped here. The route depends on the mapped water points, which are uneven: 1 778 of the 6 119 points lie in Zimbabwe, 729 of them inside Hwange National Park. Seasonal pans may hold water in some years and not in others. The weights come from expert judgement, and resistance models can differ from the routes collared elephants use (Osipova et al., 2019).</p>

      <h2>7 Recommendations</h2>
      <p>The A33 crossing at km 24.3 is the one point where the route meets a main road, and it is the first place for warning signs, speed limits or a monitored crossing. The narrowest point, 3.7 km wide where the corridor leaves Hwange, should be kept free of new farms, fences and settlement. The border fence near Hwange's north-western corner should be mapped from the ground or from high-resolution imagery, and its openings kept. Water points along the route, in the Sibuyu Forest Reserve and the shrubland to the south-west, should be mapped completely, since the route depends on them. Before the corridor is used in land-use planning, it should be compared with the original collar tracks held by the wildlife authorities of Botswana and Zimbabwe.</p>

      <h2>8 Conclusion</h2>
      <p>A resistance surface built mainly from human pressure, together with land cover, water and slope, gives a 136.9 km least-cost path between Hwange and Nxai Pan National Parks and a corridor of 2 655 km² within 10 % of the least cost. The path crosses the border at Hwange's north-western corner, runs through shrubland and the Sibuyu Forest Reserve, crosses no farmland and only one main road, the A33, and is narrowest, at 3.7 km, where it leaves Hwange. It lies inside the official Hwange–Makgadikgadi–Nxai Pan Wildlife Dispersal Area, and its cells hold elephant pathways from GPS collars 4.7 times as often as land in general. The corridor marks the safest line between the two parks, not the only one elephants use.</p>

      <h2>References</h2>
      <div className="tc__ref">
        <p>Adriaensen, F., Chardon, J.P., De Blust, G., Swinnen, E. et al. (2003) The application of 'least-cost' modelling as a functional landscape model. Landscape and Urban Planning, 64(4), 233-247. <A href="https://doi.org/10.1016/S0169-2046(02)00242-6" /></p>
        <p>Beier, P., Majka, D.R. and Spencer, W.D. (2008) Forks in the road: choices in procedures for designing wildland linkages. Conservation Biology, 22(4), 836-851. <A href="https://doi.org/10.1111/j.1523-1739.2008.00942.x" /></p>
        <p>European Space Agency (2021) Copernicus Global Digital Elevation Model (GLO-30). <A href="https://doi.org/10.5270/ESA-c5d3d65" /></p>
        <p>KAZA Elephant Sub Working Group (2023) KAZA policy brief on elephant movements and connectivity. WWF. <A href="https://www.worldwildlife.org/publications/kaza-policy-brief-on-elephant-movements-and-connectivity/" /></p>
        <p>KAZA TFCA Secretariat (2015) Kavango Zambezi Transfrontier Conservation Area Master Integrated Development Plan 2015–2020. Kasane, Botswana.</p>
        <p>Naidoo, R., Beytell, P., Brennan, A., Carter, J. et al. (2024) Landscape connectivity for African elephants in the world's largest transfrontier conservation area: a collaborative, multi-scalar assessment. Journal of Applied Ecology. <A href="https://doi.org/10.1111/1365-2664.14746" /></p>
        <p>Natural Earth (2023) Admin 0 countries and lakes, 1:10 million. <A href="https://www.naturalearthdata.com" /></p>
        <p>OpenStreetMap contributors (2026) OpenStreetMap data for Botswana and Zimbabwe, retrieved through the Overpass API. <A href="https://www.openstreetmap.org" /></p>
        <p>Osipova, L., Okello, M.M., Njumbi, S.J., Ngene, S. et al. (2019) Validating movement corridors for African elephants predicted from resistance-based landscape connectivity models. Landscape Ecology, 34, 865-878. <A href="https://doi.org/10.1007/s10980-019-00811-0" /></p>
        <p>Saaty, T.L. (1977) A scaling method for priorities in hierarchical structures. Journal of Mathematical Psychology, 15(3), 234-281. <A href="https://doi.org/10.1016/0022-2496(77)90033-5" /></p>
        <p>UNEP-WCMC and IUCN (2026) Protected Planet: The World Database on Protected Areas (WDPA). Cambridge, UK. <A href="https://www.protectedplanet.net" /></p>
        <p>van der Walt, S., Schönberger, J.L., Nunez-Iglesias, J., Boulogne, F. et al. (2014) scikit-image: image processing in Python. PeerJ, 2, e453. <A href="https://doi.org/10.7717/peerj.453" /></p>
        <p>Wall, J., Douglas-Hamilton, I. and Vollrath, F. (2006) Elephants avoid costly mountaineering. Current Biology, 16(14), R527-R529. <A href="https://doi.org/10.1016/j.cub.2006.06.049" /></p>
        <p>WorldPop (2018) Global high resolution population denominators project, unconstrained 2020. University of Southampton. <A href="https://doi.org/10.5258/SOTON/WP00645" /></p>
        <p>Zanaga, D., Van De Kerchove, R., Daems, D., De Keersmaecker, W. et al. (2022) ESA WorldCover 10 m 2021 v200. Zenodo. <A href="https://doi.org/10.5281/zenodo.7254221" /></p>
      </div>
    </CaseLayout>
  );
}
