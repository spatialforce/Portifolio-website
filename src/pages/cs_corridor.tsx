import CaseLayout, { Facts } from "./CaseLayout";
import map1 from "../assets/casestudies/hwange-chobe-corridor/map1_study_area.webp";
import map2 from "../assets/casestudies/hwange-chobe-corridor/map2_land_cover.webp";
import map3 from "../assets/casestudies/hwange-chobe-corridor/map3_factors.webp";
import map5 from "../assets/casestudies/hwange-chobe-corridor/map5_corridor.webp";
import map6 from "../assets/casestudies/hwange-chobe-corridor/map6_pressures.webp";
import map7 from "../assets/casestudies/hwange-chobe-corridor/map7_records.webp";
import fig1 from "../assets/casestudies/hwange-chobe-corridor/fig1_path_cover.webp";
import fig2 from "../assets/casestudies/hwange-chobe-corridor/fig2_path_profile.webp";
import fig3 from "../assets/casestudies/hwange-chobe-corridor/fig3_sensitivity.webp";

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

const T1 = [
  ["ESA WorldCover v200", "10 m, resampled to 100 m (majority)", "2021", "Land cover factor"],
  ["Copernicus DEM GLO-30", "30 m, slope averaged to 100 m", "2011 to 2015", "Slope factor and elevation"],
  ["WorldPop unconstrained population, Botswana and Zimbabwe", "3 arc-seconds (about 100 m)", "2020", "Population density factor"],
  ["OpenStreetMap roads and railways", "Lines (936 roads, 320 railway lines)", "2026", "Road factor"],
  ["OpenStreetMap rivers, pans, waterholes, dams and springs", "628 rivers, 5 760 water points", "2026", "Water factor"],
  ["OpenStreetMap fences", "Lines longer than 3 km", "2026", "Barriers"],
  ["WDPA (Zimbabwe) and OpenStreetMap (Botswana) protected areas", "Areas", "2026", "Parks, safari areas and forest reserves"],
  ["GBIF elephant occurrence records", "88 points located to within 1 km", "1983 to 2025", "Check of the resistance surface"],
  ["Natural Earth countries and lakes", "Areas", "2023", "Land mask"],
];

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

const T3 = [
  ["Low (1 to 10)", "55.7"],
  ["Moderate (10 to 25)", "32.8"],
  ["High (25 to 50)", "8.8"],
  ["Very high (50 to 100)", "2.7"],
];

const T4 = [
  ["High (within 5 % of the least cost)", "1 165", "841"],
  ["Moderate (5 to 10 %)", "1 134", "699"],
  ["Low (10 to 20 %)", "1 144", "—"],
];

const T5 = [
  ["Sibuyu Forest Reserve", "Forest reserve, Botswana", "34.7"],
  ["Maikaelelo Forest Reserve", "Forest reserve, Botswana", "9.5"],
  ["Land outside protected areas", "—", "51.4"],
];

const T6 = [
  ["Base (AHP weights)", "95.5", "100", "100"],
  ["Equal weights (0.2 each)", "99.3", "100", "86.7"],
  ["Land cover first (people and land cover swapped)", "93.8", "100", "100"],
  ["People doubled", "93.7", "100", "98.7"],
  ["Without water", "80.8", "34.3", "2.9"],
];

const A = ({ href }: { href: string }) => <a href={href} target="_blank" rel="noopener noreferrer">{href}</a>;

