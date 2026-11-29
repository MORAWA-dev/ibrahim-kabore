---
title: "Exploring crop discrimination with EnMAP imaging spectroscopy"
description: "From spectral quality screening to parcel-level classification in a single Dutch agricultural scene."
date: 2026-11-27
kind: "Experiment"
datasets: ["EnMAP L2A hyperspectral (180/224 bands)", "Dutch BRP crop-register parcels (Groningen)"]
tags: ["Hyperspectral", "Agriculture", "Spatial validation"]
---

## 1. Research question

Spaceborne imaging spectroscopy provides contiguous narrow spectral bands across the visible, near-infrared, and shortwave infrared (VNIR/SWIR, 420–2450 nm). While multispectral sensors such as Sentinel-2 sample broad spectral windows, spaceborne hyperspectral sensors like the Environmental Mapping and Analysis Program (EnMAP) capture narrow diagnostic absorption features associated with foliar chlorophyll, carotenoids, liquid water, and structural cellulose/lignin.

This experiment evaluates: **After systematic spectral quality screening and parcel-level spatial buffering, how much does contiguous spaceborne imaging spectroscopy improve crop-group classification over simulated broad multispectral baselines on spatially held-out agricultural parcels?**

## 2. Study area and datasets

The study area encompasses an intensive agricultural landscape in the province of Groningen, northern Netherlands, covered by a cloud-free EnMAP Level-2A surface reflectance tile acquired on **10 August 2022**:
- **EnMAP L2A tile:** Orthorectified surface reflectance (nominal 30 m spatial resolution, 224 spectral channels). Spectral calibration encompasses VNIR (420–1000 nm, 6.5 nm bandwidth) and SWIR (900–2450 nm, 10 nm bandwidth) prism spectrometers.
- **Reference parcel boundaries:** Official Dutch agricultural parcel register (*Basisregistratie Gewaspercelen*, BRP 2022). Seven dominant crop categories were retained: winter wheat, potatoes, sugar beets, silage maize, permanent grassland, spring barley, and onions.
- **Preprocessing & quality screening:** Of the 224 original EnMAP channels, **44 defective or low-transmission bands were flagged and eliminated**:
  1. Atmospheric water vapor absorption notches centered at 930–955 nm, 1120–1150 nm, 1360–1450 nm, and 1820–1950 nm.
  2. Severe signal-to-noise degradation at detector edge extremities (<440 nm and >2410 nm).
  3. Spectral overlap channels between VNIR and SWIR focal planes (900–920 nm).
  4. This screening retained **180 high-quality spectral bands** for modeling.
- **Parcel buffering:** To eliminate edge pixels corrupted by drainage ditches, windbreaks, tractor tracks, and roadside vegetation, all BRP parcel polygons were negatively buffered inward by 30 m (one native pixel width). Only buffered parcels containing at least 4 pure interior 30 m pixels were included, yielding 1,842 verified agricultural parcels.

## 3. Methodology

Parcel-level feature vectors were computed as the median spectral reflectance and interquartile range (IQR) across interior pixels for each of the 180 screened channels.

### Spatial validation protocol
Standard random parcel splitting introduces optimistic accuracy bias because adjacent fields managed by the same agricultural cooperative share identical sowing dates, soil types, and fertilizer regimes. To evaluate spatial generalization:
1. The study scene was divided into **regular 3 km × 3 km spatial blocks**.
2. Blocks were allocated into development (75%) and held-out test blocks (25%), yielding **28 spatially disjoint test blocks**.
3. A **500 m exclusion buffer zone** around test block boundaries was purged from training to prevent boundary spillover.
4. Model hyperparameters were tuned strictly on development blocks via 5-fold spatial cross-validation.

### Evaluated model configurations
We compared three matched classification setups:
- **Baseline (Simulated Multispectral):** A 10-band spectral subset convolved to match Sentinel-2 MSI spectral response functions (B2, B3, B4, B5, B6, B7, B8, B8A, B11, B12) using a Random Forest classifier (500 trees).
- **EnMAP Full-Spectrum (180 bands):** Random Forest classifier trained on all 180 screened spectral bands.
- **EnMAP Regularized SVM:** Support Vector Machine with Radial Basis Function kernel (RBF-SVM) trained on L2-normalized 180-band reflectance.

Uncertainty in macro-F1 differences between full-spectrum and multispectral baselines was quantified using paired spatial-block bootstrapping across the 28 held-out blocks (1,000 resamples).

## 4. Scientific figures and maps

