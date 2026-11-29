export interface ProjectStudy {
  name: string;
  area: string;
  status: string;
  datasets: string[];
  description: string;
  result: string;
  note: string;
  image?: string;
  imageAlt?: string;
  noteSlug?: string;
  href?: string;
  actionLabel?: string;
  repo?: string;
}

export interface PublicationEntry {
  id: string;
  kind: 'Manuscript in preparation' | 'Technical report' | 'Reproducible pilot';
  title: string;
  authors: string;
  venue: string;
  year: number;
  datasets: string;
  summary: string;
  noteSlug?: string;
  repo?: string;
  bibtex: string;
}

export const projects: ProjectStudy[] = [
  {
    name: 'CYGNSS forest drought indicators',
    area: 'GNSS-R · tropical forests',
    status: 'Completed pilot',
    datasets: [
      'CYGNSS L1 v3.2 (2,304 granules)',
      'WorldCover 2021',
      'MODIS NDVI/EVI/LAI',
      'CHIRPS & ERA5-Land',
    ],
    description:
      'Processed 2,304 NASA CYGNSS L1 granules and combined geometry-adjusted reflectivity with optical and climate anomalies across the southern Amazon (2019–2024).',
    result:
      'Ridge joint RMSE 0.026479; RF 0.000272 lower RMSE with GNSS-R (all R² < 0).',
    note: 'Pilot with temporal test and 3-block spatial test (too few blocks for a reliable block CI); no canopy water validation.',
    image: '/images/cygnss/southern_amazon_cygnss.png',
    imageAlt: 'QGIS maps of CYGNSS reflectivity, anomalies and observation counts during 2023',
    noteSlug: 'cygnss-forest-drought',
    repo: 'https://github.com/MORAWA-dev/cygnss-forest-drought-monitoring',
  },
  {
    name: 'Upper Indus water storage',
    area: 'Satellite gravimetry · hydrology',
    status: 'Technical report',
    datasets: ['GRACE/GRACE-FO RL06.3Mv04', 'ERA5-Land', 'MODIS MOD10A1', 'HydroBASINS v1'],
    description:
      'Integrated satellite gravimetry, climate reanalysis, and snow cover across nested Indus catchments (2003–2023).',
    result:
      'Upper Indus TWS −7.62 mm/yr (95% HAC CI: −9.72 to −5.51); snow r = 0.271 (BH p = 0.0152).',
    note: '210 observed GRACE months; 12-month Bartlett HAC covariance; coarse ~3° mascon resolution.',
    image:
      'https://raw.githubusercontent.com/MORAWA-dev/grace-indus-water-storage/main/qgis/upper_indus_elevation_map.png',
    imageAlt: 'SRTM elevation and nested HydroBASINS boundaries in the Indus Basin',
    noteSlug: 'grace-upper-indus-water-storage',
    repo: 'https://github.com/MORAWA-dev/grace-indus-water-storage',
  },
  {
    name: 'TerraMind crop mapping',
    area: 'Foundation models · agriculture',
    status: 'Completed pilot',
    datasets: ['PASTIS-R (400 patches)', 'Sentinel-2', 'Sentinel-1 SAR'],
    description:
      'Six optical, radar, and fusion configurations evaluated on geographically separated PASTIS-R patches.',
    result:
      '18.59% macro-F1; +5.66 pp (unrounded) vs. U-Net (conditional block CI: 2.87–10.41 pp; 711/1,000 reps).',
    note: '289 resamples missing a rare class were excluded; single southern holdout; modest absolute F1.',
    image: '/images/terramind/06_segmentation_comparison.png',
    imageAlt: 'Satellite RGB, reference crop labels and model predictions on held-out PASTIS-R patches',
    noteSlug: 'terramind-geographic-generalization',
  },
  {
    name: 'LUCAS soil organic carbon',
    area: 'Digital soil mapping · regression',
    status: 'Completed pilot',
    datasets: ['LUCAS Topsoil (Spain, 533 samples)', 'Satellite embeddings', 'Optical & terrain covariates'],
    description:
      'Compared satellite embeddings and conventional spectral predictors with spatially buffered validation in Spain.',
    result:
      '8.07 g/kg RMSE (R² = 0.071); 0.423 g/kg lower RMSE than bare-soil, with paired block CI spanning zero (no demonstrable gain).',
    note: 'Nominal 90% interval covered 86.1% overall and 47.1% above the development upper quartile; high-SOC underestimated.',
    image: '/images/lucas/04_aggregate_observed_predicted.png',
    imageAlt: 'Aggregate observed versus predicted soil organic carbon by concentration bin',
    noteSlug: 'lucas-soc',
  },
  {
    name: 'Prithvi burn scar segmentation',
    area: 'Wildfire · semantic segmentation',
    status: 'Completed pilot',
    datasets: ['HLS burn-scar chips (804 total, 100 km block split)'],
    description:
      'Compared U-Net with frozen and partially fine-tuned Prithvi on geographically held-out HLS chips.',
    result:
      '0.8221 burn IoU (0.9024 F1); +0.77 pp IoU vs. frozen Prithvi (block CI: 0.24–1.44 pp).',
    note: '163 test chips; model comparison on a frozen geographic split.',
    image: '/images/prithvi/04_segmentation_comparison.png',
    imageAlt: 'HLS RGB scenes, reference burn masks and segmentation predictions',
    noteSlug: 'prithvi-burn-scars',
  },
  {
    name: 'EnMAP hyperspectral crops',
    area: 'Hyperspectral · crop classification',
    status: 'Completed pilot',
    datasets: ['EnMAP L2A (180/224 bands, Groningen)', 'Dutch crop-register parcels'],
    description:
      'Evaluated spectral representations for parcel-level crop mapping on spatially held-out blocks.',
    result: '+0.0267 macro-F1 in the paired comparison.',
    note: '28 test blocks; single-scene experiment without cross-season transfer; no block CI computed.',
    image: '/images/enmap/04_parcel_maps.png',
    imageAlt: 'Reference crop labels, predicted parcel maps and correctness over Groningen',
    noteSlug: 'enmap-crop-spectra',
  },
  {
    name: 'MSc soil spectroscopy',
    area: 'Vis–NIR · soil organic matter',
    status: "Master's research",
    datasets: ['Moroccan & Mediterranean Vis–NIR soil spectral libraries'],
    description:
      'Investigated spectral harmonization between Moroccan and Mediterranean soil libraries and assessed predictive uncertainty.',
    result: 'Ben-Dor correction did not improve prediction.',
    note: 'Thesis research; manuscript in preparation (no publication claim is made).',
    href: '/research/#msc-thesis',
    actionLabel: 'Read thesis summary',
  },
];

