---
title: "Exploring crop discrimination with EnMAP imaging spectroscopy"
description: "From spectral quality screening to parcel-level classification in a single Dutch agricultural scene."
date: 2026-11-27
kind: "Experiment"
datasets: ["EnMAP hyperspectral imagery (180/224 bands)", "Dutch crop-register parcels"]
tags: ["Hyperspectral", "Agriculture", "Spatial validation"]
---

## 1. Research question

After rigorous band-quality screening and parcel-level spatial buffering, how well do EnMAP spaceborne imaging spectroscopy representations separate agricultural crop groups in a single-scene parcel classification task?

## 2. Study area and datasets

The experiment analyzes an EnMAP hyperspectral acquisition over Groningen, Netherlands (acquired 10 August 2022) paired with Dutch crop-register agricultural parcel boundaries representing seven crop groups.

## 3. Methodology

Spectral quality screening retained 180 of the original 224 EnMAP spectral bands, removing low-transmission atmospheric water-absorption windows and noisy detector bands. Parcel-level spectral statistics were extracted following inward parcel buffering and validity checks to mitigate edge mixing with field boundaries. Models were evaluated across spatially separated parcel blocks (28 held-out test blocks) with a development exclusion buffer to prevent neighboring parcel leakage.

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

In the paired full-spectrum comparison evaluated over 28 spatially held-out test blocks, the selected spectral representation improved parcel-level macro-F1 by `+0.0267` (approximately 0.027). A paired spatial-block bootstrap confidence interval was not computed for this experiment.

## 6. Limitations

This is a single-date, single-scene experiment (10 August 2022 over Groningen) on 28 held-out spatial blocks without a paired bootstrap confidence interval. The measured `+0.0267` macro-F1 difference pertains solely to that paired experimental comparison and does not constitute evidence of geographic transfer to other regions or temporal transfer across growing seasons.

## 7. Reproducible code and references

- **Study artifacts:** Spectral screening, spatial partitioning, and parcel prediction maps are included above; standalone code is not yet linked publicly.
