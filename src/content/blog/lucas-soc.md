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

## Limits of the model

The mean predictions regressed toward the center of the target distribution. The high-SOC group was particularly poorly predicted. A nominal 90% residual interval covered 86.1% of the full holdout, but only 47.1% of observations above the development upper quartile. This is descriptive coverage, not a formal guarantee.

The central lesson is that a useful digital soil mapping experiment must report where predictions fail, alongside its aggregate score. No restricted reference records are reproduced here.
