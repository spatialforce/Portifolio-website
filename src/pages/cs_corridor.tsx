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
import fig4 from "../assets/casestudies/hwange-chobe-corridor/fig4_border_current.webp";
import map8 from "../assets/casestudies/hwange-chobe-corridor/map8_current.webp";
import map9 from "../assets/casestudies/hwange-chobe-corridor/map9_scenarios.webp";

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
  ["KAZA border crossings by 291 collared elephants (Fig. 4 of the KAZA policy brief)", "Map, georeferenced", "2010 to 2023", "Openings in the border fence"],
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
      <p className="tc__src">Source: this study. Consistency ratio 0.015. Cells on a fence longer than 3 km were set to 100. Border cells were set from the KAZA crossings (see the border fence section).</p>
    </>
  );
}

const T3 = [
  ["Low (1 to 10)", "55.6"],
  ["Moderate (10 to 25)", "32.8"],
  ["High (25 to 50)", "8.8"],
  ["Very high (50 and over)", "2.8"],
];

const T4 = [
  ["High (within 5 % of the least cost)", "1 370", "959"],
  ["Moderate (5 to 10 %)", "1 045", "654"],
  ["Low (10 to 20 %)", "2 166", "—"],
];

const T5 = [
  ["Sibuyu Forest Reserve", "Forest reserve, Botswana", "36.4"],
  ["Maikaelelo Forest Reserve", "Forest reserve, Botswana", "9.5"],
  ["Land outside protected areas", "—", "51.3"],
];

const T6 = [
  ["Base (AHP weights)", "97.1", "100", "100"],
  ["Equal weights (0.2 each)", "101.1", "100", "86.9"],
  ["Land cover first (people and land cover swapped)", "95.3", "100", "100"],
  ["People doubled", "95.3", "100", "98.7"],
  ["Without water", "81.2", "36.5", "2.9"],
];

const T7 = [
  ["Base model", "405.7", "—", "97.0", "100"],
  ["Open water given wetland resistance (20)", "405.7", "0.0", "97.0", "100"],
  ["Fences longer than 1 km as barriers", "405.7", "0.0", "97.0", "100"],
  ["All mapped fences as barriers", "405.7", "0.0", "97.0", "100"],
  ["Pandamatenga farmland spread by 5 km", "412.0", "1.6", "97.2", "100"],
  ["Narrowest point blocked (4 km radius)", "416.6", "2.7", "96.0", "96.3"],
];

const T8 = [["2.5", "772"], ["5", "1 369"], ["10", "2 415"], ["15", "3 551"], ["20", "4 583"], ["30", "5 874"]];

const T9 = [
  ["North of 18.0° S (Kazungula)", "5.1", "5.9", "8.7"],
  ["18.0 to 18.3° S (Matetsi)", "16.8", "19.2", "25.8"],
  ["18.3 to 18.55° S (Kazuma)", "13.0", "12.9", "15.4"],
  ["18.55 to 18.75° S (Pandamatenga)", "19.2", "10.6", "4.7"],
  ["18.75 to 18.9° S (least-cost path)", "19.1", "16.2", "3.5"],
  ["18.9 to 19.3° S (Sibuyu)", "14.9", "19.1", "10.4"],
  ["South of 19.3° S", "11.9", "16.0", "31.5"],
];

const A = ({ href }: { href: string }) => <a href={href} target="_blank" rel="noopener noreferrer">{href}</a>;

