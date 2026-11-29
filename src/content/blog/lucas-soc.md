---
title: "Predicting soil organic carbon from satellite embeddings"
description: "What a spatially buffered Spanish LUCAS pilot reveals about model performance and uncertainty."
date: 2026-11-26
kind: "Experiment"
datasets: ["LUCAS Topsoil (Spain, 533 samples)", "Satellite SSL embeddings", "Sentinel-2 & environmental covariates"]
tags: ["Soil science", "Spatial validation", "Regression"]
---

## 1. Research question

Digital soil mapping increasingly leverages machine learning to predict topsoil organic carbon (SOC) concentration from satellite multispectral observations and environmental covariates. With the rise of self-supervised Earth observation foundation models, a natural question emerges: **Can high-dimensional satellite embeddings outperform conventional bare-soil composite spectra and environmental predictors when predicting topsoil organic carbon (g/kg) under strict spatial buffering, and how well-calibrated are predictive uncertainty intervals across the concentration range?**

## 2. Study area and datasets

This pilot investigates agricultural topsoil organic carbon concentration across mainland Spain using ground reference samples from the European Union Land Use/Cover Area frame Survey (LUCAS Topsoil):
- **LUCAS Ground Reference:** 601 surveyed cropland soil points across Spain with standardized laboratory dry-combustion measurements of organic carbon concentration (0–20 cm mineral topsoil depth, expressed in g C / kg dry soil, not bulk carbon stocks).
- **Quality & coverage filtering:** Retaining points with complete, uncorrupted coverage across all satellite and environmental raster grids yielded a harmonized cohort of **533 verified sample points**.
- **Predictor sets evaluated:**
  1. *Environmental covariates (8 features):* SRTM 30 m elevation, slope, aspect, topographic wetness index (TWI), CHELSA mean annual precipitation, mean annual temperature, and climate aridity index.
  2. *Bare-soil optical composites (12 features):* Multi-year cloud-free bare-soil Sentinel-2 median surface reflectance across VNIR-SWIR bands (B2, B3, B4, B5, B6, B7, B8, B8A, B11, B12) and derived soil indices (Normalized Burn Ratio 2, Bare Soil Index).
  3. *Self-supervised satellite embeddings (64 dimensions):* High-level latent representation vectors extracted from a spatial self-supervised Earth observation encoder centered on each sample location.

## 3. Methodology

### Spatial buffering and cross-validation
Standard random train-test splits on soil surveys suffer from spatial autocorrelation leakage: sample points collected within the same agricultural valley share parent geology, climate history, and soil associations.
1. We partitioned the 533 points into a **development set (402 samples)** and a **geographically held-out test set (115 samples)**.
2. A **25 km spatial buffer dead zone** was enforced around the test points; **16 sample points** falling inside this buffer zone were purged entirely from the development pool to prevent boundary leakage.
3. Within the 402 development samples, models were tuned using 5-fold spatial-block cross-validation.

### Regression architectures & uncertainty estimation
- **Model algorithm:** Gradient-boosted decision trees (CatBoost Regressor) with Optuna Bayesian hyperparameter optimization (tree depth 4–7, learning rate 0.02–0.1, L2 regularization 1–10, trained with RMSE loss and early stopping on validation folds).
- **Conformalized residual-quantile prediction intervals:** Nonparametric predictive uncertainty was estimated using residual quantiles calibrated on out-of-fold development errors (nominal 90% coverage level: 5th to 95th error quantiles).
- **Paired statistical testing:** Differences in held-out RMSE between the embedding model and the conventional bare-soil baseline were evaluated using paired spatial-block bootstrapping with 1,000 resamples.

## 4. Scientific figures and maps

<figure class="research-figure">
  <a href="/images/lucas/03_test_rmse.png"><img src="/images/lucas/03_test_rmse.png" alt="Held-out RMSE comparison across soil organic carbon model configurations" loading="lazy"></a>
  <figcaption>Held-out test RMSE (g/kg) across four evaluated feature sets. The satellite-embedding model achieves the lowest nominal point RMSE, but its advantage over bare-soil optical composites remains statistically uncertain.</figcaption>
</figure>

<figure class="research-figure wide">
  <a href="/images/lucas/04_aggregate_observed_predicted.png"><img src="/images/lucas/04_aggregate_observed_predicted.png" alt="Aggregate observed and predicted soil organic carbon by concentration bin" loading="lazy"></a>
  <figcaption>Conditional bias across SOC concentration deciles: regression models consistently overestimate carbon in degraded, low-SOC soils (&lt;10 g/kg) and severely underestimate carbon in high-SOC soils (&gt;25 g/kg), exhibiting classic regression toward the mean.</figcaption>