export default function CorridorCaseStudy() {
  return (
    <CaseLayout slug="hwange-chobe-corridor">
      <h1>Least-Cost Corridor Analysis for Elephant Movement Between Hwange and Chobe National Parks, Zimbabwe and Botswana</h1>
      <p className="tc__by">Five weighted resistance factors used to trace the cheapest route and corridor across the border between the two parks.</p>
      <p className="tc__by" style={{ marginTop: 10 }}>Kudzanai Chakavarika (5 December 2026)</p>
      <Facts rows={[["Place", "Hwange District, Zimbabwe, and Chobe District, Botswana"], ["Period", "2020 to 2021"], ["Data", "ESA WorldCover, Copernicus DEM, WorldPop, OpenStreetMap, WDPA, GBIF"], ["Methods", "AHP cost surface, least-cost path, least-cost corridor analysis"], ["Tools", "Python (scikit-image, rasterio, GeoPandas), QGIS"]]} />

      <h2>1 Introduction</h2>
      <p>Hwange National Park in western Zimbabwe and Chobe National Park in northern Botswana both lie in the Kavango–Zambezi Transfrontier Conservation Area (KAZA), which holds the largest population of savannah elephants in Africa. Elephants collared across KAZA often cross national borders, and crossings between Botswana and Zimbabwe were recorded along several stretches of their shared border (KAZA Elephant Sub Working Group, 2023). The land between the two parks is not one continuous park. On the Botswana side it holds forest reserves, the Pandamatenga commercial farms and the A33 road from Kasane to Nata. Fences on the Namibia–Botswana border, further west, were found to stop female elephants altogether (Naidoo et al., 2022).</p>
      <p>Least-cost modelling is a common way of finding where animals can most easily cross such land (Adriaensen et al., 2003; Beier et al., 2008). Every cell of a resistance surface carries a cost of crossing, and the route with the lowest total cost is the most likely line of movement. Such a surface was built here for elephants and used to find the path and the wider corridor between Hwange and Chobe, the place where the corridor is narrowest and the pressures along it.</p>

      <h2>2 Objectives</h2>
      <ol>
        <li>To model the resistance of the landscape between Hwange and Chobe National Parks to elephant movement from five weighted factors.</li>
        <li>To delineate the least-cost path and the least-cost corridor between the two parks.</li>
        <li>To examine the land cover, people, roads and protection along the corridor and identify its narrowest point.</li>
        <li>To evaluate how sensitive the path is to the factor weights and compare the resistance surface with elephant records.</li>
      </ol>

      <h2>3 Study area</h2>
      <p>The study area is a box from 23.8° E to 27.6° E and from 20.05° S to 17.55° S, holding 98 057 km² of land in Zimbabwe and Botswana (Map 1). Zambia, Namibia and the Zambezi were treated as closed to movement. The box holds the whole of Hwange National Park (14 686 km²) and of Chobe National Park (10 514 km²), the Matetsi and Deka safari areas in Zimbabwe and the Chobe, Kazuma, Sibuyu and Maikaelelo forest reserves in Botswana. The shortest straight line between the two parks is 66.5 km. The land is mostly flat and covered mainly by shrubland and woodland. The main settlements are Kasane, Victoria Falls, Hwange, Dete and Pandamatenga.</p>
      <Fig src={map1} cap="Map 1. Study Area Map, showing Hwange and Chobe National Parks and the safari areas and forest reserves around them." />

      <h2>4 Data and methods</h2>
      <p>All data were projected to UTM zone 35S and placed on one grid of 100 m cells (Table 1). Areas and distances were measured on this grid.</p>
      <Table cap="Table 1. Data used in the study" head={["Dataset", "Resolution", "Date", "Use"]} rows={T1} num={9}
        src="Source: Zanaga et al. (2022); European Space Agency (2021); WorldPop (2018); OpenStreetMap contributors (2026); UNEP-WCMC and IUCN (2026); GBIF.org (2026); Natural Earth (2023)." />

      <h3>Resistance surface</h3>
      <p>Five factors known to slow or turn back elephants were taken from the literature (Table 2). Population density was measured as the number of people within a moving window of 2.1 km, so that a single village counts across the land around it. Woodland and shrubland got the lowest resistance and cropland, built-up land and open water the highest. Resistance falls away from roads and railways and rises away from water, because elephants must drink every day or two. Water included rivers, pans, waterholes, dams and springs mapped in OpenStreetMap and open water in WorldCover. Slope was included because climbing steep ground costs elephants energy (Wall et al., 2006). Each factor was reclassified to a scale from 1 (easy to cross) to 100 (hard to cross). Cells on a fence longer than 3 km were given the highest resistance.</p>
      <p>The weights were set by the Analytic Hierarchy Process (Saaty, 1977). The five factors were compared in pairs, with population ranked above land cover, land cover above roads, roads above water and water above slope, and the weights were taken from the principal eigenvector of the comparison matrix. The consistency ratio was 0.015 (λmax 5.068), well below the limit of 0.10. The resistance surface was the weighted sum of the five factors.</p>
      <FactorTable />

      <h3>Least-cost path and corridor</h3>
      <p>The cost of reaching every cell from Hwange National Park and from Chobe National Park was found with a cost-distance algorithm that moves in eight directions and allows for the longer diagonal steps (van der Walt et al., 2014). The least-cost path was traced back from the cell of Chobe that was cheapest to reach from Hwange. Adding the two cost surfaces gives, in every cell, the cost of the cheapest route between the parks that passes through it. Cells within 5 % of the least cost were classed as high corridor, within 5 to 10 % as moderate and within 10 to 20 % as low. Here, the corridor means the high and moderate classes together.</p>

      <h3>Conditions along the corridor</h3>
      <p>Land cover, people and protected areas were summarised for the path and for the corridor. Road crossings were found where the path cut an OpenStreetMap road. The width of the corridor was measured at every cell of the path as twice the distance from the path to the edge of the corridor. The narrowest point was taken from these widths, leaving out the first and last 2 km where the corridor opens into a park.</p>

      <h3>Sensitivity and elephant records</h3>
      <p>The path was traced again with four other sets of weights: equal weights, land cover and population swapped, the population weight doubled and the water factor removed. Each new path was compared with the base path by its length, the share of it inside the base corridor and the share within 2 km of the base path. The resistance at 88 GBIF elephant records located to within 1 km was compared with the resistance of all land cells with a Mann–Whitney U test.</p>

      <h2>5 Results</h2>
      <h3>Resistance to elephant movement</h3>
      <p>Shrubland covers most of the land between the parks (Map 2). Cropland is found mainly around Pandamatenga, and settlement around Hwange town, Victoria Falls, Kasane and Dete. Of the five factors, distance to water had the highest mean resistance (43.5 out of 100), followed by population density (11.6) and roads (10.2), while slope had the lowest (1.9) (Map 3).</p>
      <Fig src={map2} cap="Map 2. Land Cover Map (2021)." />
      <Fig src={map3} cap="Map 3. Resistance Factors Map, each factor reclassified from 1 (easy to cross) to 100 (hard to cross)." />
      <p>The combined resistance had a mean of 12.7 and a median of 8.3 (Map 6). More than half of the land (55.7 %) fell in the low class and 2.7 % in the very high class (Table 3). The highest values follow the roads and towns in Zimbabwe, the Zambezi valley around Victoria Falls and Kasane, and the farms around Pandamatenga.</p>
      <Table cap="Table 3. Share of the land in each resistance class" head={["Resistance class", "Share of land (%)"]} rows={T3} num={1}
        src="Source: this study. Land in Zimbabwe and Botswana inside the study area, 98 057 km²." />

      <h3>Least-cost path and corridor</h3>
      <p>The least-cost path leaves Hwange National Park at its north-western corner, crosses the border into Botswana within the first kilometre (25.80° E, 18.79° S) and heads west, south of the Pandamatenga farms, to enter Chobe National Park on its south-eastern side (Map 4). At 95.6 km it is 1.44 times the straight line between the parks. Its accumulated cost was 358.6 and its mean cost per cell 3.9, less than half the median for the whole area. The path stays between 1 031 m and 1 064 m.</p>
      <p>The corridor within 10 % of the least cost covers 2 299 km², of which 1 165 km² is high corridor and 1 134 km² moderate (Table 4). A further 1 144 km² falls in the low class. The median width of the corridor along the path is 12.0 km.</p>
      <Table cap="Table 4. Area and population of the corridor classes" head={["Corridor class", "Area (km²)", "People"]} rows={T4} num={1}
        src="Source: this study, from WorldPop 2020. People are not given for the low class, which lies outside the corridor used in this study." />
      <Fig src={map5} cap="Map 4. Least-Cost Corridor Map, the corridor classes and the least-cost path between Hwange and Chobe National Parks." />

      <h3>Conditions along the corridor</h3>
      <p>Shrubland made up 92.8 km of the path, with 2.5 km of grassland and 0.3 km of tree cover (Figure 1). In the corridor as a whole shrubland was 95.2 % of the land and grassland 4.7 %. About 1 540 people live in the corridor, 841 of them in the high class, at a mean density of 0.7 people per km². The highest density on the path itself was 4.1 people per km².</p>
      <Fig src={fig1} cap="Figure 1. Land cover along the least-cost path." />
      <p>The path crosses one main road, the A33 from Kasane to Nata, at km 23.4, where resistance along the path reaches its highest value (Figure 2). It crosses no railway and no mapped fence longer than 3 km. Of its length, 44.2 km lies in two Botswana forest reserves, Sibuyu and Maikaelelo, and 51.4 km on land outside protected areas (Table 5). Of the corridor as a whole, 45.6 % is protected land.</p>
      <Table cap="Table 5. Length of the least-cost path in each type of land" head={["Area", "Type", "Length (km)"]} rows={T5} num={2}
        src="Source: this study, from OpenStreetMap protected area boundaries for Botswana. Total 95.6 km." />
      <Fig src={fig2} cap="Figure 2. Resistance along the least-cost path from Hwange to Chobe National Park, with the narrowest point of the corridor." />
      <p>The narrowest point of the corridor (7.7 km) lies at km 15.7, at 25.67° E, 18.81° S, about 8 km before the A33 crossing (Map 5). The land there is shrubland with about 1 person per km², 7 km from the road. Map 5 shows the corridor passing south of Pandamatenga and crossing the band of higher population density along the A33.</p>
      <Fig src={map6} cap="Map 5. Population Corridor Pressure Map, population density, the corridor, the least-cost path and the narrowest point." />

      <h3>Sensitivity to the weights</h3>
      <p>The path held its position under three of the four other weight sets (Table 6, Figure 3). With land cover and population swapped, the population weight doubled or all weights equal, the new path lay wholly inside the base corridor and at least 86.7 % of it within 2 km of the base path. When the water factor was removed, the path was 14.7 km shorter, only 34.3 % of it lay inside the base corridor and 2.9 % within 2 km of the base path. The position of the path therefore depends on the water layer.</p>
      <Table cap="Table 6. Least-cost paths under other weight sets" head={["Weight set", "Length (km)", "Inside base corridor (%)", "Within 2 km of base path (%)"]} rows={T6} num={1}
        src="Source: this study. Lengths in this table were measured between cell centres." />
      <Fig src={fig3} cap="Figure 3. Share of each alternative path within 2 km of the base path, with its length." />

      <h3>Elephant records</h3>
      <p>Of the 88 GBIF records, 52 lie in protected areas (Map 6). The median resistance at the records was 8.1, against 7.9 for all land cells. The difference was not significant (Mann–Whitney U = 448 896, p = 0.63), so the records did not fall on lower resistance than the land as a whole.</p>
      <Fig src={map7} cap="Map 6. Elephant Records Map, GBIF records located to within 1 km over the resistance surface (the weighted sum of the five factors)." />

      <h2>6 Discussion</h2>
      <p>The model gives a short, low-cost route between the two parks through shrubland and Botswana forest reserves, with few people and one road crossing. Collared elephants have been recorded crossing between Botswana and Zimbabwe at several places along the border (KAZA Elephant Sub Working Group, 2023; Naidoo et al., 2024). The route found here is one possible crossing, south of the Pandamatenga farms. It is not the only route elephants use.</p>
      <p>Two results limit how far the path can be trusted. First, the path moved almost completely when the water factor was removed, so its exact line follows the mapped water points. These are mapped unevenly in OpenStreetMap: 3 527 of the 5 760 points lie in Botswana and 1 770 in Zimbabwe, 727 of them inside Hwange National Park. Second, the GBIF records did not sit on lower resistance than the land as a whole. Most records are sightings inside parks and near roads, so they show where people saw elephants rather than how elephants move between parks. The test does not support the surface, but it does not reject it either. Resistance models can differ from the routes collared elephants use (Osipova et al., 2019). The population data are for 2020 and the land cover for 2021, and mapped fences may be incomplete.</p>

      <h2>7 Recommendations</h2>
      <p>The model should be tested against the KAZA collar data held by the wildlife authorities of Botswana and Zimbabwe before it is used for planning. The resistance values could then be fitted from movement data instead of expert judgement.</p>
      <p>Water points in Hwange and the Botswana forest reserves should be mapped completely, since the path depends on them. The A33 crossing south of Pandamatenga and the land around the narrowest point at km 15.7 should be checked on the ground for new fences, fields and settlement.</p>

      <h2>8 Conclusion</h2>
      <p>A resistance surface built from population, land cover, roads, water and slope gives a 95.6 km least-cost path for elephants between Hwange and Chobe National Parks and a corridor of 2 299 km² within 10 % of the least cost. The path crosses into Botswana at Hwange's north-western corner, runs through shrubland and the Sibuyu and Maikaelelo forest reserves, crosses the A33 road once and is narrowest, at 7.7 km, south of Pandamatenga. The path held its position under changes to the main weights but not without the water factor, and GBIF elephant records did not fall on lower resistance than the land around them.</p>

      <h2>References</h2>
      <div className="tc__ref">
        <p>Adriaensen, F., Chardon, J.P., De Blust, G., Swinnen, E. et al. (2003) The application of 'least-cost' modelling as a functional landscape model. Landscape and Urban Planning, 64(4), 233-247. <A href="https://doi.org/10.1016/S0169-2046(02)00242-6" /></p>
        <p>Beier, P., Majka, D.R. and Spencer, W.D. (2008) Forks in the road: choices in procedures for designing wildland linkages. Conservation Biology, 22(4), 836-851. <A href="https://doi.org/10.1111/j.1523-1739.2008.00942.x" /></p>
        <p>European Space Agency (2021) Copernicus Global Digital Elevation Model (GLO-30). <A href="https://doi.org/10.5270/ESA-c5d3d65" /></p>
        <p>GBIF.org (2026) GBIF occurrence data, Loxodonta africana. <A href="https://www.gbif.org" /></p>
        <p>KAZA Elephant Sub Working Group (2023) KAZA policy brief on elephant movements and connectivity. WWF. <A href="https://www.worldwildlife.org/publications/kaza-policy-brief-on-elephant-movements-and-connectivity/" /></p>
        <p>Naidoo, R., Beytell, P., Brennan, A., Kilian, W. et al. (2022) Challenges to elephant connectivity from border fences in the world's largest transfrontier conservation area. Frontiers in Conservation Science, 3, 788133. <A href="https://doi.org/10.3389/fcosc.2022.788133" /></p>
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