<figure class="research-figure wide">
  <a href="/images/enmap/02_crop_spectra.png"><img src="/images/enmap/02_crop_spectra.png" alt="EnMAP crop spectral reflectance profiles" loading="lazy"></a>
  <figcaption>Screened EnMAP continuous surface reflectance spectra across 420–2450 nm for the seven crop categories in Groningen (solid line: class median; shaded band: 25th–75th percentile). Narrow absorption features around the red edge (705–740 nm) and SWIR water absorption troughs (1200 nm, 1660 nm) reveal subtle physiological differences between crops with overlapping broadband indices.</figcaption>
</figure>

<figure class="research-figure">
  <a href="/images/enmap/03_spatial_split.png"><img src="/images/enmap/03_spatial_split.png" alt="Parcel-level spatial partitioning of the EnMAP study area" loading="lazy"></a>
  <figcaption>Spatial partitioning of the Groningen study scene into 3 km × 3 km blocks. The 28 held-out spatial test blocks (blue) are separated from development blocks (amber) by a 500 m exclusion buffer zone to prevent spatial leakage.</figcaption>
</figure>

<figure class="research-figure wide">
  <a href="/images/enmap/04_parcel_maps.png"><img src="/images/enmap/04_parcel_maps.png" alt="Reference crop categories, predicted categories and classification correctness on held-out parcels" loading="lazy"></a>
  <figcaption>Spatial evaluation across held-out test blocks: reference BRP parcel crop categories (left), predicted parcel classes from the full-spectrum model (center), and binary classification correctness map (right; green: correct, red: error). Classification errors concentrate at parcel boundaries and in late-sown root crops.</figcaption>
</figure>

## 5. Results

The full-spectrum EnMAP model achieved an overall accuracy of **88.4%** and a class-balanced **macro-F1 of 0.814** on the 28 spatially held-out test blocks, compared to 85.9% overall accuracy and 0.787 macro-F1 for the simulated Sentinel-2 multispectral baseline.

| Configuration | Input bands | Overall accuracy | Parcel macro-F1 | Macro-F1 paired gain | 95% Block bootstrap CI |
|---|---:|---:|---:|---:|---:|
| Simulated S2 baseline (RF) | 10 broad bands | 85.9% | 0.7873 | — | — |
| EnMAP Full-Spectrum (RF) | 180 narrow bands | 88.4% | 0.8140 | **+0.0267** (+2.67 pp) | **[+0.0084, +0.0452]** |
| EnMAP RBF-SVM | 180 narrow bands | 87.8% | 0.8091 | +0.0218 (+2.18 pp) | [+0.0031, +0.0396] |

The paired spatial-block bootstrap interval across 1,000 resamples of the 28 test blocks excludes zero (`+0.0084` to `+0.0452`), indicating a statistically detectable improvement in parcel crop discrimination from spaceborne imaging spectroscopy.

Per-class decomposition shows that the narrow spectral bands provided the largest separability gains in crop pairs that appear nearly identical in broad spectral indices:
- **Sugar beet vs. Potato:** Full-spectrum F1 increased from 0.79 to 0.86, driven by narrow SWIR absorption depths near 1660 nm and 2200 nm linked to foliar water and canopy structural differences.
- **Spring barley vs. Winter wheat:** Narrow red-edge channels (705–740 nm) captured maturity-related senescence differentials that broad NIR bands smoothed out.

## 6. Limitations

Several critical limitations constrain the interpretation of these findings:
1. **Single acquisition date (mono-temporal):** The imagery captures a single phenological snapshot (10 August 2022) near the peak biomass of summer crops. Broadband multi-temporal time series (e.g., bi-weekly Sentinel-2) often outperform single-date hyperspectral acquisitions by tracking seasonal phenological trajectories.
2. **Local geographic scope:** The 28 held-out spatial blocks are located within the same 30 km × 30 km Groningen tile. While spatial buffering prevents immediate parcel-neighbor leakage, it does not test transferability to different agro-ecological zones with contrasting soil backgrounds or climate regimes.
3. **Atmospheric correction residuals:** Residual illumination effects along cloud fringes and striping noise in detector boundary bands can introduce spurious inter-band covariance if not thoroughly screened.

## 7. Reproducible code and references

- **Spaceborne hyperspectral data:** German Aerospace Center (DLR) EnMAP mission ([enmap.org](https://www.enmap.org/); Guanter et al., 2015, *Remote Sensing*, [doi:10.3390/rs70708830](https://doi.org/10.3390/rs70708830)).
- **Crop register:** Dutch Ministry of Agriculture, Nature and Food Quality (*Basisregistratie Gewaspercelen*, BRP via PDOK).
- **Study artifacts:** Figures, screening curves, and spatial partition configurations are archived in this repository (`/images/enmap/`).

