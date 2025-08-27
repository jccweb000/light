/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  // By default, Docusaurus generates a sidebar from the docs folder structure
  tutorialSidebar: [
    {
      type: 'category',
      label: '介绍',
      items: ['intro/getting-started', 'intro/installation', 'intro/changelog'],
    },
    {
      type: 'category',
      label: '指南',
      items: ['guides/contributing', 'guides/dangerously-api-key'],
    },
    // API部分将在未来添加
    /*
    {
      type: 'category',
      label: 'API',
      items: ['api/theme', 'api/hooks'],
    },
    */
  ],

  // Sidebar for the components section
  componentsSidebar: [
    {
      type: 'category',
      label: '通用',
      items: [
        // 'components/Button/index',
        // 'components/theme-provider',
        'components/loading/index',
      ],
    },
    // {
    //   type: 'category',
    //   label: '输入',
    //   items: ['components/sender/index', 'components/suggestion/index', 'components/attachments/index'],
    // },
    // {
    //   type: 'category',
    //   label: '工具',
    //   items: [
    //     'components/use-x-agent/index',
    //     'components/use-x-chat/index',
    //     'components/x-request/index',
    //     'components/x-stream/index',
    //     'components/config-provider/index',
    //   ],
    // },
    // 其他组件类别将在未来添加，现在先注释掉空的类别
    /*
    {
      type: 'category',
      label: 'Layout',
      items: [],
    },
    {
      type: 'category',
      label: 'Inputs',
      items: [],
    },
    {
      type: 'category',
      label: 'Data Display',
      items: [],
    },
    {
      type: 'category',
      label: 'Feedback',
      items: [],
    },
    */
  ],

  bestPracticesSidebar: ['best-practices/independent-app/index'],
};

module.exports = sidebars;
