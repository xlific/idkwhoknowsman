// @ts-check
/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'UCSB Campus Micromobility White Paper',
  tagline: 'Addressing Bicycle Theft and Temporary Transportation Access at UC Santa Barbara',
  favicon: 'img/favicon.ico',

  future: {},

  // Replace YOUR_GITHUB_USERNAME and YOUR_REPO_NAME below with your GitHub details
  url: 'https://YOUR_GITHUB_USERNAME.github.io',
  baseUrl: '/YOUR_REPO_NAME/',
  organizationName: 'YOUR_GITHUB_USERNAME',
  projectName: 'YOUR_REPO_NAME',
  trailingSlash: false,
  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          path: 'docs',
          routeBasePath: 'paper',
          sidebarPath: './sidebars.js',
          editUrl: undefined,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/logo.svg',
      colorMode: {
        defaultMode: 'light',
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: '107T White Paper Series',
        logo: {
          alt: 'IV Solutions mark',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Table of Contents',
          },
          {
            href: 'https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      tableOfContents: {
        minHeadingLevel: 2,
        maxHeadingLevel: 4,
      },
    }),
};

export default config;
