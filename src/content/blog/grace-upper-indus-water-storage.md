---
title: "Water storage decline in the Upper Indus Basin"
description: "A GRACE/GRACE-FO analysis of terrestrial water storage and hydroclimatic anomalies from 2003 to 2023."
date: 2026-11-27
kind: "Technical note"
datasets: ["GRACE/GRACE-FO RL06.3Mv04", "ERA5-Land", "MODIS MOD10A1", "HydroBASINS v1"]
repo: "https://github.com/MORAWA-dev/grace-indus-water-storage"
tags: ["GRACE", "Hydrology", "Cryosphere", "Time series"]
---

## 1. Research question

The Upper Indus is a mountainous catchment shaped by snow and glacier dynamics. Building on regional gravimetry work such as Khan et al. (2026) in Bari Doab, this study asks at native regional gravimetry scales: what is the 2003–2023 terrestrial water storage (TWS) trend in the Upper Indus relative to the connected Indus Basin, and how do climate and snow-cover anomalies relate to observed TWS variability?

## 2. Study area and datasets

HydroBASINS level 7 topology was used to delineate the upstream drainage network above the outlet polygon containing 72.70°E, 34.12°N near Tarbela. The operational Upper Indus domain covers 208,285 km² (104 polygons), and the connected full Indus domain covers 864,625 km² (361 polygons); the two basin series are nested rather than independent.

Monthly observations from January 2003 to December 2023 (252 calendar months) were retrieved in Google Earth Engine:
- **NASA JPL GRACE/GRACE-FO CRI mascons RL06.3Mv04:** equivalent water thickness in cm on a nominal 0.5° grid (~55.66 km sampling; 210 observed months retained without interpolation).
- **ECMWF ERA5-Land:** monthly total precipitation and 2 m air temperature (~11 km sampling; 252 months).
- **MODIS Terra MOD10A1 v6.1:** daily snow detection (~2 km sampling), screened for valid NDSI and basic QA 0–1, requiring at least 10 valid days per pixel and at least 70% valid basin coverage (yielding 250 valid months for Indus and 229 for Upper Indus).

## 3. Methodology

All datasets were sampled in EPSG:4326 with explicit physical pixel-area weighting. MODIS snow detection (>0) represents observed snow-detection frequency rather than snow water equivalent. TWS was decomposed by ordinary least squares into a linear trend, fixed calendar-month seasonal components, and residuals, using a Bartlett HAC covariance estimator with 12 calendar-month lags and zero scores for missing GRACE observations. Climate predictors were deseasonalized and detrended, and Pearson correlations with TWS residuals were evaluated across predictor leads of 0–6 months, adjusting p-values across 42 comparisons via Benjamini–Hochberg (BH).

## 4. Scientific figures and maps

<figure class="research-figure">
  <a href="https://raw.githubusercontent.com/MORAWA-dev/grace-indus-water-storage/main/qgis/upper_indus_elevation_map.png"><img src="https://raw.githubusercontent.com/MORAWA-dev/grace-indus-water-storage/main/qgis/upper_indus_elevation_map.png" alt="SRTM elevation and Indus and Upper Indus watershed boundaries" loading="lazy"></a>
  <figcaption>SRTM elevation and nested HydroBASINS level 7 domains, showing the approximate Tarbela outlet.</figcaption>
</figure>

<figure class="research-figure">
  <a href="https://raw.githubusercontent.com/MORAWA-dev/grace-indus-water-storage/main/figures/lag_correlations.png"><img src="https://raw.githubusercontent.com/MORAWA-dev/grace-indus-water-storage/main/figures/lag_correlations.png" alt="Hydroclimatic lag correlations for both basins" loading="lazy"></a>
  <figcaption>Exploratory hydroclimatic lag correlations (0–6 months); circled points mark BH-adjusted statistical significance.</figcaption>
</figure>

## 5. Results

