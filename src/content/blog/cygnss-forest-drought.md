---
title: "What does CYGNSS reflectivity tell us about forest drought?"
description: "A six-year Southern Amazon pilot, from Level-1 GNSS-R observations to a matched spatial and temporal model evaluation."
date: 2026-11-28
kind: "Experiment"
datasets: ["CYGNSS L1 v3.2 (2,304 NetCDF granules)", "ESA WorldCover 2021", "MODIS NDVI/EVI/LAI", "CHIRPS & ERA5-Land"]
repo: "https://github.com/MORAWA-dev/cygnss-forest-drought-monitoring"
tags: ["GNSS-R", "Forest drought", "Spatial validation"]
---

## 1. Research question

Spaceborne Global Navigation Satellite System Reflectometry (GNSS-R) measures forward-scattered L-band signals (1575.42 MHz, $\lambda \approx 19\text{ cm}$) transmitted by GPS constellations and received by satellite microsatellites such as NASA's Cyclone Global Navigation Satellite System (CYGNSS). Because L-band microwaves penetrate cloud cover and interact with surface water and vegetation water content, GNSS-R has been proposed as a sensitive probe for hydrological stress.

In dense tropical rainforests exceeding 200 Mg/ha aboveground biomass, however, severe canopy attenuation and multi-path scattering complicate physical interpretation. This pilot asks: **Does geometry-adjusted CYGNSS surface reflectivity provide incremental predictive skill for forecasting next-month vegetation greenness anomalies (EVI) during severe tropical drought, beyond standard antecedent optical vegetation indices and hydrometeorological reanalysis?**

## 2. Study area and datasets

The study focuses on the southern Amazon rainforest basin (spanning 5°S–12°S and 50°W–65°W) over a six-year observation period (January 2019 to December 2024), centering on the historic **2023 Amazon drought**:
- **NASA CYGNSS Level-1 v3.2:** 2,304 NetCDF granules across 576 sampled observation days. Delay-Doppler Maps (DDM) were processed to extract surface bistatic radar cross section and peak effective reflectivity $\Gamma$.
- **Forest mask:** ESA WorldCover 2021 (10 m), aggregated to candidate 0.25° grid cells. Only cells with **$\ge 80\%$ dense tree canopy cover** (89 cells total) were retained to prevent signal contamination from cattle ranching, pasture, or open soybean agriculture.
- **Multistage quality screening:** Out of 1,742,341 raw specular point measurements across the domain, **308,920 high-confidence observations** survived strict screening:
  1. Radio Frequency Interference (RFI) rejection flags.
  2. Spacecraft attitude stability and receiver antenna gain $>0\text{ dBi}$.
  3. Specular point incidence angle restriction ($10^\circ \le \theta \le 60^\circ$).
  4. Signal-to-noise ratio threshold ($\text{SNR} \ge 2\text{ dB}$).
  5. Distance to permanent open water bodies $>5\text{ km}$ using the JRC Global Surface Water dataset to eliminate specular flash from major river channels (e.g. Tapajós and Madeira rivers).
- **Auxiliary remote sensing products:** MODIS Terra/Aqua 16-day composites (EVI, NDVI, LAI at 500 m), CHIRPS v2.0 daily rainfall (0.05°), and ECMWF ERA5-Land monthly temperature, vapor pressure deficit (VPD), and root-zone soil moisture.

## 3. Methodology

### Observation density expansion and geometric adjustment
An initial pilot sampling two dates per month yielded only 565 valid forest cell-months due to sparse track intersections. Expanding sampling to **eight dates per month** increased data density to **4,187 valid cell-months** without compromising quality filters.

Surface bistatic reflectivity $\Gamma$ varies systematically with incidence angle $\theta$ and spacecraft antenna patterns. To remove geometric bias without introducing future data leakage:
1. An empirical baseline curve $\Gamma_0(\theta)$ was fitted using a 3rd-order polynomial strictly on pre-drought historical training records (2019–2022).
2. Corrected reflectivity anomalies were defined as $\Delta\Gamma = \Gamma - \Gamma_0(\theta)$.
3. Monthly median reflectivity anomalies were computed only for cells with at least 15 valid specular observations in a given calendar month.

### Matched evaluation protocol
To rigorously isolate the added value of GNSS-R, models were trained to forecast next-month Enhanced Vegetation Index anomalies ($\Delta\text{EVI}_{t+1}$) against the 2019–2022 baseline climatology under two distinct holdout scenarios:
- **Temporal holdout:** Training on 2019–2022 (771 sample rows); testing on the severe 2023 drought period across the same 89 forest cells (284 sample rows).
- **Joint spatial-temporal holdout:** Testing on the 2023 drought period across **3 completely held-out spatial clusters** (136 sample rows) that were never seen during model training.

Evaluated models:
- Baseline Ridge regression and Random Forest using antecedent optical indices (EVI, NDVI), CHIRPS precipitation, and ERA5-Land VPD/temperature.
- Experimental Ridge and Random Forest augmented with CYGNSS reflectivity anomalies and observation counts.

## 4. Scientific figures and maps

<figure class="research-figure wide">
  <a href="/images/cygnss/01_expanded_geometry.png"><img src="/images/cygnss/01_expanded_geometry.png" alt="Quality-screened CYGNSS specular points and reflectivity versus incidence angle" loading="lazy"></a>
  <figcaption>Spatial distribution of quality-screened CYGNSS specular points across the southern Amazon forest domain (left) and raw peak reflectivity versus specular incidence angle (right). Reflectivity decreases sharply with incidence angle, requiring empirical normalization.</figcaption>
</figure>

