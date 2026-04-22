import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'FlowStack Docs',
  tagline: 'The all-in-one automation platform for modern teams',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://docs.onflowstack.com',
  baseUrl: '/',

  organizationName: 'bytepassperks',
  projectName: 'flowstack',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: '/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/flowstack-social-card.png',
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'FlowStack',
      logo: {
        alt: 'FlowStack Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'Documentation',
        },
        {
          to: '/api/overview',
          label: 'API Reference',
          position: 'left',
        },
        {
          to: '/sdk/overview',
          label: 'SDK',
          position: 'left',
        },
        {
          href: 'https://onflowstack.com',
          label: 'Website',
          position: 'right',
        },
        {
          href: 'https://app.onflowstack.com',
          label: 'Dashboard',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentation',
          items: [
            { label: 'Getting Started', to: '/' },
            { label: 'Workflow Builder', to: '/workflow-builder/overview' },
            { label: 'AI Studio', to: '/ai-studio/overview' },
            { label: 'API Reference', to: '/api/overview' },
          ],
        },
        {
          title: 'Product',
          items: [
            { label: 'Features', href: 'https://onflowstack.com/features' },
            { label: 'Pricing', href: 'https://onflowstack.com/pricing' },
            { label: 'Changelog', href: 'https://onflowstack.com/changelog' },
            { label: 'Blog', href: 'https://onflowstack.com/blog' },
          ],
        },
        {
          title: 'Company',
          items: [
            { label: 'About', href: 'https://onflowstack.com/about' },
            { label: 'Careers', href: 'https://onflowstack.com/careers' },
            { label: 'Partners', href: 'https://onflowstack.com/partners' },
            { label: 'Contact', href: 'mailto:support@onflowstack.com' },
          ],
        },
        {
          title: 'Legal',
          items: [
            { label: 'Terms of Service', href: 'https://onflowstack.com/terms' },
            { label: 'Privacy Policy', href: 'https://onflowstack.com/privacy' },
            { label: 'Cookie Policy', href: 'https://onflowstack.com/cookie-policy' },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} FlowStack, Inc. All rights reserved.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'typescript', 'python'],
    },
    algolia: undefined,
  } satisfies Preset.ThemeConfig,
};

export default config;