| Metric | Indus | Upper Indus |
|---|---:|---:|
| Available TWS months | 210 | 210 |
| Precipitation and temperature months (each) | 252 | 252 |
| Valid snow months | 250 | 229 |
| TWS trend (cm/year) | −0.939 | −0.762 |
| 95% HAC CI (cm/year) | −1.131 to −0.747 | −0.972 to −0.551 |
| Mean snow detection (%) | 21.81 | 49.79 |
| Mean temperature (°C) | 10.56 | −6.55 |
| Seasonal TWS peak | March | April |
| Seasonal TWS minimum | November | November |

Both domains exhibit statistically detectable negative linear TWS trends, with Upper Indus showing a larger seasonal peak-to-trough range (~9.4 cm vs. ~7.2 cm). Recent observations after 2021 fall predominantly below the fitted linear trend in both basins, though no formal change-point test was conducted.

| Exploratory same-month association (lag 0) | Indus r | Indus adjusted p | Upper Indus r | Upper Indus adjusted p |
|---|---:|---:|---:|---:|
| Precipitation | 0.358 | 0.0000324 | 0.245 | 0.00100 |
| Temperature | −0.350 | 0.000628 | −0.234 | 0.00617 |
| Snow detection | 0.172 | 0.0537 | 0.271 | 0.0152 |

Snow correlation analyses used 208 paired observations in Indus and 189 in Upper Indus; precipitation and temperature used 210 pairs. Upper Indus snow also shows a significant one-month lead correlation (r = 0.189, adjusted p = 0.0435, n = 190). Because the strongest absolute coefficient is 0.358, single hydroclimatic predictors explain only a modest share of TWS anomaly variance.

## 6. Limitations

Effective GRACE mascon resolution (~3°) is substantially coarser than the distributed 0.5° grid, and signal leakage can affect nested catchment boundaries. Glacier storage, groundwater abstraction, runoff, and surface water components were not separated. Snow detection is cloud-sensitive and does not measure snow water equivalent. Temperature may act through both melt and evaporative demand, and reanalysis uncertainty in high mountains constrains interpretation. Neither differences between basin trends nor differences between correlations were formally tested, and no field validation, streamflow analysis, or causal inference was performed.

## 7. Reproducible code and references

- **Repository, datasets, and notebooks:** [github.com/MORAWA-dev/grace-indus-water-storage](https://github.com/MORAWA-dev/grace-indus-water-storage)
- Khan, A. H., Rahman, K. U., Ejaz, N., Ali, M. Z., Jadoon, K. Z., Mao, D., & Shang, S. (2026). Understanding groundwater dynamics of the depleted aquifer in the Indus Basin based on the downscaled GRACE data and groundwater modelling. *Journal of Hydrology: Regional Studies*. [doi:10.1016/j.ejrh.2026.103278](https://doi.org/10.1016/j.ejrh.2026.103278)
- JPL GRACE/GRACE-FO Mascon CRI RL06.3Mv04 ([doi:10.5067/TEMSC-3JC634](https://doi.org/10.5067/TEMSC-3JC634)); Watkins et al. (2015) ([doi:10.1002/2014JB011547](https://doi.org/10.1002/2014JB011547)). GRACE land data are supported by the NASA MEaSUREs Program at [grace.jpl.nasa.gov](https://grace.jpl.nasa.gov).
- Earth Engine datasets: [ERA5-Land Monthly](https://developers.google.com/earth-engine/datasets/catalog/ECMWF_ERA5_LAND_MONTHLY_AGGR), [MODIS MOD10A1 v6.1](https://developers.google.com/earth-engine/datasets/catalog/MODIS_061_MOD10A1), [HydroBASINS v1 Level 7](https://developers.google.com/earth-engine/datasets/catalog/WWF_HydroSHEDS_v1_Basins_hybas_7), [SRTMGL1](https://developers.google.com/earth-engine/datasets/catalog/USGS_SRTMGL1_003).