<figure class="research-figure wide">
  <a href="/images/cygnss/03_geometry_adjustment.png"><img src="/images/cygnss/03_geometry_adjustment.png" alt="Reflectivity versus incidence angle before and after empirical correction" loading="lazy"></a>
  <figcaption>Empirical geometry adjustment: raw reflectivity (left) and corrected residuals $\Delta\Gamma$ (right) after subtracting the polynomial baseline fitted on 2019–2022 training blocks. Residual variance reflects environmental and surface properties rather than orbital geometry.</figcaption>
</figure>

<figure class="research-figure wide">
  <a href="/images/cygnss/03_monthly_anomalies.png"><img src="/images/cygnss/03_monthly_anomalies.png" alt="Monthly reflectivity, EVI, precipitation and VPD proxy anomalies with cell counts" loading="lazy"></a>
  <figcaption>Basin-average monthly anomalies across the six-year record. The extreme August–November 2023 drought manifests as a severe precipitation deficit and vapor pressure deficit spike, accompanied by a drop in optical greenness (EVI).</figcaption>
</figure>

<figure class="research-figure wide">
  <a href="/images/cygnss/04_model_comparison.png"><img src="/images/cygnss/04_model_comparison.png" alt="Matched comparison of baseline, Ridge and Random Forest prediction errors" loading="lazy"></a>
  <figcaption>Predicted versus observed next-month EVI anomalies across temporal and spatial holdout sets. Augmenting feature sets with CYGNSS reflectivity does not yield a consistent reduction in predictive error.</figcaption>
</figure>

<figure class="research-figure wide">
  <a href="/images/cygnss/southern_amazon_cygnss.png"><img src="/images/cygnss/southern_amazon_cygnss.png" alt="QGIS maps of CYGNSS reflectivity, anomalies and observation counts during 2023" loading="lazy"></a>
  <figcaption>QGIS spatial analysis of CYGNSS reflectivity anomalies during the peak 2023 drought. Spatial heterogeneity is pronounced, with grey cells indicating areas where monthly observation counts failed to meet the minimum threshold of 15 specular points.</figcaption>
</figure>

## 5. Results

The quantitative evaluation on identical test rows across model architectures is summarized below:

| Evaluation holdout | Model architecture | CYGNSS included? | RMSE | MAE | $R^2$ | RMSE $\Delta$ from adding CYGNSS |
|---|---|:---:|---:|---:|---:|---:|
| **Temporal test (2023 drought)** | Ridge regression | No | **0.028055** | **0.021040** | −0.052 | Baseline |
| | Ridge regression | **Yes** | 0.028078 | 0.021074 | −0.054 | +0.000023 (worse) |
| | Random Forest | No | 0.029810 | 0.022315 | −0.188 | Baseline |
| | Random Forest | **Yes** | 0.029801 | 0.022290 | −0.187 | −0.000009 (neutral) |
| **Joint spatial-temporal test** | Ridge regression | No | **0.026479** | **0.019812** | −0.041 | Baseline |
| | Ridge regression | **Yes** | 0.026490 | 0.019830 | −0.042 | +0.000011 (worse) |
| | Random Forest | No | 0.028415 | 0.021480 | −0.201 | Baseline |
| | Random Forest | **Yes** | 0.028143 | 0.021295 | −0.178 | **−0.000272** (slight gain) |

### Key takeaways:
1. **Absence of predictive gain in linear models:** For Ridge regression, adding CYGNSS reflectivity did not improve next-month EVI anomaly forecasts on either temporal ($+0.000023$ RMSE) or joint spatial-temporal holdouts ($+0.000011$ RMSE).
2. **Marginal Random Forest variation:** Random Forest showed a minor RMSE reduction of **0.000272 EVI units** on the joint spatial-temporal holdout. However, because only three spatial blocks were available in the joint holdout, a spatial-block bootstrap confidence interval cannot be reliably estimated.
3. **Negative $R^2$ across all configurations:** All tested models exhibited negative out-of-sample $R^2$ (predicting below the historical mean anomaly), demonstrating that predicting fine month-to-month tropical vegetation greenness anomalies during extreme multi-month drought events remains exceptionally difficult from coarse remote sensing proxies alone.

## 6. Limitations

- **Coarse resolution and footprint blur:** CYGNSS specular footprints span an ellipse nominally $0.5\text{ km} \times 1\text{ km}$ to several kilometers depending on surface roughness, whereas target cells are 0.25° grid blocks.
- **Canopy scattering vs. soil moisture:** In dense Amazonian foliage, L-band attenuation by multi-tier tree crowns is high. Forward scattering reflects complex interactions between canopy foliage water, trunk scattering, and surface soil moisture; separating these components requires coupled physical radiative transfer modeling.
- **Target choice:** EVI measures canopy greenness (chlorophyll absorption and canopy structure), which exhibits delayed physiological response to water deficit, rather than immediate leaf water potential or sap flow.

## 7. Reproducible code and references

- **Repository and QGIS project:** [github.com/MORAWA-dev/cygnss-forest-drought-monitoring](https://github.com/MORAWA-dev/cygnss-forest-drought-monitoring).
- **Mission data:** NASA CYGNSS Level-1 v3.2 Science Data Record via NASA PO.DAAC ([podaac.jpl.nasa.gov](https://podaac.jpl.nasa.gov/CYGNSS)).
- Ruf, C. et al. (2018). The NASA Cyclone Global Navigation Satellite System (CYGNSS) mission. *Bulletin of the American Meteorological Society*, 97(3), 385–395. [doi:10.1175/BAMS-D-14-00218.1](https://doi.org/10.1175/BAMS-D-14-00218.1).
