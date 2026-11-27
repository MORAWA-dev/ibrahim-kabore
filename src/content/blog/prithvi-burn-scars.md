---
title: "How much does fine-tuning Prithvi improve burned-area mapping?"
description: "A geographic holdout experiment comparing U-Net, frozen Prithvi features and partial fine-tuning on HLS imagery."
date: 2026-11-27
tags: ["Foundation models", "Wildfire", "Spatial validation"]
---

## Experimental setup

I compared three segmentation configurations on a geographically separated HLS burn-scar dataset. The 100 km block split included 485 training chips, 118 validation chips and 163 test chips, with 38 buffer exclusions. Checkpoints were selected using validation performance.

<figure class="research-figure wide">
  <a href="/ibrahim-kabore/images/prithvi/03_training_examples.png"><img src="/ibrahim-kabore/images/prithvi/03_training_examples.png" alt="RGB and false-color HLS scenes beside reference burned-area masks" loading="lazy"></a>
  <figcaption>Training examples showing RGB, SWIR/NIR/red composites and reference burn masks.</figcaption>
</figure>

## Held-out results

| Model | Burn IoU | F1 |
|---|---:|---:|
| U-Net | 0.7550 | 0.8604 |
| Frozen Prithvi | 0.8144 | 0.8977 |
| Partially fine-tuned Prithvi | 0.8221 | 0.9024 |

The frozen model trained fewer than one million parameters, while partial fine-tuning used roughly 51 million trainable parameters. The latter improved IoU by 0.77 percentage points relative to frozen features, with a paired block-bootstrap interval of 0.24 to 1.44 percentage points.

<figure class="research-figure wide">
  <a href="/ibrahim-kabore/images/prithvi/04_segmentation_comparison.png"><img src="/ibrahim-kabore/images/prithvi/04_segmentation_comparison.png" alt="HLS RGB scenes, reference burn masks and predictions from three models" loading="lazy"></a>
  <figcaption>Held-out predictions. The third example shows a reference burn missed by all three models, an important limitation despite the high aggregate IoU.</figcaption>
</figure>

The results apply to this curated geographic holdout. They do not establish robustness to a new continent or independent year.
