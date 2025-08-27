---
sidebar_position: 2
---

# 安装

本指南提供了数云 AI UI 组件库的详细安装说明。

## 前提条件

数云 AI UI 组件有以下对等依赖：

- React <=17.0.2
- React DOM <=17.0.2
- @kui/base >=1.30.6

## 安装包

您可以使用 npm、yarn 或 pnpm 安装数云 AI UI 组件：

### 使用 npm

```bash
npm install @shuyun/ai-ui antd @kui/base
```

### 使用 yarn

```bash
yarn add @shuyun/ai-ui antd @kui/base
```

### 使用 pnpm

```bash
pnpm add @shuyun/ai-ui antd @kui/base
```

## TypeScript 配置

如果您使用 TypeScript，您需要配置您的 `tsconfig.json` 文件以支持 Emotion 的 CSS prop 功能：

```json
{
  "compilerOptions": {
    "jsx": "react-jsx",
    "jsxImportSource": "@emotion/react"
    // 其他选项...
  }
}
```
