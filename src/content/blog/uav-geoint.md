---
title: "UAV-GEOINT: from multispectral UAV imagery to geospatial information services"
description: "Three photogrammetric workloads, spatially partitioned vegetation classification, and a containerized geospatial application with an audited reference dataset."
date: 2026-12-02
kind: "Technical note"
datasets: ["Bürgewald multispectral UAV imagery (MicaSense RedEdge-P)"]
repo: "https://github.com/MORAWA-dev/UAV-GEOINT"
tags: ["UAV", "Photogrammetry", "Remote sensing", "GeoAI", "Geospatial engineering"]
---

## 1. Research and engineering objective

UAV-GEOINT is an independent research prototype connecting multispectral UAV photogrammetry, scientific feature extraction, spatial classification and portable geospatial information services. I used existing Bürgewald imagery acquired near Jülich, Germany, on 7 March 2024; I did not conduct the flight campaign.

<figure class="research-figure wide">
  <a href="https://github.com/MORAWA-dev/UAV-GEOINT/blob/main/docs/DEMONSTRATION.md"><img src="https://raw.githubusercontent.com/MORAWA-dev/UAV-GEOINT/42e2534f58f6947acf87b2501725c640df8805df/docs/images/optimized/01_dashboard_rgb.jpg" alt="UAV-GEOINT interactive RGB orthomosaic explorer and raster statistics" loading="lazy" decoding="async"></a>
  <figcaption>Local application demonstration using precomputed multispectral products. Original imagery: Bürgewald dataset providers.</figcaption>
</figure>

## 2. Reconstruction and feature engineering

OpenDroneMap generated multispectral orthomosaics, digital surface models (DSM) and estimated terrain models (DTM) at approximately 5 cm pixel spacing.

| Experiment | Capture groups | Image files | Runtime (min) | Valid footprint (m²) |
| --- | ---: | ---: | ---: | ---: |
| E01 | 24 | 144 | 15.50 | 924.97 |
| E02 | 100 | 600 | 29.26 | 2,777.91 |
| E03 | 250 | 1,500 | 65.57 | 6,188.76 |

The experiments expand coverage within the same acquisition, not across dates or independent sites. Pixel spacing is not independently validated positional accuracy. E01 combines five narrow spectral bands, six spectral indices and five structural predictors on a common support of 362,491 pixels.

## 3. Classification and reference integrity

Four Random Forest configurations compared RGB-derived predictors, full spectral predictors and additional DSM/nDSM features. The spectral model M02 achieved a test macro-F1 of 1.000 on the selected image-derived references, compared with 0.9850 for M01. Additional structural features did not improve reference scores. Nevertheless, M02 and M04 disagreed on 3,074 full-scene pixels (0.848% of common support).

<figure class="research-figure wide">
  <img src="https://raw.githubusercontent.com/MORAWA-dev/UAV-GEOINT/42e2534f58f6947acf87b2501725c640df8805df/docs/images/optimized/03_vegetation_classification.jpg" alt="Random Forest vegetation and exposed soil prediction map" loading="lazy" decoding="async">
  <figcaption>Selected spectral model predictions, not independent field observations.</figcaption>
</figure>

The final reference integrity audit (BY.2G.2) confirmed:

| Audit item | Result |
| --- | ---: |
| Reference pixels | 4,712 |
| Reference polygons | 37 |
| Predictors | 16 |
| Training / validation / test polygons | 16 / 11 / 10 |
| Duplicate raster coordinates | 0 |
| Missing values | 0 |
| Recorded excluded pixels | 0 |
| Pixels per polygon (min–max) | 12–765 |
| Polygons exceeding 100 pixels | 13 |
| Polygon counts match recorded valid pixels | Yes |
| Audit status | PASS |

The earlier 100-pixel cap was not applied to the final inventory. Counts match the recorded valid pixels for every polygon, but the precise historical extraction code has not been recovered. The annotations are visually interpreted and spatially correlated; 1,136 test pixels represent only ten test polygons. Perfect reference scores therefore do not establish perfect field accuracy or cross-site generalization.

## 4. Software architecture and reproducibility

The workflow produced 34 Cloud Optimized GeoTIFF assets organized in three static STAC Items. The delivered software includes a Python SDK and CLI, seven FastAPI REST paths, a Leaflet interface, Docker Compose deployment, five passing automated tests, SHA-256 integrity manifests and three successful GitHub Actions runs. Fresh archive deployment and five NDVI numerical consistency checks were recorded.

The public v0.1.0 release contains source code and documentation, not the complete processed raster dataset. The application serves precomputed products; it does not reconstruct raw images or train models through the web interface. Public cloud performance, survey accuracy, radiometric accuracy and operational agricultural recommendations have not been independently validated.

## 5. Code, documentation and attribution

- [Source repository](https://github.com/MORAWA-dev/UAV-GEOINT)
- [Version v0.1.0](https://github.com/MORAWA-dev/UAV-GEOINT/releases/tag/v0.1.0)
- [Scientific methodology](https://github.com/MORAWA-dev/UAV-GEOINT/blob/main/docs/METHODOLOGY.md)
- [Experimental results](https://github.com/MORAWA-dev/UAV-GEOINT/blob/main/docs/RESULTS.md)
- [Application demonstration gallery](https://github.com/MORAWA-dev/UAV-GEOINT/blob/main/docs/DEMONSTRATION.md)
- [Original Bürgewald dataset](https://github.com/idt-fhac/odm_data_buergewald)

The software is licensed under Apache-2.0. Original documentation and authorized demonstration screenshot contributions are under CC BY 4.0, with upstream rights preserved. The technical report is not peer reviewed.

**AI assistance disclosure:** I used OpenAI ChatGPT to assist with learning, workflow planning, code drafting and debugging, documentation, interpretation checks, report drafting and editorial preparation. I executed the recorded experiments and validation checks in Colab and on my MacBook. AI assistance is not independent scientific validation; responsibility for the reported work and its interpretation remains with me.
