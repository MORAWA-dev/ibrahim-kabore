---
title: "Why spatial validation matters in remote sensing"
description: "A practical explanation of geographic leakage, spatial blocks and the difference between interpolation and transfer."
date: 2026-11-25
tags: ["Spatial validation", "Methods"]
---

## The danger of random splitting

Nearby satellite patches can share sensor acquisitions, landscape conditions and even overlapping footprints. Randomly splitting those patches may reward familiarity with nearby locations rather than the ability to generalize.

## A better experiment

Start by defining the deployment question. To predict new fields inside a familiar region, use blocks that separate nearby observations. For transfer to a new region, reserve an entire region. Check actual distances between footprints or centroids, and document which distance definition was used.

<figure class="research-figure">
  <a href="/ibrahim-kabore/images/terramind/02_frozen_regions.png"><img src="/ibrahim-kabore/images/terramind/02_frozen_regions.png" alt="Example of regional geographic holdout used in the crop mapping experiment" loading="lazy"></a>
  <figcaption>Actual regional split from the PASTIS-R pilot: the southern test region is geographically separated from development data.</figcaption>
</figure>

Fit scaling, feature selection and model parameters on training data alone. Select checkpoints using validation data. Inspect the test set only after configurations are frozen.

## Reporting

Accuracy can obscure rare-class errors. Alongside accuracy, report class-balanced F1 or IoU for segmentation, class support and confusion matrices. For regression, include RMSE, MAE, bias and a baseline.

Spatial-block resampling can preserve some geographic dependence while estimating uncertainty in paired model differences. Its results are still conditional on the chosen blocks, test region and model configurations.

The objective is not a higher score. It is a score that answers the intended geographic question.
