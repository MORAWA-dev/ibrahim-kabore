---
title: "Predicting soil organic carbon from satellite embeddings"
description: "What a spatially buffered Spanish LUCAS pilot reveals about model performance and uncertainty."
date: 2026-11-26
tags: ["Soil science", "Spatial validation", "Regression"]
---

## Measuring the right target

The goal was to predict measured topsoil organic carbon concentration in g/kg, not carbon stocks. The reference audit retained 601 eligible cropland observations, of which 533 had common predictor coverage.

## Spatial evaluation

The frozen split retained 402 development and 115 test samples; 16 were excluded by the spatial buffer. I compared optical, environmental and satellite-embedding predictors using spatial cross-validation.

The development-selected embedding CatBoost model achieved a held-out RMSE of 8.07 g/kg and R² of 0.071. Its RMSE advantage over the bare-soil comparator was 0.423 g/kg, with a paired spatial-block interval spanning zero.

<figure class="research-figure">
  <a href="/ibrahim-kabore/images/lucas/03_test_rmse.png"><img src="/ibrahim-kabore/images/lucas/03_test_rmse.png" alt="Held-out RMSE comparison across soil organic carbon model configurations" loading="lazy"></a>
  <figcaption>Test RMSE across predictor sets. The embeddings model has the lowest RMSE, but the improvement over bare-soil predictors is uncertain.</figcaption>
</figure>

## Limits of the model

The mean predictions regressed toward the center of the target distribution. The high-SOC group was particularly poorly predicted. A nominal 90% residual interval covered 86.1% of the full holdout, but only 47.1% of observations above the development upper quartile. This is descriptive coverage, not a formal guarantee.

<figure class="research-figure">
  <a href="/ibrahim-kabore/images/lucas/04_aggregate_observed_predicted.png"><img src="/ibrahim-kabore/images/lucas/04_aggregate_observed_predicted.png" alt="Aggregate observed and predicted soil organic carbon by concentration bin" loading="lazy"></a>
  <figcaption>Aggregated residual pattern: lower concentrations are overestimated and higher concentrations underestimated.</figcaption>
</figure>

<figure class="research-figure">
  <a href="/ibrahim-kabore/images/lucas/04_interval_coverage.png"><img src="/ibrahim-kabore/images/lucas/04_interval_coverage.png" alt="Empirical test interval coverage versus development residual quantile" loading="lazy"></a>
  <figcaption>Descriptive residual-interval coverage on the spatial holdout.</figcaption>
</figure>

<figure class="research-figure">
  <a href="/ibrahim-kabore/images/lucas/04_shap.png"><img src="/ibrahim-kabore/images/lucas/04_shap.png" alt="Mean absolute SHAP importance of satellite embedding dimensions" loading="lazy"></a>
  <figcaption>Development-set feature importance. Embedding dimensions are latent features, not directly identifiable soil properties.</figcaption>
</figure>

The central lesson is that a useful digital soil mapping experiment must report where predictions fail, alongside its aggregate score. No restricted reference records are reproduced here.
