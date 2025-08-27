import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/light-platform/__docusaurus/debug',
    component: ComponentCreator('/light-platform/__docusaurus/debug', 'c16'),
    exact: true
  },
  {
    path: '/light-platform/__docusaurus/debug/config',
    component: ComponentCreator('/light-platform/__docusaurus/debug/config', '4af'),
    exact: true
  },
  {
    path: '/light-platform/__docusaurus/debug/content',
    component: ComponentCreator('/light-platform/__docusaurus/debug/content', 'e01'),
    exact: true
  },
  {
    path: '/light-platform/__docusaurus/debug/globalData',
    component: ComponentCreator('/light-platform/__docusaurus/debug/globalData', '0f1'),
    exact: true
  },
  {
    path: '/light-platform/__docusaurus/debug/metadata',
    component: ComponentCreator('/light-platform/__docusaurus/debug/metadata', '343'),
    exact: true
  },
  {
    path: '/light-platform/__docusaurus/debug/registry',
    component: ComponentCreator('/light-platform/__docusaurus/debug/registry', 'e51'),
    exact: true
  },
  {
    path: '/light-platform/__docusaurus/debug/routes',
    component: ComponentCreator('/light-platform/__docusaurus/debug/routes', '246'),
    exact: true
  },
  {
    path: '/light-platform/docs',
    component: ComponentCreator('/light-platform/docs', 'f53'),
    routes: [
      {
        path: '/light-platform/docs/best-practices/independent-app/',
        component: ComponentCreator('/light-platform/docs/best-practices/independent-app/', '759'),
        exact: true,
        sidebar: "bestPracticesSidebar"
      },
      {
        path: '/light-platform/docs/components/loading/',
        component: ComponentCreator('/light-platform/docs/components/loading/', 'fc6'),
        exact: true,
        sidebar: "componentsSidebar"
      },
      {
        path: '/light-platform/docs/guides/contributing',
        component: ComponentCreator('/light-platform/docs/guides/contributing', '34f'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/light-platform/docs/guides/dangerously-api-key',
        component: ComponentCreator('/light-platform/docs/guides/dangerously-api-key', '098'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/light-platform/docs/intro/changelog',
        component: ComponentCreator('/light-platform/docs/intro/changelog', 'a3e'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/light-platform/docs/intro/getting-started',
        component: ComponentCreator('/light-platform/docs/intro/getting-started', '3ce'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/light-platform/docs/intro/installation',
        component: ComponentCreator('/light-platform/docs/intro/installation', '460'),
        exact: true,
        sidebar: "tutorialSidebar"
      }
    ]
  },
  {
    path: '/light-platform/',
    component: ComponentCreator('/light-platform/', 'aa6'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
