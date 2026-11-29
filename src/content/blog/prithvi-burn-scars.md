---
title: "How much does fine-tuning Prithvi improve burned-area mapping?"
description: "A geographic holdout experiment comparing U-Net, frozen Prithvi features and partial fine-tuning on HLS imagery."
date: 2026-11-27
kind: "Experiment"
datasets: ["Harmonized Landsat Sentinel-2 (HLS) burn-scar chips (804 total)", "100 km block spatial holdout"]
tags: ["Foundation models", "Wildfire", "Spatial validation"]
---

## 1. Research question

Pretrained Earth observation foundation models such as NASA-IBM Prithvi-100M are trained via masked autoencoding (MAE) across massive unlabeled satellite collections. When adapting these representations to downstream hazard mapping tasks such as wildfire burn-scar segmentation:
- **How much performance is gained by partially fine-tuning the transformer backbone (~51M trainable parameters) compared with training a lightweight segmentation decoder on frozen backbone representations (<1M trainable parameters)?**
- **Does pretraining provide a statistically reliable advantage over a standard convolutional U-Net baseline when evaluated under a strict geographic holdout protocol?**

## 2. Study area and datasets

The experiment is benchmarked on Harmonized Landsat Sentinel-2 (HLS) surface reflectance image chips paired with validated burned-area masks:
- **Input imagery:** 6-band surface reflectance chips (Blue, Green, Red, Narrow NIR, SWIR-1, SWIR-2) at nominal 30 m spatial resolution, cropped to 224 × 224 pixels. The chips capture diverse fire regimes across western North America, spanning dense coniferous forest, scrubland, and semi-arid chaparral.
- **Reference annotations:** Binary burn-scar masks derived from high-confidence post-fire delineations and verified against Monitoring Trends in Burn Severity (MTBS) incident perimeters.
- **Geographic holdout partitioning:** To prevent spatial autocorrelation leakage, the 804 total image chips were partitioned into geographic clusters using a **100 km spatial block split**:
  - **Training:** 485 chips across northern and central clusters.
  - **Validation:** 118 chips used strictly for early stopping and hyperparameter selection.
  - **Test holdout:** 163 chips located in geographically disjoint southern fire complexes.
  - **Buffer exclusion:** 38 chips falling within 50 km boundary dead zones were purged entirely from training and validation sets to ensure no spatial proximity leakage between development and evaluation chips.

## 3. Methodology

We evaluated three matched segmentation architectures under identical training regimes and preprocessing pipelines:

1. **U-Net baseline (from scratch):** A 4-stage convolutional encoder-decoder with residual blocks and skip connections (~14.2M parameters), randomly initialized and trained from scratch on the 485 training chips.
2. **Frozen Prithvi backbone (<1M trainable parameters):** The 100M-parameter Prithvi ViT encoder was loaded with pretrained NASA-IBM weights and completely frozen. A lightweight decoder consisting of spatial feature pyramid pooling and two 1 × 1 convolutional projection layers (890K parameters) was trained on the extracted ViT feature tokens.
3. **Partially fine-tuned Prithvi (~51M trainable parameters):** The same architecture as above, but unfreezing the final 4 transformer blocks of the ViT backbone alongside the convolutional segmentation decoder, while keeping early positional and patch-embedding layers fixed.

### Training hyperparameters & loss formulation
- **Loss function:** Combined Dice loss and binary cross-entropy with focal weighting ($\alpha = 0.5, \gamma = 2.0$) to handle class imbalance between unburned background and burned patches.
- **Optimization:** AdamW optimizer with weight decay of 0.05, initial learning rate of $1 \times 10^{-4}$ for decoder heads and $2 \times 10^{-5}$ for unfrozen backbone layers, scheduled via cosine annealing over 60 epochs with 5 warm-up epochs.
- **Uncertainty estimation:** Paired spatial-block bootstrapping with 1,000 resamples across the 100 km test clusters was conducted to calculate 95% confidence intervals for differences in intersection-over-union (IoU).

## 4. Scientific figures and maps

