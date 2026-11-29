---
title: "What does CYGNSS reflectivity tell us about forest drought?"
description: "A six-year Southern Amazon pilot, from Level-1 GNSS-R observations to a matched temporal and 3-block spatial test."
date: 2026-11-28
kind: "Experiment"
datasets: ["CYGNSS L1 v3.2 (2,304 granules)", "WorldCover 2021", "MODIS NDVI/EVI/LAI", "CHIRPS & ERA5-Land"]
repo: "https://github.com/MORAWA-dev/cygnss-forest-drought-monitoring"
tags: ["GNSS-R", "Forest drought", "Spatial validation"]
---

## 1. Research question

Does spaceborne GNSS-Reflectometry (GNSS-R) peak reflectivity offer additional predictive signal for forecasting optical vegetation anomalies in tropical forests beyond standard optical and climate indicators?

## 2. Study area and datasets

The study spans the southern Amazon (2019–2024), focusing on the August–November 2023 drought window across 89 grid cells identified via WorldCover 2021 with at least 80% tree cover:
- **NASA CYGNSS L1 v3.2:** 2,304 NetCDF granules across 576 sampled days. Quality screening retained 308,920 of 1,742,341 observations after filtering radio-frequency interference, land quality, nearby water, signal-to-noise ratio, and incidence angle.
- **Auxiliary optical and climate products:** MODIS NDVI, EVI, and LAI, CHIRPS precipitation, and ERA5-Land variables. No SMAP measurement survived the strict retrieval screening.

## 3. Methodology

An initial two-dates-per-month sampling yielded only 565 valid forest cell-months; expanding to eight dates per month increased coverage to 4,187 valid cell-months without relaxing quality screening. Reflectivity was empirically adjusted for incidence angle and spacecraft effects using historical training blocks only, then aggregated into monthly medians requiring minimum observation support.

Ridge and Random Forest models were compared with and without CYGNSS reflectivity on identical samples: 771 training rows, 284 temporal test rows, and 136 test rows from three held-out spatial blocks, predicting next-month EVI anomalies against the 2019–2022 climatology. Because only three spatial blocks were held out, this constitutes a pilot spatial test rather than full regional spatial validation.

## 4. Scientific figures and maps

<figure class="research-figure wide">
  <a href="/images/cygnss/01_expanded_geometry.png"><img src="/images/previews/cygnss-01_expanded_geometry-figure.webp" alt="Quality-screened CYGNSS specular points and reflectivity versus incidence angle" width="2400" height="960" loading="lazy" decoding="async"></a>
  <figcaption>Quality-screened observations across the study area and angular distribution.</figcaption>
</figure>

<figure class="research-figure wide">
  <a href="/images/cygnss/03_geometry_adjustment.png"><img src="/images/cygnss/03_geometry_adjustment.png" alt="Reflectivity versus incidence angle before and after empirical correction" loading="lazy"></a>
  <figcaption>Empirical geometry adjustment; reflectivity variability remains after correction.</figcaption>
</figure>

<figure class="research-figure wide">
  <a href="/images/cygnss/03_monthly_anomalies.png"><img src="/images/cygnss/03_monthly_anomalies.png" alt="Monthly reflectivity, EVI, precipitation and VPD proxy anomalies with cell counts" loading="lazy"></a>
  <figcaption>Monthly anomalies against 2019–2022 climatology. Available cells vary with time.</figcaption>
</figure>

<figure class="research-figure wide">
  <a href="/images/cygnss/04_model_comparison.png"><img src="/images/cygnss/04_model_comparison.png" alt="Matched comparison of baseline, Ridge and Random Forest prediction errors" loading="lazy"></a>
  <figcaption>Matched evaluation does not demonstrate a consistent predictive gain from GNSS-R.</figcaption>
</figure>

<figure class="research-figure wide">
  <a href="/images/cygnss/southern_amazon_cygnss.png"><img src="/images/cygnss/southern_amazon_cygnss.png" alt="QGIS maps of CYGNSS reflectivity, anomalies and observation counts during 2023" loading="lazy"></a>
  <figcaption>Event-period reflectivity is spatially heterogeneous; grey cells indicate insufficient support.</figcaption>
</figure>

## 5. Results

All tested models had negative $R^2$: none outperformed a constant test-set mean. Conventional Ridge performed best among tested configurations (RMSE 0.028055 on the temporal test and 0.026479 on the 3-block spatial test, in unitless next-month EVI anomaly units). Adding CYGNSS reflectivity did not improve temporal RMSE. On the 3-block spatial test, Random Forest RMSE fell from 0.026937 to 0.026665 when adding GNSS-R, a reduction of 0.000272; uncertainty could not be estimated reliably with only three held-out spatial blocks.

## 6. Limitations

This is an independent sensitivity pilot, not a retrieval of canopy water content or a broad spatial validation. Only three spatial blocks were held out in the spatial test, which is too few to support block-bootstrap confidence intervals or generalizable spatial claims. Reflectivity responds simultaneously to soil moisture, surface roughness, vegetation attenuation, and viewing geometry, while optical EVI is not field-measured canopy water content.

## 7. Reproducible code and references

- **Code, results, and QGIS project:** [github.com/MORAWA-dev/cygnss-forest-drought-monitoring](https://github.com/MORAWA-dev/cygnss-forest-drought-monitoring)
