---
title: "Exploring crop discrimination with EnMAP imaging spectroscopy"
description: "From spectral quality screening to parcel-level classification in a single Dutch agricultural scene."
date: 2026-11-27
kind: "Experiment"
datasets: ["EnMAP hyperspectral imagery (180/224 bands)", "Dutch crop-register parcels"]
repo: "https://github.com/MORAWA-dev/enmap-hyperspectral-crops"
tags: ["Hyperspectral", "Agriculture", "Spatial validation"]
---

## 1. Research question

After rigorous band-quality screening and parcel-level spatial buffering, how well do EnMAP spaceborne imaging spectroscopy representations separate agricultural crop groups in a single-scene parcel classification task?

## 2. Study area and datasets

The experiment analyzes an EnMAP hyperspectral acquisition over Groningen, Netherlands (acquired 10 August 2022) paired with Dutch crop-register agricultural parcel boundaries representing seven crop groups.

## 3. Methodology

Spectral quality screening retained 180 of the original 224 EnMAP spectral bands. Parcel-level spectral statistics were extracted after a 22 m inward buffer and validity checks. Of 4,063 eligible parcels, a frozen 3 km spatial-block split with a 300 m centroid exclusion buffer retained 2,961 for development and 1,008 in 17 held-out test blocks, excluding 94 parcels. Logistic regression was selected using development validation. A matched exploratory logistic comparison used all 180 bands versus nine nearest wavelengths to Sentinel-2 bands; these are not actual Sentinel-2 acquisitions or spectral-response convolution.

## 4. Scientific figures and maps

<figure class="research-figure wide">
  <a href="/images/enmap/02_crop_spectra.png"><img src="/images/enmap/02_crop_spectra.png" alt="EnMAP crop spectral reflectance profiles" loading="lazy"></a>
  <figcaption>Screened EnMAP crop spectral reflectance profiles across wavelengths for the Groningen parcel cohort.</figcaption>
</figure>

<figure class="research-figure">
  <a href="/images/enmap/03_spatial_split.png"><img src="/images/enmap/03_spatial_split.png" alt="Parcel-level spatial partitioning of the EnMAP study area" loading="lazy"></a>
  <figcaption>Spatially partitioned parcel blocks and development exclusion buffer within the Groningen study scene.</figcaption>
</figure>

<figure class="research-figure wide">
  <a href="/images/enmap/04_parcel_maps.png"><img src="/images/enmap/04_parcel_maps.png" alt="Reference crop categories, predicted categories and classification correctness on held-out parcels" loading="lazy"></a>
  <figcaption>Reference crop categories, predicted parcel classes, and spatial correctness map across held-out blocks.</figcaption>
</figure>

## 5. Results

The development-selected full-spectrum logistic model achieved test macro-F1 of 0.9578, balanced accuracy of 96.39%, and overall accuracy of 96.73% (975 of 1,008 parcels). In the exploratory matched logistic comparison, the nine-band comparator achieved macro-F1 of 0.8879. The 180-band model therefore gained 6.99 percentage points; paired spatial-block bootstrap resampling (17 blocks, 1,000 replicates) gave a descriptive 95% interval of 4.61 to 9.87 percentage points.

## 6. Limitations

This is a single-date, single-scene experiment (10 August 2022 over Groningen) on 17 held-out spatial blocks. The comparison is exploratory and describes eligible fields within this scene; it does not establish transfer to other regions or seasons. Nine nearest EnMAP wavelengths do not reproduce the actual spectral response or acquisition conditions of Sentinel-2.

## 7. Reproducible code and references

- **Code and results:** [EnMAP hyperspectral crops repository](https://github.com/MORAWA-dev/enmap-hyperspectral-crops). The notebooks and aggregate results are available; obtain the original data under the applicable source terms.
