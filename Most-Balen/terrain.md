# Terrain research register

T1 Test hillshade against sky-view factor. T2 Find matching Ferraris, Atlas and later sheets. T3 Compare recent photography with restoration records. T4 Check whether water management, tracks and dunes explain unusual shapes before considering structures or military activity.
T5 A square water ring and northeast block are conspicuous. Check early air photos and a finer LiDAR view. T6 Can the long double line south of Mosthuys be matched across maps?
T7 Date the square pond more narrowly with the next imagery series. T8 Check if any LIFE work removed the square or adjacent features.

## T5 and T7 | The square is the best dating test

![The pond through time](sequence.jpg)

Read across each row. Each panel spans about 400 m. The 1971 field and June 1988 strips appear uninterrupted where the dark ring later appears. In February 2003 there is a crisply bounded pond with a central island. In 2015 the black patches coincide with mapped water. On the current GRB map the water outline is still represented. The feature is about 60–70 m across, estimated from the frame, including the island.

**High confidence in a relatively recent visible form.** The most economical explanation is an excavated pond between the 1988 and 2003 photographs. These views cannot rule out recutting a much earlier feature, identify a use such as fishing or prove who paid for it. No medieval interpretation is needed. The decisive next record would be an excavation or pond permit, a cadastral revision or an intermediate dated photograph. On the northeast side of the wider map some rectangular water features are already apparent in the older photography. Do not assign a single age to every pond.

![Fine hillshade of pond, banks and ridges](detail.png)

Above, north is up and the view spans about 480 × 320 m. In the lower third compare the fine parallel features on the south side of the broad straight corridor with the wider rectangular parcels on the north side. The two sets have different spacings. Faceted triangles over smooth areas can come from interpolation where laser returns are scarce. Black areas are not a measure of depth.

## T1, T4 and T6 | What survives on the ground?