export const publications: PublicationEntry[] = [
  {
    id: 'msc-thesis',
    kind: 'Manuscript in preparation',
    title:
      'Harmonization of Moroccan and Mediterranean Vis–NIR soil spectral libraries for soil organic matter prediction',
    authors: 'Ibrahim Kabore',
    venue:
      'MSc Thesis, Université Sultan Moulay Slimane, Faculty of Sciences and Techniques, Beni Mellal, Morocco (Manuscript in preparation)',
    year: 2025,
    datasets: 'Moroccan and Mediterranean Vis–NIR soil spectral libraries',
    summary:
      'Evaluated cross-library spectral harmonization (including Ben-Dor internal soil standard correction), regression models, and prediction uncertainty for soil organic matter estimation. Observed that Ben-Dor correction did not improve cross-library predictive accuracy.',
    bibtex: `@mastersthesis{kabore2025visnir,
  author  = {Kabore, Ibrahim},
  title   = {Harmonization of Moroccan and Mediterranean Vis--NIR soil spectral libraries for soil organic matter prediction},
  school  = {Universit{\\'e} Sultan Moulay Slimane, Faculty of Sciences and Techniques},
  address = {Beni Mellal, Morocco},
  year    = {2025},
  note    = {Manuscript in preparation}
}`,
  },
  {
    id: 'cygnss-drought-2026',
    kind: 'Reproducible pilot',
    title:
      'What does CYGNSS reflectivity tell us about forest drought? A six-year Southern Amazon pilot',
    authors: 'Ibrahim Kabore',
    venue: 'Open research repository and sensitivity study',
    year: 2026,
    datasets: 'NASA CYGNSS L1 v3.2 (2,304 granules), WorldCover 2021, MODIS NDVI/EVI/LAI, CHIRPS, ERA5-Land',
    summary:
      'Quality-screened 308,920 GNSS-R observations across 89 forested grid cells in the southern Amazon (2019–2024), testing geometry-adjusted reflectivity for next-month EVI anomaly forecasting under matched temporal and spatial-temporal holdouts.',
    noteSlug: 'cygnss-forest-drought',
    repo: 'https://github.com/MORAWA-dev/cygnss-forest-drought-monitoring',
    bibtex: `@misc{kabore2026cygnss,
  author       = {Kabore, Ibrahim},
  title        = {What does CYGNSS reflectivity tell us about forest drought?},
  year         = {2026},
  howpublished = {\\url{https://github.com/MORAWA-dev/cygnss-forest-drought-monitoring}},
  note         = {Six-year Southern Amazon GNSS-R sensitivity study}
}`,
  },
  {
    id: 'grace-indus-2026',
    kind: 'Technical report',
    title:
      'Water storage decline in the Upper Indus Basin: GRACE/GRACE-FO gravimetry and hydroclimatic anomalies (2003–2023)',
    authors: 'Ibrahim Kabore',
    venue: 'Open research repository and technical note',
    year: 2026,
    datasets: 'NASA JPL GRACE/GRACE-FO CRI RL06.3Mv04, ERA5-Land, MODIS MOD10A1 v6.1, HydroBASINS level 7',
    summary:
      'Calendar-month fixed-effects regression with Bartlett HAC confidence intervals across nested HydroBASINS domains. Reports significant TWS decline (−0.762 cm/yr in Upper Indus; −0.939 cm/yr full basin) and exploratory snow-anomaly associations.',
    noteSlug: 'grace-upper-indus-water-storage',
    repo: 'https://github.com/MORAWA-dev/grace-indus-water-storage',
    bibtex: `@misc{kabore2026graceindus,
  author       = {Kabore, Ibrahim},
  title        = {Water storage decline in the Upper Indus Basin (2003--2023)},
  year         = {2026},
  howpublished = {\\url{https://github.com/MORAWA-dev/grace-indus-water-storage}},
  note         = {Technical note and reproducible notebooks}
}`,
  },
  {
    id: 'terramind-shift-2026',
    kind: 'Reproducible pilot',
    title:
      'Can TerraMind generalize across geographic regions? A matched optical-radar benchmark on PASTIS-R',
    authors: 'Ibrahim Kabore',
    venue: 'Technical research note (spatial holdout pilot)',
    year: 2026,
    datasets: 'PASTIS-R (400 patches; Sentinel-1 & Sentinel-2 seasonal composites)',
    summary:
      'Matched Sentinel-1, Sentinel-2, and fusion benchmark comparing compact U-Nets and frozen TerraMind encoders across a 12 km geographically separated holdout in France.',
    noteSlug: 'terramind-geographic-generalization',
    bibtex: `@misc{kabore2026terramind,
  author = {Kabore, Ibrahim},
  title  = {Can TerraMind generalize across geographic regions?},
  year   = {2026},
  note   = {Technical research note}
}`,
  },
  {
    id: 'prithvi-burn-2026',
    kind: 'Reproducible pilot',
    title:
      'How much does fine-tuning Prithvi improve burned-area mapping on HLS imagery?',
    authors: 'Ibrahim Kabore',
    venue: 'Technical research note (100 km block holdout)',
    year: 2026,
    datasets: 'Harmonized Landsat Sentinel-2 (HLS) burn-scar chips (485 train / 118 val / 163 test)',
    summary:
      'Evaluated U-Net, frozen Prithvi features, and partial fine-tuning on geographically held-out HLS chips, measuring +0.77 pp IoU gain over frozen features alongside shared missed-burn failure cases.',
    noteSlug: 'prithvi-burn-scars',
    bibtex: `@misc{kabore2026prithvi,
  author = {Kabore, Ibrahim},
  title  = {How much does fine-tuning Prithvi improve burned-area mapping?},
  year   = {2026},
  note   = {Technical research note}
}`,
  },
  {
    id: 'lucas-soc-2026',
    kind: 'Reproducible pilot',
    title:
      'Predicting soil organic carbon from satellite embeddings: uncertainty on Spanish LUCAS croplands',
    authors: 'Ibrahim Kabore',
    venue: 'Technical research note (spatially buffered pilot)',
    year: 2026,
    datasets: 'LUCAS Topsoil Spain (533 eligible cropland samples), optical, environmental & satellite embeddings',
    summary:
      'Spatial cross-validation comparing CatBoost with satellite embeddings against bare-soil predictors (8.07 g/kg RMSE; R² = 0.071), documenting underestimation and interval under-coverage at high SOC concentrations.',
    noteSlug: 'lucas-soc',
    bibtex: `@misc{kabore2026lucassoc,
  author = {Kabore, Ibrahim},
  title  = {Predicting soil organic carbon from satellite embeddings},
  year   = {2026},
  note   = {Technical research note}
}`,
  },
  {
    id: 'enmap-crops-2026',
    kind: 'Reproducible pilot',
    title:
      'Exploring crop discrimination with EnMAP imaging spectroscopy over Groningen',
    authors: 'Ibrahim Kabore',
    venue: 'Technical research note (single-scene parcel holdout)',
    year: 2026,
    datasets: 'EnMAP hyperspectral imagery (180/224 screened bands) and Dutch crop-register parcels',
    summary:
      'Parcel-level spectral classification across seven crop groups using spatially buffered test blocks (+0.0267 macro-F1 paired comparison).',
    noteSlug: 'enmap-crop-spectra',
    bibtex: `@misc{kabore2026enmap,
  author = {Kabore, Ibrahim},
  title  = {Exploring crop discrimination with EnMAP imaging spectroscopy},
  year   = {2026},
  note   = {Technical research note}
}`,
  },
];

