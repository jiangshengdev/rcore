import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import {
  TYPE_TABLE,
  mdast2hastGridTablesHandler,
} from '@adobe/mdast-util-gridtables';
import remarkGridTable from '@adobe/remark-gridtables';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const isVercel = process.env.VERCEL === '1';
let baseUrl = isVercel ? '/' : '/rcore/';

const ICONS_OPTIONS = [
  { name: 'apple-touch-icon-57x57.png', size: 57 },
  { name: 'apple-touch-icon-60x60.png', size: 60 },
  { name: 'apple-touch-icon-72x72.png', size: 72 },
  { name: 'apple-touch-icon-76x76.png', size: 76 },
  { name: 'apple-touch-icon-114x114.png', size: 114 },
  { name: 'apple-touch-icon-120x120.png', size: 120 },
  { name: 'apple-touch-icon-144x144.png', size: 144 },
  { name: 'apple-touch-icon-152x152.png', size: 152 },
  { name: 'apple-touch-icon-167x167.png', size: 167 },
  { name: 'apple-touch-icon-180x180.png', size: 180 },
  { name: 'apple-touch-icon-1024x1024.png', size: 1024 },
];

let appleTouchIcons = ICONS_OPTIONS.map((option) => {
  return {
    tagName: 'link',
    attributes: {
      rel: 'apple-touch-icon',
      sizes: `${option.size}x${option.size}`,
      href: `${baseUrl}icon/${option.name}`,
    },
  };
});

const config: Config = {
  title: 'rCore Study Blog',
  tagline: 'rCore are cool',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    // Keep the Webpack build on Vercel and use Docusaurus Faster on GitHub Pages.
    faster: !isVercel,
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: isVercel ? 'https://rcore.jiangshengdev.com' : 'https://jiangshengdev.github.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl, // Vercel 用根路径，GitHub Pages 用仓库名

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'jiangshengdev', // Usually your GitHub org/user name.
  projectName: 'rcore', // Usually your repo name.
  trailingSlash: true,

  onBrokenLinks: 'throw',

  markdown: {
    // Preserve existing article comments, admonition titles, and heading links.
    mdx1Compat: {
      comments: true,
      admonitions: true,
      headingIds: true,
    },
    hooks: {
      onBrokenMarkdownLinks: 'warn',
      onBrokenMarkdownImages: 'throw',
    },
    remarkRehypeOptions: {
      handlers: {
        [TYPE_TABLE]: mdast2hastGridTablesHandler(),
      },
    },
  },

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          remarkPlugins: [remarkGridTable],
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
          remarkPlugins: [remarkGridTable],
        },
        theme: {
          customCss: [
            './src/css/custom.css',
            './src/css/ansi.css',
            './src/css/light/prism.css',
            './src/css/light/ansi.css',
            './src/css/dark/prism.css',
            './src/css/dark/ansi.css',
          ],
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 4,
    },
    // Replace with your project's social card
    image: 'img/social-card.png',
    navbar: {
      title: 'rCore Study Blog',
      logo: {
        alt: 'rCore Study Blog Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Tutorial',
        },
        { to: '/blog', label: 'Blog', position: 'left' },
        {
          href: 'https://github.com/jiangshengdev/rcore',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Tutorial',
              to: '/docs',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'Blog',
              to: '/blog',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/jiangshengdev/rcore',
            },
            {
              label: 'Docusaurus',
              href: 'https://docusaurus.io',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} rCore Study Blog. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['diff'],
    },
    algolia: {
      // The application ID provided by Algolia
      appId: 'TF6B0NVNIH',

      // Public API key: it is safe to commit it
      apiKey: 'e67c78c8b3b1c583fae95703e95cef26',

      indexName: 'rcore',

      // Optional: see doc section below
      contextualSearch: true,

      // Optional: Specify domains where the navigation should occur through window.location instead on history.push. Useful when our Algolia config crawls multiple documentation sites and we want to navigate with window.location.href to them.
      externalUrlRegex: 'external\\.com|domain\\.com',

      // Optional: Replace parts of the item URLs from Algolia. Useful when using the same search index for multiple deployments using a different baseUrl. You can use regexp or string in the `from` param. For example: localhost:3000 vs myCompany.com/docs
      // replaceSearchResultPathname: {
      //   from: '/docs/', // or as RegExp: /\/docs\//
      //   to: '/',
      // },

      // Optional: Algolia search parameters
      searchParameters: {},

      // Optional: path for search page that enabled by default (`false` to disable it)
      searchPagePath: 'search',

      // Optional: whether the insights feature is enabled or not on Docsearch (`false` by default)
      insights: false,

      //... other Algolia params
    },
  } satisfies Preset.ThemeConfig,
  headTags: [...appleTouchIcons],
};

export default config;