1. **The straight corridor below the house. High confidence in continuity at landscape scale.** In Vandermaelen a long double line passes just below Mosthuys. In 1971 a strong straight boundary runs west-southwest from the estate. In both relief views the same broad alignment separates strips. GRB labels a water line in this corridor Mostgracht. A bank, a path and a watercourse may share an alignment. The historic double line alone cannot tell us which element survives. It predates the 1944 events.
2. **The narrow comb. Moderate confidence in agricultural origin.** Immediately below that corridor a run of roughly ten adjacent intervals spans about 80–90 m on the detail image. The repeated relief ends at boundaries. It fits managed wet grassland, later drainage or cultivation. The [specialist irrigation study, p. 51](https://oar.onroerenderfgoed.be/publicaties/OAOE/200/OAOE200-001.pdf#page=51) documents embanked compartments here. It does not date each narrow groove. The report text and caption were available through indexing. The archive returned a temporary outage for the full illustration, so I could not trace its banks individually.
3. **Northern edge.** Irregular hummocky relief gives way to strongly ordered plots. The [regional landscape description](https://inventaris.onroerenderfgoed.be/erfgoedobjecten/135066) supports a dune and valley transition. Closely spaced parallel lines extending into woods may also be planting or drainage beds. A round rise here needs independent archaeological evidence before calling it a mound.
4. **War hypothesis.** I see no coherent trench system or group of unequivocal shell craters in the views inspected. Small pits can result from tree throw, excavation or restoration. LiDAR records the surface and cannot detect buried metal or certify safe ground.

## T2, T3 and T8 | What changed?

Ferraris shows a winding green meadow belt against open heath. The road atlas labels Mosthuis and two watercourses. Vandermaelen adds a clearer view of the house, cross connections and long south-side line. The different house positions in these sheets show why a pin transferred from one would be misleading. The Popp request yielded a blank sheet here and supplies no negative evidence.

Compare 1971's open plots east of the house with the darker tree belts, open water and irregular vegetation in the later surveys. The 2015 relief is a snapshot. In the 2024 image parts of the eastern valley appear open and wet, with a different configuration from the earlier mapped pools. [Kempens Landschap](https://www.kempenslandschap.be/nl/over-kempens-landschap/domeinen/natuur-en-bos/de-most) confirms work on ponds, ditches and drainage. Vegetation, season and water level also change visibility. I found no works plan tying the square to that project or proving its removal.

## Reproducing the comparison

All comparison frames span about 2.4 × 2.1 km, north up. WMS 1.1.1, EPSG:4326, west 5.21623, south 51.1626, east 5.25053, north 51.181495. The comparison uses a common geographic window without local warping. Maps from different surveys can shift by tens of metres or more. Historic features should be compared by their neighbours and orientation. The opening frame is a study window, not a property boundary.

- Digitaal Vlaanderen [DHMV](https://geo.api.vlaanderen.be/DHMV/wms?SERVICE=WMS&REQUEST=GetCapabilities) layers DHMV_II_HILL_25cm and DHMV_II_SVF_25cm. The first uses eight light directions, 35° sun height and twofold vertical exaggeration. Sky-view factor highlights enclosed areas. Both derive from the same laser survey. Overview sampled at about 1.6 m per pixel, detail at about 0.25 m. No raw point heights or depth measurements used.
- [Historical cartography](https://geo.api.vlaanderen.be/histcart/wms?SERVICE=WMS&REQUEST=GetCapabilities) layers ferraris, abw and vandermaelen. [Early summer photography](https://geo.api.vlaanderen.be/OKZ/wms?SERVICE=WMS&REQUEST=GetCapabilities) OKZPAN71VL and OKZRGB79_90VL. [Winter photography](https://geo.api.vlaanderen.be/OMW/wms?SERVICE=WMS&REQUEST=GetCapabilities) OMWRGB00_03VL, 05_07, 12, 18 and 24 series. [Large-scale base](https://geo.api.vlaanderen.be/GRB/wms?SERVICE=WMS&REQUEST=GetCapabilities) GRB_BSK. Source for all map panels is Digitaal Vlaanderen and the underlying map producers.
- To verify dates, query GetFeatureInfo at pixel 470,582 on the original 1500 × 1000 overview with north 51.1770, equivalent to approximately 470,894 in the expanded 1500 × 1312 view. OKZRGB79_90VL_vdc returns 14 June 1988, OMWRGB00_03VL_vdc lists 20–22 February 2003 and DHMVII_vdc returns 24 March 2015. Dates apply at the pond. Mosaic edges elsewhere may differ.

## OpenLiDAR aerial comparison

The two opening layers follow the [OpenLiDAR configuration](https://remotesensing.vlaanderen.be/apps/openlidar/layerconfig.js). The left layer, **DHMV II ORTHO**, uses [OGW](https://geo.api.vlaanderen.be/OGW/wms?SERVICE=WMS&REQUEST=GetCapabilities) OGWRGB13_15VL. Its flight contour at the pond and estate centre gives 24 March 2015. The right layer, **ORTHO recent**, uses [OMWRGBMRVL](https://geo.api.vlaanderen.be/OMWRGBMRVL/wms?SERVICE=WMS&REQUEST=GetCapabilities) Ortho. This is an offline snapshot of the latest winter mosaic. The service returned no local capture date for the recent layer. Both are sampled at about 0.8 m per pixel over the expanded frame. Compare the eastern valley and the open plots north of the house. Season and leaf cover affect visibility.

## Offline detail tiles

The atlas switches to local detail as the displayed map grows. Each LiDAR view and each OpenLiDAR aerial layer has 25 WebP tiles, equivalent to 9,600 × 8,400 pixels per layer, sampled at about 25 cm. The two aerial mosaics retain less detail than the original 10 cm and 15 cm source rasters. Ferraris, Vandermaelen and the detailed Atlas der Buurtwegen also have lossless local tiles. Further zoom enlarges existing pixels. The divider stays fixed on screen. The scale bar is approximate.

## Historical map detail

The [Digitaal Vlaanderen historical map service](https://geo.api.vlaanderen.be/histcart/wms?SERVICE=WMS&REQUEST=GetCapabilities) supplies 25 lossless WebP tiles per historical layer in this atlas. Each covers about 480 × 420 m at 1,920 × 1,680 pixels. Together they span the same northern extension as the aerial imagery. The 25 cm interval is the spacing of the rendered pixels. Actual detail depends on the drawing, paper, scan and georeferencing.

- **Ferraris (1777)** uses the KBR copy at about 1:11,520. Compare field edges and individual tree symbols against the earlier overview.
- **Vandermaelen (1846–54)** was drawn at 1:20,000. The original symbols and lettering limit how much can be read at high zoom.
- **Atlas der Buurtwegen (c. 1840)** offers two distinct plans. Choose **overview** for the route network and Mosthuis label or **detail** for finer parcel divisions. Put one on each side and move the divider to compare. Differences in registration and cartographic purpose can shift or omit details even within this one series.

![Overview and detailed historical layers at the same locations](historical-comparison.jpg)

## Balen sheet follow-up

With the supplied page 51 screenshot available, the three marked blocks can now be checked against the relief. See stuwweiden.png and registration.json for the crop alignment. Source coordinates start at the upper left of balen-sheet.png. Destination units span 960 by 840 across the study frame. The first three affine coefficients give horizontal position, the last three vertical position. The 13 fit points have an RMS residual of 10.7 m, with a maximum of 23.6 m. The fitted points are not independent checkpoints.

S02 shows a spatial correlation peak at 29 horizontal samples along a transect with slope −0.29, about 7.6 m at the rendered resolution. Run stuw_profile.py to reproduce. The rough spacing is a brightness pattern and cannot determine height, age or use. S01 is modified by later work. S03 has weak partial lines. See the short history in the atlas for interpretation.