export default function CorridorCaseStudy() {
  return (
    <CaseLayout slug="hwange-chobe-corridor">
      <h1>Least-Cost Corridor Analysis for Elephant Movement Between Hwange and Chobe National Parks, Zimbabwe and Botswana</h1>
      <p className="tc__by">Five weighted resistance factors and the openings in the border fence used to trace the cheapest route and corridor between the two parks.</p>
      <p className="tc__by" style={{ marginTop: 10 }}>Kudzanai Chakavarika (5 December 2026)</p>
      <Facts rows={[["Place", "Hwange District, Zimbabwe, and Chobe District, Botswana"], ["Period", "2020 to 2021"], ["Data", "ESA WorldCover, Copernicus DEM, WorldPop, OpenStreetMap, WDPA, KAZA collar crossings, GBIF"], ["Methods", "AHP cost surface, least-cost path and corridor, circuit theory"], ["Tools", "Python (scikit-image, SciPy, rasterio, GeoPandas), QGIS"]]} />

      <h2>1 Introduction</h2>
      <p>Hwange National Park in western Zimbabwe and Chobe National Park in northern Botswana both lie in the Kavango–Zambezi Transfrontier Conservation Area (KAZA), which holds the largest population of savannah elephants in Africa. Of 291 elephants collared across KAZA, 127 crossed a national border at least once, and crossings between Botswana and Zimbabwe were recorded along several stretches of their shared border (KAZA Elephant Sub Working Group, 2023). The land between the two parks is not one continuous park. On the Botswana side it holds forest reserves, the Pandamatenga commercial farms and the A33 road from Kasane to Nata. Much of the Botswana–Zimbabwe border carries a cordon fence built against foot-and-mouth disease, and fenced borders in KAZA have stopped collared female elephants altogether (KAZA Elephant Sub Working Group, 2023; Naidoo et al., 2022).</p>
      <p>Least-cost modelling is a common way of finding where animals can most easily cross such land (Adriaensen et al., 2003; Beier et al., 2008). Every cell of a resistance surface carries a cost of crossing, and the route with the lowest total cost is the most likely line of movement. Such a surface was built here for elephants and used to find the path and the wider corridor between Hwange and Chobe. A first version, without the border fence, put the crossing where collared elephants crossed least, so the fence was added from the published collar crossings and the model was run again.</p>

      <h2>2 Objectives</h2>
      <ol>
        <li>To model the resistance of the landscape between Hwange and Chobe National Parks to elephant movement from five weighted factors and the border fence.</li>
        <li>To delineate the least-cost path and the least-cost corridor between the two parks.</li>
        <li>To examine the land cover, people, roads and protection along the corridor and identify its narrowest point.</li>
        <li>To test the model against other weights, scenarios, a circuit model and the border crossings of collared elephants.</li>
      </ol>

      <h2>3 Study area</h2>
      <p>The study area is a box from 23.8° E to 27.6° E and from 20.05° S to 17.55° S, holding 98 057 km² of land in Zimbabwe and Botswana (Map 1). Zambia, Namibia and the Zambezi were treated as closed to movement. The box holds the whole of Hwange National Park (14 664 km² on the Zimbabwe side of the border line) and of Chobe National Park (10 514 km²), the Matetsi and Deka safari areas in Zimbabwe and the Chobe, Kazuma, Sibuyu and Maikaelelo forest reserves in Botswana. The shortest straight line between the two parks is 66.5 km. The land is mostly flat and covered mainly by shrubland and woodland. The main settlements are Kasane, Victoria Falls, Hwange, Dete and Pandamatenga.</p>
      <Fig src={map1} cap="Map 1. Study Area Map, showing Hwange and Chobe National Parks and the safari areas and forest reserves around them." />

      <h2>4 Data and methods</h2>
      <p>All data were projected to UTM zone 35S and placed on one grid of 100 m cells (Table 1). Areas and distances were measured on this grid.</p>
      <Table cap="Table 1. Data used in the study" head={["Dataset", "Resolution", "Date", "Use"]} rows={T1} num={9}
        src="Source: Zanaga et al. (2022); European Space Agency (2021); WorldPop (2018); OpenStreetMap contributors (2026); KAZA Elephant Sub Working Group (2023); UNEP-WCMC and IUCN (2026); GBIF.org (2026); Natural Earth (2023)." />

      <h3>Resistance surface</h3>
      <p>Five factors known to slow or turn back elephants were taken from the literature (Table 2). Population density was measured as the number of people within a moving window of 2.1 km, so that a single village counts across the land around it. Woodland and shrubland got the lowest resistance and cropland, built-up land and open water the highest. Resistance falls away from roads and railways and rises away from water, because elephants must drink every day or two. Water included rivers, pans, waterholes, dams and springs mapped in OpenStreetMap and open water in WorldCover. Slope was included because climbing steep ground costs elephants energy (Wall et al., 2006). Each factor was reclassified to a scale from 1 (easy to cross) to 100 (hard to cross). Cells on a fence longer than 3 km were given the highest resistance.</p>
      <p>The weights were set by the Analytic Hierarchy Process (Saaty, 1977). The five factors were compared in pairs, with population ranked above land cover, land cover above roads, roads above water and water above slope, and the weights were taken from the principal eigenvector of the comparison matrix. The consistency ratio was 0.015 (λmax 5.068), well below the limit of 0.10. This shows that the comparisons agree with each other, not that the weights are right for elephants. The resistance surface was the weighted sum of the five factors.</p>
      <FactorTable />

      <h3>Border fence</h3>
      <p>OpenStreetMap shows no fence along the Botswana–Zimbabwe border, so the first model let elephants cross it anywhere. To add the fence, the map of border crossings by 291 collared elephants in the KAZA policy brief (Fig. 4; KAZA Elephant Sub Working Group, 2023) was georeferenced to the country borders. Its symbols are scaled to the number of crossings, so the symbol area within 5 km of each border cell was taken as the crossing intensity, from 0 to 1. The border was drawn three cells wide and each border cell was given a resistance of 100 divided by its intensity, from 100 where crossings were heaviest to 10 000 where they were rare. Cells with no recorded crossing within 5 km, 17 % of the border, were closed. Hwange cells were kept on the Zimbabwe side of the border line and Chobe cells on the Botswana side, so that every route between the parks must cross the fence.</p>

      <h3>Least-cost path and corridor</h3>
      <p>The cost of reaching every cell from Hwange National Park and from Chobe National Park was found with a cost-distance algorithm that moves in eight directions and allows for the longer diagonal steps (van der Walt et al., 2014). The least-cost path was traced back from the cell of Chobe that was cheapest to reach from Hwange. Adding the two cost surfaces gives, in every cell, the cost of the cheapest route between the parks that passes through it. Cells within 5 % of the least cost were classed as high corridor, within 5 to 10 % as moderate and within 10 to 20 % as low. Here, the corridor means the high and moderate classes together.</p>

      <h3>Conditions along the corridor</h3>
      <p>Land cover, people and protected areas were summarised for the path and for the corridor. Road crossings were found where the path cut an OpenStreetMap road. The width of the corridor was measured at every cell of the path as twice the distance from the path to the edge of the corridor. The narrowest point was taken from these widths, leaving out the first and last 2 km where the corridor opens into a park.</p>

      <h3>Sensitivity and further tests</h3>
      <p>The path was traced again with four other sets of weights: equal weights, land cover and population swapped, the population weight doubled and the water factor removed. Each new path was compared with the base path by its length, the share of it inside the base corridor and the share within 2 km of the base path. Three choices were then changed one at a time: open water was given the resistance of wetland (20), and fences longer than 1 km, then all mapped fences, were treated as barriers. Two scenarios were run: the cropland around Pandamatenga spread by 5 km, and the land within 4 km of the narrowest point made impassable. The corridor area was measured at thresholds from 2.5 % to 30 % above the least cost.</p>

      <h3>Circuit theory and checks against elephant data</h3>
      <p>The least-cost path gives one route only. Circuit theory treats the landscape as an electrical circuit in which current spreads over every route in proportion to how easy it is (McRae et al., 2008). Hwange was set to 1 volt and Chobe to 0, and the current through every cell was solved on a 500 m grid built from the same resistance surface. The share of the current on each stretch of the border was compared with the share of the KAZA crossing symbols on the same stretch, by a rank correlation over seven stretches. The resistance at 88 GBIF elephant records located to within 1 km was compared with that of all land cells by a Mann–Whitney U test.</p>

      <h2>5 Results</h2>
      <h3>Resistance to elephant movement</h3>
      <p>Shrubland covers most of the land between the parks (Map 2). Cropland is found mainly around Pandamatenga, and settlement around Hwange town, Victoria Falls, Kasane and Dete. Of the five factors, distance to water had the highest mean resistance (43.5 out of 100), followed by population density (11.6) and roads (10.2), while slope had the lowest (1.9) (Map 3).</p>
      <Fig src={map2} cap="Map 2. Land Cover Map (2021)." />
      <Fig src={map3} cap="Map 3. Resistance Factors Map, each factor reclassified from 1 (easy to cross) to 100 (hard to cross)." />
      <p>Leaving out the closed border cells, the combined resistance had a mean of 13.0 and a median of 8.3 (Map 6). More than half of the land (55.6 %) fell in the low class and 2.8 % in the very high class (Table 3). The highest values follow the roads and towns in Zimbabwe, the Zambezi valley around Victoria Falls and Kasane, and the farms around Pandamatenga.</p>
      <Table cap="Table 3. Share of the land in each resistance class" head={["Resistance class", "Share of land (%)"]} rows={T3} num={1}
        src="Source: this study. Land in Zimbabwe and Botswana inside the study area, 98 057 km²." />

      <h3>Least-cost path and corridor</h3>
      <p>The least-cost path leaves Hwange National Park at its north-western corner and crosses the border at once (25.82° E, 18.82° S), on a stretch where collared elephants were recorded crossing, though less often than further north or south. It then heads west, south of the Pandamatenga farms, to enter Chobe National Park on its south-eastern side (Map 4). At 97.2 km it is 1.46 times the straight line between the parks. Its accumulated cost was 405.6, with the border crossing as the largest single part, and its mean cost per cell was 4.5. The path stays between 1 031 m and 1 077 m.</p>
      <p>The corridor within 10 % of the least cost covers 2 415 km², of which 1 370 km² is high corridor and 1 045 km² moderate (Table 4). A further 2 166 km² falls in the low class. The median width of the corridor along the path is 12.6 km.</p>
      <Table cap="Table 4. Area and population of the corridor classes" head={["Corridor class", "Area (km²)", "People"]} rows={T4} num={1}
        src="Source: this study, from WorldPop 2020. People are not given for the low class, which lies outside the corridor used in this study." />
      <Fig src={map5} cap="Map 4. Least-Cost Corridor Map, the corridor classes and the least-cost path between Hwange and Chobe National Parks." />

      <h3>Conditions along the corridor</h3>
      <p>Shrubland made up 94.7 km of the path and grassland 2.5 km (Figure 1). In the corridor as a whole shrubland was 95.1 % of the land and grassland 4.7 %. About 1 610 people live in the corridor, 959 of them in the high class, at a mean density of 0.7 people per km². The highest density on the path itself was 4.1 people per km².</p>
      <Fig src={fig1} cap="Figure 1. Land cover along the least-cost path." />
      <p>Besides the border, the path crosses one main road, the A33 from Kasane to Nata, at km 25.0 (Figure 2). It crosses no railway and no mapped fence. Of its length, 45.9 km lies in two Botswana forest reserves, Sibuyu and Maikaelelo, and 51.3 km on land outside protected areas (Table 5). Of the corridor as a whole, 44.9 % is protected land.</p>
      <Table cap="Table 5. Length of the least-cost path in each type of land" head={["Area", "Type", "Length (km)"]} rows={T5} num={2}
        src="Source: this study, from OpenStreetMap protected area boundaries for Botswana. Total 97.2 km." />
      <Fig src={fig2} cap="Figure 2. Resistance along the least-cost path from Hwange to Chobe National Park, with the border crossing and the narrowest point of the corridor." />
      <p>The narrowest point of the corridor (6.4 km) lies at km 2.1, at 25.81° E, 18.81° S, just inside Botswana where the corridor squeezes through the opening in the border fence (Map 5). The land there is shrubland with under 1 person per km², 21 km from the nearest main road.</p>
      <Fig src={map6} cap="Map 5. Population Corridor Pressure Map, population density, the corridor, the least-cost path and the narrowest point." />

      <h3>Sensitivity to the weights</h3>
      <p>The path held its position under three of the four other weight sets (Table 6, Figure 3). With land cover and population swapped, the population weight doubled or all weights equal, the new path lay wholly inside the base corridor and at least 86.9 % of it within 2 km of the base path. When the water factor was removed, the path was 15.9 km shorter, only 36.5 % of it lay inside the base corridor and 2.9 % within 2 km of the base path. The position of the path therefore depends on the water layer.</p>
      <Table cap="Table 6. Least-cost paths under other weight sets" head={["Weight set", "Length (km)", "Inside base corridor (%)", "Within 2 km of base path (%)"]} rows={T6} num={1}
        src="Source: this study. Lengths in this table were measured between cell centres." />
      <Fig src={fig3} cap="Figure 3. Share of each alternative path within 2 km of the base path, with its length." />

      <h3>Further tests</h3>
      <p>Treating open water as wetland and adding shorter fences did not change the path or its cost, because the path crosses no open water and no mapped fence (Table 7). Spreading the Pandamatenga farmland by 5 km, from 253 km² to 1 654 km², raised the least cost by 1.6 % and left the path in place. Blocking the narrowest point raised the least cost by 2.7 %. The new path was 1.0 km shorter, 96.3 % of it lay within 2 km of the base path and all of it inside the base corridor (Map 8). The corridor area grows steadily with the threshold, from 772 km² at 2.5 % to 5 874 km² at 30 % (Table 8).</p>
      <Table cap="Table 7. Least cost and path under other choices and scenarios" head={["Test", "Least cost", "Change (%)", "Path length (km)", "Within 2 km of base path (%)"]} rows={T7} num={1}
        src="Source: this study. Lengths were measured between cell centres." />
      <Table cap="Table 8. Corridor area at other thresholds" head={["Threshold (% above least cost)", "Area (km²)"]} rows={T8} num={1}
        src="Source: this study. Land outside the two parks." />
      <Fig src={map9} cap="Map 8. Corridor Scenarios Map, the farmland spread around Pandamatenga, the blocked narrowest point and the path that goes round it." />

      <h3>Circuit model and collared elephants</h3>
      <p>The circuit model agreed with the least-cost path where the path runs: cells on the path had a median current higher than 99.2 % of the land, and the corridor, 3.3 % of the land, carried 14.6 % of the current (Map 7). It also showed other routes. Outside the 2 km next to the parks, the highest current was in the Matetsi Safari Area (25.85° E, 18.60° S), north of Pandamatenga, where current flows from Hwange through Matetsi and Kazuma towards the northern part of Chobe.</p>
      <Fig src={map8} cap="Map 7. Circuit Current Map, current density between Hwange and Chobe National Parks in percentiles, with the least-cost path." />
      <p>Without the border fence, the model sent 38.3 % of its border current across the Pandamatenga stretch (18.55° S to 18.9° S), where only 8.2 % of the collar crossings were recorded, and its ranking of the seven stretches ran against that of the collars (rank correlation −0.50). With the fence added from the crossings, the share on the Pandamatenga stretch fell to 26.8 %, the northern stretches gained, and the ranking moved towards that of the collars (rank correlation 0.32, p = 0.48) (Table 9, Figure 4). The model still gives the Pandamatenga stretch about three times its share of crossings and the far south half its share. Because the fence was set from the same crossings, this agreement is not an independent test.</p>
      <Table cap="Table 9. Share of border crossings on each stretch of the Botswana–Zimbabwe border" head={["Stretch", "Model without fence (%)", "Model with fence (%)", "KAZA collared elephants (%)"]} rows={T9} num={1}
        src="Source: this study; KAZA Elephant Sub Working Group (2023), Fig. 4, georeferenced. Model shares are of the circuit current on the border; KAZA shares are of the crossing symbol area." />
      <Fig src={fig4} cap="Figure 4. Share of border crossings on each stretch of the border: circuit model with the border fence and KAZA collared elephants." />
      <p>Of the 88 GBIF records, 52 lie in protected areas (Map 6). The median resistance at the records was 8.1, against 8.0 for all land cells. The difference was not significant (Mann–Whitney U = 448 501, p = 0.62), so the records did not fall on lower resistance than the land as a whole.</p>
      <Fig src={map7} cap="Map 6. Elephant Records Map, GBIF records located to within 1 km over the resistance surface (the weighted sum of the five factors)." />

      <h2>6 Discussion</h2>
      <p>The first model, built from open satellite and map data alone, put the main crossing between Hwange and Chobe on the stretch of border where collared elephants crossed least. The border fence, missing from OpenStreetMap, was the main gap. Once it was added from the published collar crossings, much of the circuit current moved to the stretches where elephants were seen to cross, above all the Matetsi–Kazuma stretch north of Pandamatenga. The cheapest single route still crosses at Hwange's north-western corner, where the two parks come closest. Collared elephants did cross there, but less often than the model predicts.</p>
      <p>The remaining gaps have likely causes that the data cannot settle. The collar crossings include all movements across the border, not only those between Hwange and Chobe. Many crossings in the far south lead from Hwange towards the Nxai Pan and Makgadikgadi area, which this model does not include, and the GPS tracks of Hwange elephants shown on Movebank go mainly that way. Pandamatenga may hold barriers not in the data, such as farm fences, and a 17 to 22 km game-proof fence is now being built there. The path also depends on the mapped water points, which are uneven: 3 527 of the 5 760 points lie in Botswana and 1 770 in Zimbabwe, 727 of them inside Hwange National Park. The GBIF records, mostly sightings in parks and near roads, neither support nor reject the surface. Resistance models can differ from the routes collared elephants use (Osipova et al., 2019), and a proper test needs the collar tracks themselves.</p>

      <h2>7 Recommendations</h2>
      <p>The model should be tested against the KAZA collar tracks held by the wildlife authorities of Botswana and Zimbabwe before it is used for planning, and the resistance values fitted from those movements instead of expert judgement. The border fence should be mapped from the ground or from high-resolution imagery, so that its openings no longer have to be inferred.</p>
      <p>The openings in the border fence decide where elephants can pass. They should be kept open, above all on the Matetsi–Kazuma stretch north of Pandamatenga and the Sibuyu stretch to the south, where collared elephants crossed most. The opening at Hwange's north-western corner, where the corridor narrows to 6.4 km, should be checked on the ground, together with the effect of the new Pandamatenga fence. Water points in Hwange and the Botswana forest reserves should be mapped completely, since the path depends on them.</p>

      <h2>8 Conclusion</h2>
      <p>A resistance surface built from population, land cover, roads, water and slope, with the border fence set from the crossings of 291 collared elephants, gives a 97.2 km least-cost path between Hwange and Chobe National Parks and a corridor of 2 415 km² within 10 % of the least cost. The path crosses the border at Hwange's north-western corner, runs through shrubland and the Sibuyu and Maikaelelo forest reserves, crosses the A33 road once and is narrowest, at 6.4 km, at the border opening. Without the fence, the model sent its main crossing where collared elephants crossed least. With the fence, the circuit current moved towards the stretches elephants use, though the model still overstates the Pandamatenga stretch. The corridor should be read as a hypothesis to test against collar tracks, not as a confirmed route.</p>

      <h2>References</h2>
      <div className="tc__ref">
        <p>Adriaensen, F., Chardon, J.P., De Blust, G., Swinnen, E. et al. (2003) The application of 'least-cost' modelling as a functional landscape model. Landscape and Urban Planning, 64(4), 233-247. <A href="https://doi.org/10.1016/S0169-2046(02)00242-6" /></p>
        <p>Beier, P., Majka, D.R. and Spencer, W.D. (2008) Forks in the road: choices in procedures for designing wildland linkages. Conservation Biology, 22(4), 836-851. <A href="https://doi.org/10.1111/j.1523-1739.2008.00942.x" /></p>
        <p>European Space Agency (2021) Copernicus Global Digital Elevation Model (GLO-30). <A href="https://doi.org/10.5270/ESA-c5d3d65" /></p>
        <p>GBIF.org (2026) GBIF occurrence data, Loxodonta africana. <A href="https://www.gbif.org" /></p>
        <p>KAZA Elephant Sub Working Group (2023) KAZA policy brief on elephant movements and connectivity. WWF. <A href="https://www.worldwildlife.org/publications/kaza-policy-brief-on-elephant-movements-and-connectivity/" /></p>
        <p>McRae, B.H., Dickson, B.G., Keitt, T.H. and Shah, V.B. (2008) Using circuit theory to model connectivity in ecology, evolution, and conservation. Ecology, 89(10), 2712-2724. <A href="https://doi.org/10.1890/07-1861.1" /></p>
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
