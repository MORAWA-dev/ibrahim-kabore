---
title: "Exploring crop discrimination with EnMAP imaging spectroscopy"
description: "From spectral quality screening to parcel-level classification in a single Dutch agricultural scene."
date: 2026-11-27
tags: ["Hyperspectral", "Agriculture", "Spatial validation"]
---

## Study area and preparation

The experiment used an EnMAP scene over Groningen, Netherlands, acquired on 10 August 2022 and corresponding Dutch crop-register parcels. Quality screening retained 180 of the original 224 spectral bands. Band-specific parcel statistics were extracted after inward buffering and validity checks.

<figure class="research-figure wide">
  <a href="/ibrahim-kabore/images/enmap/02_crop_spectra.png"><img src="/ibrahim-kabore/images/enmap/02_crop_spectra.png" alt="EnMAP crop spectral reflectance profiles" loading="lazy"></a>
  <figcaption>Crop spectral profiles from the experiment, showing differences in reflectance across wavelengths.</figcaption>
</figure>

## Spatial evaluation

The resulting parcel cohort represented seven crop groups. Spatial blocks and a development exclusion buffer were used to assess performance on held-out parcels. In the paired full-spectrum comparison, the macro-F1 improvement was approximately 0.027.

<figure class="research-figure">
  <a href="/ibrahim-kabore/images/enmap/03_spatial_split.png"><img src="/ibrahim-kabore/images/enmap/03_spatial_split.png" alt="Parcel-level spatial partitioning of the EnMAP study area" loading="lazy"></a>
  <figcaption>Spatially separated parcel partitions within the study scene.</figcaption>
</figure>

<figure class="research-figure wide">
  <a href="/ibrahim-kabore/images/enmap/04_parcel_maps.png"><img src="/ibrahim-kabore/images/enmap/04_parcel_maps.png" alt="Reference crop categories, predicted categories and classification correctness on held-out parcels" loading="lazy"></a>
  <figcaption>Reference and predicted parcel labels, with a correctness map for the held-out observations.</figcaption>
</figure>

This is a single-scene experiment, not evidence of geographic or temporal transfer to other regions and growing seasons.
