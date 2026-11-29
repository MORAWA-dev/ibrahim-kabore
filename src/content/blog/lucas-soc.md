---
title: "Predicting soil organic carbon from satellite embeddings"
description: "What a spatially buffered Spanish LUCAS pilot reveals about model performance and uncertainty."
date: 2026-11-26
kind: "Experiment"
datasets: ["LUCAS Topsoil (Spain, 533 samples)", "Satellite embeddings", "Optical & environmental predictors"]
repo: "https://github.com/MORAWA-dev/lucas-soc-foundation-model-benchmark"
tags: ["Soil science", "Spatial validation", "Regression"]
---

## 1. Research question

Can learned satellite embeddings outperform conventional bare-soil optical and environmental predictors when predicting topsoil organic carbon (SOC) concentration in g/kg under strict spatial buffering, and how well calibrated are predictive uncertainty intervals across concentration ranges?

## 2. Study area and datasets

The pilot evaluates topsoil organic carbon concentration (g/kg, rather than carbon stocks) across Spanish cropland observations from the LUCAS topsoil survey. Out of 601 eligible cropland records, 533 samples had complete common predictor coverage across optical, environmental, and satellite-embedding features.

## 3. Methodology

A frozen spatial split retained 402 development samples and 115 held-out test samples, excluding 16 observations falling inside the spatial buffer zone. Candidate models (PLSR, Ridge, Random Forest and CatBoost) were compared using buffered development cross-validation. CatBoost was selected for satellite embeddings, and Ridge for bare-soil reflectance. Residual-quantile intervals (nominal 90%) and development-set SHAP feature importances were evaluated on the spatial holdout.

## 4. Scientific figures and maps

<figure class="research-figure">
  <a href="/images/lucas/03_test_rmse.png"><img src="/images/lucas/03_test_rmse.png" alt="Held-out RMSE comparison across soil organic carbon model configurations" loading="lazy"></a>
  <figcaption>Held-out test RMSE across predictor sets. The satellite-embedding model attains the lowest point RMSE, though its improvement over bare-soil predictors is not statistically distinguishable from zero.</figcaption>
</figure>

<figure class="research-figure">
  <a href="/images/lucas/04_aggregate_observed_predicted.png"><img src="/images/lucas/04_aggregate_observed_predicted.png" alt="Aggregate observed and predicted soil organic carbon by concentration bin" loading="lazy"></a>
  <figcaption>Aggregated residual bias: low SOC concentrations are overestimated while high SOC concentrations are underestimated.</figcaption>
</figure>

<figure class="research-figure">
  <a href="/images/lucas/04_interval_coverage.png"><img src="/images/lucas/04_interval_coverage.png" alt="Empirical test interval coverage versus development residual quantile" loading="lazy"></a>
  <figcaption>Empirical test interval coverage versus nominal development residual quantiles on the spatial holdout.</figcaption>
</figure>

<figure class="research-figure">
  <a href="/images/lucas/04_shap.png"><img src="/images/lucas/04_shap.png" alt="Mean absolute SHAP importance of satellite embedding dimensions" loading="lazy"></a>
  <figcaption>Development-set mean absolute SHAP importance for satellite embedding dimensions. Latent dimensions are not directly identifiable soil properties.</figcaption>
</figure>

## 5. Results

The development-selected embedding CatBoost model achieved a held-out RMSE of 8.072 g/kg and $R^2$ of 0.071. The bare-soil Ridge comparator had RMSE 8.495 g/kg. The embedding estimate was lower by 0.423 g/kg (better), but the paired spatial-block bootstrap 95% interval for the improvement (comparator minus candidate) was −0.381 to 0.958 g/kg. It spans zero, so there is **no demonstrable gain over the bare-soil baseline**.

Across the full spatial holdout, a nominal 90% residual-quantile interval achieved 86.1% empirical coverage, but coverage dropped to 47.1% for the 17 test observations above the development upper quartile.

## 6. Limitations

Predictions regressed strongly toward the mean of the target distribution, severely underestimating high-SOC cropland soils and losing interval calibration above the development upper quartile. Because the embedding improvement over bare-soil predictors spanned zero under spatial-block resampling and SHAP dimensions lack direct physical interpretability, reporting failure regimes and interval miscalibration alongside RMSE is essential. No restricted reference records are reproduced here.

## 7. Reproducible code and references

- **Code and results:** [LUCAS SOC benchmark repository](https://github.com/MORAWA-dev/lucas-soc-foundation-model-benchmark). Notebooks and aggregate results are available; restricted sample-level LUCAS reference data are not redistributed.
