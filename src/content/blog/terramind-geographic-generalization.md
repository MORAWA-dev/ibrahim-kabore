---
title: "Can TerraMind generalize across geographic regions?"
description: "A matched optical-radar benchmark on 400 PASTIS-R patches, and the limits of a foundation model under spatial shift."
date: 2026-11-27
tags: ["Foundation models", "Spatial validation", "Agriculture"]
---

## The question

Satellite crop mapping models can perform differently when applied to landscapes outside their training region. I compared six configurations using Sentinel-2, Sentinel-1 and their fusion, with compact U-Nets and frozen TerraMind encoders.

## Experimental design

The PASTIS-R pilot used 240 training, 80 validation and 80 southern test patches. A fixed geographical split and 12 km candidate centroid exclusion rule were established before training. Three seasonal median composites represented each sensor. Checkpoints were chosen using validation crop macro-F1.

## Results

| Model | Southern test macro-F1 |
|---|---:|
| U-Net optical | 0.1074 |
| U-Net radar | 0.0626 |
| U-Net fusion | 0.1294 |
| TerraMind optical | 0.1791 |
| TerraMind radar | 0.1052 |
| TerraMind fusion | 0.1859 |

The TerraMind fusion improvement over U-Net fusion was 5.66 percentage points. A paired 10 km spatial-block bootstrap gave a conditional interval of 2.87–10.41 percentage points; 711 of 1,000 replicates retained all reference-supported crop classes. The improvement of TerraMind fusion over TerraMind optical had an interval that included zero.

## What the result means

The matched configurations suggest value in pretrained representations for this holdout. But the absolute macro-F1 was only 0.186. Rare crops were difficult to identify, and the coarse feature grid blurred parcel boundaries. This is not a deployment-ready map or a full official benchmark. The study uses a single seed and one held-out region; it cannot separate architecture effects from pretraining effects.

**References:** [PASTIS-R dataset](https://doi.org/10.5281/zenodo.5735646); [TerraMind paper](https://arxiv.org/abs/2504.11171).
