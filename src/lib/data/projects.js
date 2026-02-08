import signalsImg from '../../assets/images/signals.png';
import datagridImg from '../../assets/images/datagrid.png';
import hapiCoverageImg from '../../assets/images/hapi-coverage.png';
import ukraineImg from '../../assets/images/ukraine.png';
import hapiBuilderImg from '../../assets/images/hapi-builder.png';
import covidImg from '../../assets/images/covid.png';
import ukrainePsImg from '../../assets/images/ukraine-ps-tracker.png';
import yemenImg from '../../assets/images/yemen.png';
import sahelImg from '../../assets/images/sahel.png';
import iatiDatastoryImg from '../../assets/images/iati-datastory.png';

export const projects = [
  {
    title: 'COVID-19 Data Explorer',
    description: "COVID-19 data explorer pulling data from over 20 sources to help understand the progress of COVID-19 and its impact on vulnerable people in countries with humanitarian operations.",
    tags: ['D3', 'JavaScript', 'Mapbox'],
    url: 'https://data.humdata.org/visualization/covid19-humanitarian-operations/',
    image: covidImg,
  },
  {
    title: 'Ukraine Private Sector Donations Tracker',
    description: 'Interactive dashboard from the OCHA/UNDP Connecting Business initiative showing pledged and paid donations from the private sector in response to the humanitarian crisis in Ukraine.',
    tags: ['Chart.js', 'D3', 'Vue.js'],
    url: 'https://ocha-dap.github.io/viz-ukraine-ps-tracker',
    image: ukrainePsImg,
  },
  {
    title: 'HDX Data Grid',
    description: 'Data availability visualization showing the status and timeliness of key humanitarian datasets across crisis countries, with subcategory breakdowns and coverage indicators.',
    tags: ['C3.js', 'D3', 'JavaScript'],
    url: 'https://data.humdata.org/dashboards/overview-of-data-grids',
    image: datagridImg,
  },
  {
    title: 'HDX Signals Dashboard',
    description: 'Interactive map exploring recent and historical alerts from the Humanitarian Data Exchange (HDX) Signals, an automated monitoring system that tracks key humanitarian datasets and generates alerts when significant changes are detected, enabling faster crisis response.',
    tags: ['D3', 'Mapbox', 'Svelte'],
    url: 'https://data.humdata.org/visualization/signals/',
    image: signalsImg,
  },
  // {
  //   title: 'HAPI Coverage Table',
  //   description: "Comprehensive availability matrix tracking data coverage across the Humanitarian API's data categories for each country, highlighting gaps and completeness.",
  //   tags: ['Svelte', 'D3', 'Mapbox'],
  //   url: 'https://ocha-dap.github.io/viz-hapi-availability/',
  //   image: hapiCoverageImg,
  // },
  {
    title: 'Ukraine Data Explorer',
    description: 'Interactive dashboard tracking the Ukraine crisis response, mapping displacement patterns, humanitarian needs, and funding gaps across affected regions.',
    tags: ['D3', 'JavaScript', 'Mapbox'],
    url: 'https://data.humdata.org/visualization/ukraine-humanitarian-operations/',
    image: ukraineImg,
  },
  {
    title: 'HAPI Visualization Builder',
    description: 'Prototype exploring tools for building custom data visualizations from the HDX Humanitarian API (HAPI).',
    tags: ['D3', 'Mapbox', 'Svelte'],
    url: 'https://baripembo.github.io/hdx-hapi-builder',
    image: hapiBuilderImg,
  },
  {
    title: 'Displaced in Yemen: A Journey of 462 km',
    description: "Data story following a family's displacement journey through Yemen, using interactive maps and narrative storytelling to humanize the crisis.",
    tags: ['D3', 'JavaScript', 'Mapbox'],
    url: 'https://baripembo.github.io/viz-yemen/',
    image: yemenImg,
  },
  {
    title: 'COVID-19 Funding Data Story',
    description: 'Data story analyzing COVID-19 aid commitments reported through the International Aid Transparency Initiative (IATI).',
    tags: ['D3', 'JavaScript'],
    url: 'https://ocha-dap.github.io/viz-iati-c19-datastory/',
    image: iatiDatastoryImg,
  },
  {
    title: 'Climate Crisis in the Sahel',
    description: 'Data story exploring the intersection of climate change and humanitarian need in the Sahel, visualizing drought, floods, and food security using Integrated Food Security Phase Classification (IPC) data.',
    tags: ['Chart.js', 'D3', 'JavaScript'],
    url: 'https://data.humdata.org/visualization/climate-crisis-sahel/',
    image: sahelImg,
  },
];