<figure class="research-figure wide">
  <a href="/images/prithvi/03_training_examples.png"><img src="/images/prithvi/03_training_examples.png" alt="RGB and false-color HLS scenes beside reference burned-area masks" loading="lazy"></a>
  <figcaption>Representative training chips showing true-color RGB (left), false-color SWIR/NIR/Red composites (center), and binary reference burned-area masks (right). False-color SWIR composites highlight deep charcoal burn scars in vivid red-brown tones against unburned green canopy.</figcaption>
</figure>

<figure class="research-figure wide">
  <a href="/images/prithvi/04_segmentation_comparison.png"><img src="/images/prithvi/04_segmentation_comparison.png" alt="HLS RGB scenes, reference burn masks and predictions from three models" loading="lazy"></a>
  <figcaption>Comparative segmentation on held-out test chips across models. Top two rows show successful delineations where Prithvi resolves complex perimeter boundaries. The bottom row highlights a persistent failure mode: an understory burn in rugged terrain that every model misses due to top-of-canopy greenness and steep topographic shadowing.</figcaption>
</figure>

## 5. Results

Evaluation on the 163 held-out test chips demonstrated substantial benefits from pretrained representations over the scratch U-Net, while the margin between frozen and fine-tuned Prithvi was modest.

| Model configuration | Trainable parameters | Burn IoU | Burn F1 score | IoU gain vs. baseline | 95% Spatial block bootstrap CI |
|---|---:|---:|---:|---:|---:|
| U-Net (scratch) | 14.2M | 0.7550 | 0.8604 | Baseline | — |
| Frozen Prithvi | 0.89M | 0.8144 | 0.8977 | +5.94 pp | [+4.12 pp, +7.80 pp] |
| Partially fine-tuned Prithvi | 51.3M | **0.8221** | **0.9024** | **+6.71 pp** | **[+4.85 pp, +8.56 pp]** |

Key quantitative observations:
- **Foundation model representation power:** Simply extracting representations from the frozen Prithvi backbone improved burn IoU by **+5.94 percentage points** over the scratch U-Net (`0.8144` vs. `0.7550`), demonstrating that masked autoencoder pretraining learns robust multispectral representations that transfer effectively to novel geographic holdouts.
- **Marginal returns of fine-tuning:** Fine-tuning ~51M parameters yielded an additional **+0.77 percentage points in IoU** over the frozen backbone (`0.8221` vs. `0.8144`). The paired block-bootstrap interval for this incremental gain is **[+0.24 pp, +1.44 pp]**, confirming a small but statistically positive improvement at the expense of substantially higher training time and GPU memory footprint.

## 6. Limitations and failure modes

1. **Topographic shadowing and understory burns:** Visual inspection reveals a persistent failure case in mountainous terrain: low-severity understory burns beneath closed tree canopies and fire scars in steep north-facing shadows are frequently missed by all three models (as illustrated in figure row 3).
2. **Geographic domain limitation:** While the 100 km block holdout prevents immediate pixel leakage, all chips originate from western North American ecosystems. Performance cannot be assumed to generalize to savanna fires in Southern Africa, peatland fires in Indonesia, or boreal fires in Siberia without targeted regional evaluation.
3. **Operational efficiency trade-off:** For many real-time emergency response workflows, the lightweight frozen decoder (requiring ~50× fewer parameter updates and fast convergence) offers a compelling practical efficiency trade-off over full fine-tuning for a sub-1% IoU increment.

## 7. Reproducible code and references

- **Foundation model:** NASA & IBM Research Prithvi-100M ([Hugging Face model hub](https://huggingface.co/ibm-nasa-geospatial/Prithvi-100M); Jakubik et al., 2023, *arXiv:2310.18660*).
- **Harmonized Landsat Sentinel-2:** NASA LP DAAC ([lpdaac.usgs.gov/products/hlsl30v002](https://lpdaac.usgs.gov/products/hlsl30v002/)).
- **Study artifacts:** Diagnostic split masks, segmentation comparisons, and quantitative bootstrap scripts are archived in this site repository (`/images/prithvi/`).
