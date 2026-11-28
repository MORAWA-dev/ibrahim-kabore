---
title: "What does CYGNSS reflectivity tell us about forest drought?"
description: "A six-year Southern Amazon pilot, from Level-1 GNSS-R observations to a matched spatial and temporal model evaluation."
date: 2026-11-28
tags: ["GNSS-R", "Forest drought", "Spatial validation"]
---

I explored whether GNSS-R offers additional information for predicting optical vegetation anomalies in tropical forests. The study uses CYGNSS peak reflectivity from the southern Amazon (2019–2024), with a focus on the August–November 2023 drought window. This is an independent sensitivity experiment, not a retrieval of canopy water content.

## From observations to monthly forest cells

I processed 2,304 NASA CYGNSS L1 v3.2 NetCDF granules from 576 sampled days. Quality screening retained 308,920 of 1,742,341 observations after filtering radio-frequency interference, land quality, nearby water, signal-to-noise ratio and incidence angle. A first experiment with two dates per month had insufficient matched coverage. Expanding to eight dates per month increased valid forest cell-months from 565 to 4,187 without weakening quality criteria.

<figure class="research-figure wide">
  <a href="/ibrahim-kabore/images/cygnss/01_expanded_geometry.png"><img src="/ibrahim-kabore/images/cygnss/01_expanded_geometry.png" alt="Quality-screened CYGNSS specular points and reflectivity versus incidence angle" loading="lazy"></a>
  <figcaption>Quality-screened observations across the study area and angular distribution.</figcaption>
</figure>

WorldCover 2021 identified 89 grid cells with at least 80% tree cover. I adjusted reflectivity for incidence angle and spacecraft effects using historical training blocks only, then aggregated monthly medians with a minimum observation-support requirement. MODIS NDVI, EVI and LAI, CHIRPS precipitation and ERA5-Land variables supplied complementary indicators. No SMAP measurement survived the strict retrieval screening.

<figure class="research-figure wide">
  <a href="/ibrahim-kabore/images/cygnss/03_geometry_adjustment.png"><img src="/ibrahim-kabore/images/cygnss/03_geometry_adjustment.png" alt="Reflectivity versus incidence angle before and after empirical correction" loading="lazy"></a>
  <figcaption>Empirical geometry adjustment; reflectivity variability remains after correction.</figcaption>
</figure>

<figure class="research-figure wide">
  <a href="/ibrahim-kabore/images/cygnss/03_monthly_anomalies.png"><img src="/ibrahim-kabore/images/cygnss/03_monthly_anomalies.png" alt="Monthly reflectivity, EVI, precipitation and VPD proxy anomalies with cell counts" loading="lazy"></a>
  <figcaption>Monthly anomalies against 2019–2022 climatology. Available cells vary with time.</figcaption>
</figure>

## Does reflectivity improve forecasts?

I compared Ridge and Random Forest models with and without CYGNSS on identical samples: 771 training rows, 284 temporal and 136 joint spatial-temporal test rows. The target was next-month EVI anomaly. Conventional Ridge performed best (RMSE 0.028055 temporally and 0.026479 jointly). Adding reflectivity did not improve temporal RMSE. Random Forest gained only 0.000272 EVI units on the joint test; its uncertainty could not be estimated reliably with just three held blocks. All models had negative R².

<figure class="research-figure wide">
  <a href="/ibrahim-kabore/images/cygnss/04_model_comparison.png"><img src="/ibrahim-kabore/images/cygnss/04_model_comparison.png" alt="Matched comparison of baseline, Ridge and Random Forest prediction errors" loading="lazy"></a>
  <figcaption>Matched evaluation does not demonstrate a consistent predictive gain from GNSS-R.</figcaption>
</figure>

<figure class="research-figure wide">
  <a href="/ibrahim-kabore/images/cygnss/southern_amazon_cygnss.png"><img src="/ibrahim-kabore/images/cygnss/southern_amazon_cygnss.png" alt="QGIS maps of CYGNSS reflectivity, anomalies and observation counts during 2023" loading="lazy"></a>
  <figcaption>Event-period reflectivity is spatially heterogeneous; grey cells indicate insufficient support.</figcaption>
</figure>

The result is limited to this design, target and region. Reflectivity responds to soil moisture, roughness, vegetation attenuation and geometry. EVI is not field-measured canopy-water content. Testing physical sensitivity with independent measurements is the natural next step.

[Code, results and QGIS project](https://github.com/MORAWA-dev/cygnss-forest-drought-monitoring).
