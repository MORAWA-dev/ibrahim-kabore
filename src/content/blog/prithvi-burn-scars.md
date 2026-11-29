---
title: "How much does fine-tuning Prithvi improve burned-area mapping?"
description: "A geographic holdout experiment comparing U-Net, frozen Prithvi features and partial fine-tuning on HLS imagery."
date: 2026-11-27
kind: "Experiment"
datasets: ["Harmonized Landsat Sentinel-2 (HLS) burn-scar chips"]
repo: "https://github.com/MORAWA-dev/prithvi-burn-scar-segmentation"
tags: ["Foundation models", "Wildfire", "Spatial validation"]
---

## 1. Research question

When adapting a pretrained Earth observation foundation model such as Prithvi for wildfire burn-scar segmentation, how much performance is gained by partially fine-tuning the backbone (~51M trainable parameters) compared with training a lightweight decoder on frozen Prithvi features (<1M trainable parameters) or training a U-Net baseline from scratch?

## 2. Study area and datasets

The experiment uses a geographically partitioned Harmonized Landsat Sentinel-2 (HLS) burn-scar segmentation dataset comprising 485 training chips, 118 validation chips, and 163 test chips, with 38 buffer chips excluded to maintain spatial separation under a 100 km block split.

## 3. Methodology

Three segmentation configurations were trained and compared under identical data splits: a standard U-Net baseline, a decoder attached to frozen Prithvi backbone features (<1M trainable parameters), and a partially fine-tuned Prithvi encoder-decoder (~51M trainable parameters). Model checkpoints were selected using validation performance. Uncertainty in the IoU gain between partial fine-tuning and frozen features was quantified via paired spatial-block bootstrapping.

## 4. Scientific figures and maps

<figure class="research-figure wide">
  <a href="/images/prithvi/03_training_examples.png"><img src="/images/previews/prithvi-03_training_examples-figure.webp" alt="RGB and false-color HLS scenes beside reference burned-area masks" width="2160" height="2160" loading="lazy" decoding="async"></a>
  <figcaption>Training examples pairing RGB and SWIR/NIR/red false-color HLS composites with reference burned-area masks.</figcaption>
</figure>

<figure class="research-figure wide">
  <a href="/images/prithvi/04_segmentation_comparison.png"><img src="/images/previews/prithvi-04_segmentation_comparison-figure.webp" alt="HLS RGB scenes, reference burn masks and predictions from three models" width="2400" height="1459" loading="lazy" decoding="async"></a>
  <figcaption>Held-out predictions across all three configurations. The third example highlights a reference burn missed by every model despite strong aggregate IoU.</figcaption>
</figure>

## 5. Results

| Model | Burn IoU | F1 |
|---|---:|---:|
| U-Net | 0.7550 | 0.8604 |
| Frozen Prithvi | 0.8144 | 0.8977 |
| Partially fine-tuned Prithvi | 0.8221 | 0.9024 |

Frozen Prithvi features substantially outperformed the U-Net baseline (+5.94 percentage points IoU). Partially fine-tuning ~51M parameters added a small further 0.77 percentage points in burn IoU over frozen features, with a paired block-bootstrap interval of 0.24 to 1.44 percentage points.

## 6. Limitations

Qualitative inspection reveals failure cases (such as the third held-out example) where all three models miss a reference burn scar despite high aggregate IoU. The supervised geographic split does not establish absence of overlap with Prithvi pretraining imagery; this overlap has not been ruled out. Results reflect performance on a curated 100 km geographic holdout and do not establish generalization across unseen continents or independent fire seasons.

## 7. Reproducible code and references

- **Code and results:** [Prithvi burn-scar segmentation repository](https://github.com/MORAWA-dev/prithvi-burn-scar-segmentation). Notebooks and evaluation code are available; checkpoints and original data are not redistributed.
