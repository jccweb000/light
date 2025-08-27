// Note: type annotations allow type checking and IDEs autocompletion
const darkCodeTheme = require('prism-react-renderer/themes/dracula');
const lightCodeTheme = require('prism-react-renderer/themes/github');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'UI',
  tagline: '现代React组件库，使用Emotion和TypeScript构建',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://your-docusaurus-site.example.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/light-platform/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'light', // Usually your GitHub org/user name.
  projectName: 'light-platform', // Usually your repo name.

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internalization, you can use this field to set useful
  // metadata like html lang. For example, if your site is Chinese, you may want
  // to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  plugins: [require('./plugins/custom-paths-config')],

  // markdown: {
  //   mermaid: true,
  //   mdx1Compat: {
  //     comments: true,
  //     admonitions: true,
  //     headingIds: true,
  //   },
  //   format: 'detect',
  // },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl: 'https://github.com/your-username/shuyun-ui-components/tree/main/apps/docs',
          remarkPlugins: [
            async () => {
              const remarkGfm = await import('remark-gfm');
              return remarkGfm.default;
            },
          ],
        },
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/social-card.jpg',
      colorMode: {
        defaultMode: 'light',
        disableSwitch: true, // 禁用暗黑模式切换按钮
      },
      sidebar: {
        hideable: true,
      },
      navbar: {
        title: 'Shuyun AI UI',
        logo: {
          alt: 'Shuyun AI Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: '文档',
          },
          {
            type: 'docSidebar',
            sidebarId: 'componentsSidebar',
            position: 'left',
            label: '组件',
          },
          {
            type: 'docSidebar',
            sidebarId: 'bestPracticesSidebar',
            position: 'left',
            label: '最佳实践',
          },
          {
            href: 'https://gitlab.shuyun.com/kylin-product/front-end/ekylin/shuyun-ai-platform-fe',
            label: 'Gitlab',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: '文档',
            items: [
              {
                label: '快速开始',
                to: '/docs/intro/getting-started',
              },
              {
                label: '组件',
                to: '/docs/components/loading',
              },
            ],
          },
          // {
          //   title: '更多',
          //   items: [
          //     {
          //       label: 'Gitlab',
          //       href: 'https://gitlab.shuyun.com/kylin-product/front-end/ekylin/shuyun-ai-platform-fe',
          //     },
          //   ],
          // },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Light Platform.`,
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
      },
    }),
};

module.exports = config;