export const noteThumbnails: Record<string, { src: string; alt: string }> = {
  'cygnss-forest-drought': {
    src: '/images/cygnss/southern_amazon_cygnss.png',
    alt: 'QGIS maps of CYGNSS reflectivity, anomalies and observation counts during 2023',
  },
  'terramind-geographic-generalization': {
    src: '/images/terramind/06_segmentation_comparison.png',
    alt: 'TerraMind and U-Net crop segmentation comparison on PASTIS-R',
  },
  'grace-upper-indus-water-storage': {
    src: 'https://raw.githubusercontent.com/MORAWA-dev/grace-indus-water-storage/main/qgis/upper_indus_elevation_map.png',
    alt: 'Upper Indus elevation and nested HydroBASINS watershed boundaries',
  },
  'prithvi-burn-scars': {
    src: '/images/prithvi/04_segmentation_comparison.png',
    alt: 'Burned-area predictions comparing U-Net, frozen Prithvi and partial fine-tuning',
  },
  'enmap-crop-spectra': {
    src: '/images/enmap/02_crop_spectra.png',
    alt: 'EnMAP hyperspectral crop reflectance profiles',
  },
  'lucas-soc': {
    src: '/images/lucas/04_aggregate_observed_predicted.png',
    alt: 'Observed versus predicted soil organic carbon across concentration bins',
  },
  'spatial-validation': {
    src: '/images/terramind/02_frozen_regions.png',
    alt: 'Geographically separated training, validation and test regions',
  },
};

export const researchDirections = [
  {
    title: 'Digital soil mapping',
    summary:
      'Vis–NIR spectroscopy, satellite embeddings, topsoil organic carbon prediction, and calibrated uncertainty intervals.',
  },
  {
    title: 'Multimodal Earth observation',
    summary:
      'Optical–radar fusion, hyperspectral representations, and foundation model evaluation under realistic geographic shift.',
  },
  {
    title: 'Trustworthy GeoAI',
    summary:
      'Spatially buffered holdouts, class-balanced evaluation metrics, paired block-bootstrap intervals, and transparent reporting of null results.',
  },
];