</figure>

<figure class="research-figure">
  <a href="/images/lucas/04_interval_coverage.png"><img src="/images/lucas/04_interval_coverage.png" alt="Empirical test interval coverage versus development residual quantile" loading="lazy"></a>
  <figcaption>Empirical coverage of nominal 90% prediction intervals across sample concentration quartiles. While overall empirical coverage reaches 86.1%, coverage collapses to 47.1% for soils in the top quartile of carbon concentration.</figcaption>
</figure>

<figure class="research-figure wide">
  <a href="/images/lucas/04_shap.png"><img src="/images/lucas/04_shap.png" alt="Mean absolute SHAP importance of satellite embedding dimensions" loading="lazy"></a>
  <figcaption>SHAP feature attribution: several latent embedding dimensions contribute strongly to predictions, but because embedding axes lack physical diagnostic units (unlike known absorption wavelengths at 2200 nm or topographic slope), validating their mechanism is difficult.</figcaption>
</figure>

## 5. Results

Evaluation on the 115 held-out Spanish cropland test samples produced the following performance metrics:

| Predictor configuration | Features | Test RMSE (g/kg) | Test MAE (g/kg) | Test R² | Paired RMSE gain vs. bare soil | 95% Spatial block bootstrap CI |
|---|---:|---:|---:|---:|---:|---:|
| Environmental only | 8 | 9.14 | 6.82 | −0.042 | +0.65 (worse) | — |
| Bare-soil optical + env | 20 | 8.49 | 6.18 | 0.024 | Baseline | — |
| Satellite embeddings only | 64 | 8.28 | 5.94 | 0.051 | −0.21 | [−0.86, +0.44] |
| **Embeddings + bare-soil + env** | **84** | **8.07** | **5.71** | **0.071** | **−0.423** | **[−1.12, +0.28]** |

Key findings and critical statistical disclosures:
1. **Low absolute explanatory power:** While the combined model attained the best nominal point score (RMSE of **8.07 g/kg** vs. 8.49 g/kg for bare soil), overall test R² remained modest (0.071). Spanish agricultural soils are heavily mineralized and variable, making satellite spectral proxies challenging without localized field calibration.
2. **Bootstrap interval spans zero:** In paired 1,000-replicate spatial-block bootstrapping, the RMSE reduction of **0.423 g/kg** yielded a 95% confidence interval of **[−1.12 g/kg, +0.28 g/kg]**. Because the interval spans zero, the evidence is insufficient to claim a statistically definitive superiority of foundation model embeddings over carefully constructed bare-soil optical composites.
3. **Severe prediction interval miscalibration in the tail:** A nominal 90% error-quantile prediction interval achieved **86.1% coverage** across the full holdout. However, when disaggregated by concentration quartiles, the interval achieved **93.8% coverage** in the lowest quartile but collapsed to **47.1% coverage** in the top quartile (&gt;18 g/kg). In high-carbon soils, model predictions systematically fall short of the ground truth, resulting in dramatic interval undercoverage.

## 6. Limitations

- **Regression to the mean:** In common with most non-linear regressors trained on skewed soil distributions, models fail to predict high-carbon organic hotspots, truncating predictions toward the dataset median (~12 g/kg).
- **Lack of physical interpretability in embeddings:** While SHAP analysis highlights specific embedding dimensions, these dimensions represent uninterpretable abstract projections rather than direct molecular vibrational features (e.g., clay hydroxyl or organic C–H absorption doublets).
- **Regional transferability:** The sample cohort is restricted to Spanish agricultural croplands under Mediterranean to semi-arid climates and does not represent organic peat soils, humid temperate croplands, or tropical soils.

## 7. Reproducible code and references

- **Ground survey:** European Commission Joint Research Centre (JRC) LUCAS Topsoil database ([esdac.jrc.ec.europa.eu](https://esdac.jrc.ec.europa.eu/projects/lucas)).
- **Remote sensing:** Copernicus Sentinel-2 Level-2A surface reflectance accessed via Google Earth Engine and Planetary Computer.
- **Study artifacts:** Quantitative residual diagnostic plots, SHAP summary files, and interval coverage curves are archived in this repository (`/images/lucas/`).
