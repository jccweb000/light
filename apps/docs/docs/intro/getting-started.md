---
sidebar_position: 1
---

# 入门指南

欢迎阅读数云 AI UI 组件文档！本指南将帮助您开始使用我们的组件库。

## 概述

数云 AI UI 组件是一个使用 Emotion 和 TypeScript 构建的现代 React 组件库。它提供了一系列可定制和可复用的组件，您可以使用它们快速构建 AI 应用程序。

## 特性

- 🎨 **主题支持**：主题可定制
- 🧩 **组件库**：基于 Emotion 的现代 React 组件
- 📦 **模块化设计**：组件可以单独导入
- 🛠️ **TypeScript 优先**：使用 TypeScript 实现完全类型安全

## 安装

您可以通过 npm、yarn 或 pnpm 安装数云 AI UI 组件：

```bash
# 使用 npm
npm install @shuyun/ai-ui

# 使用 yarn
yarn add @shuyun/ai-ui

# 使用 pnpm
pnpm add @shuyun/ai-ui
```

## 使用方法

以下是如何使用我们组件的快速示例：

```jsx
import React from 'react';
import { Bubble, ConfigProvider } from '@shuyun/ai-ui';

function App() {
  return (
    <ConfigProvider>
      <Bubble content='hello world !' />
    </ConfigProvider>
  );
}
```

## 主题

我们的组件依赖 `ConfigProvider` 来访问主题值。请确保使用 `ConfigProvider` 组件包装您的应用程序：

主题类型，请查看[详细类型定义](https://gitlab.shuyun.com/kylin-product/front-end/ekylin/shuyun-ai-platform-fe/blob/develop/packages/ui-components/src/types/type.ts#L64)

```jsx
import React from 'react';
import { ConfigProvider } from '@shuyun/ai-ui';

/**
 * 设置 antd 主题配置
 * 影响 @shuyun/ai-ui 组件中依赖antd token的部分
 * 🚨 注意：antd 主题只是过渡方案，不建议使用
 */
const antTheme = {
  // antd 主题配置
};

function App() {
  /**
   * 设置主题配置
   */
  const theme = {
    // @kui/base 组件主题
    // ...,
    // AI组件库自身主题配置
    self: {
      // ...,
      colors: {
        primary: '#E7F2FC',
      },
    },
  };

  return (
    <ConfigProvider antTheme={antTheme} theme={theme}>
      {/* 您的应用程序代码 */}
    </ConfigProvider>
  );
}
```
