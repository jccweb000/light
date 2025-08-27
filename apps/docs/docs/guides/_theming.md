---
sidebar_position: 1
---

# 主题

本指南解释如何使用主题系统自定义数云 UI 组件的外观和感觉。

## 理解主题系统

数云 UI 组件使用强大的主题系统，使您能够自定义所有组件的外观。主题系统基于 Emotion 构建，允许：

- 所有组件的一致样式
- 支持亮色和暗色模式
- 轻松自定义以匹配您的品牌
- 在 TypeScript 中安全地访问主题

## 主题结构

主题对象具有全面的结构，包括颜色、排版、间距等。以下是主要部分的概述：

### 颜色

颜色分为几个类别：

- **主色和次色**：主要品牌颜色
- **状态颜色**：成功、错误、警告和信息
- **文本颜色**：主要、次要和禁用文本
- **背景颜色**：默认、纸面和浅色背景
- **边框颜色**：标准边框颜色

### 间距

主题包含一个间距函数，在整个应用程序中提供一致的间距：

```tsx
theme.spacing(2); // 返回 '16px' (8 * 2)
```

### 排版

排版设置包括字体家族、字体大小、字体粗细和行高。这些确保整个应用程序中文本样式的一致性。

### 其他属性

- **边框半径**：用于一致的圆角
- **阴影**：预定义的阴影值，用于海拔效果
- **断点**：响应式设计的标准屏幕尺寸断点
- **过渡**：动画的预定义过渡设置
- **Z-索引**：分层的标准 z-index 值

## 自定义主题

您可以通过扩展默认主题来自定义主题的任何部分：

```tsx
import React from 'react';
import { ThemeProvider, defaultTheme } from '@shuyun/ai-ui';

const customTheme = {
  ...defaultTheme,
  colors: {
    ...defaultTheme.colors,
    primary: '#ff5722', // 自定义主色
    secondary: '#9c27b0', // 自定义次色
    text: {
      ...defaultTheme.colors.text,
      primary: 'rgba(0, 0, 0, 0.95)', // 更深的主要文本
    },
  },
  // 自定义其他主题值
  typography: {
    ...defaultTheme.typography,
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
};

function App() {
  return <ThemeProvider theme={customTheme}>{/* 您的应用程序 */}</ThemeProvider>;
}
```

## 品牌指南

在自定义主题以匹配您的品牌时，请考虑以下指南：

1. **一致的调色板**：使用与您的品牌一致的调色板
2. **无障碍性**：确保文本和背景颜色之间有足够的对比度
3. **排版**：选择易读且符合您品牌标识的字体

## 在组件中使用主题值

您可以使用 `useTheme` 钩子在您的组件中访问主题值：

```tsx
import React from 'react';
import { useTheme } from '@shuyun/ai-ui';
import styled from '@emotion/styled';

const StyledCard = styled.div`
  background-color: ${(props) => props.theme.colors.background.paper};
  padding: ${(props) => props.theme.spacing(2)};
  border-radius: ${(props) => props.theme.radii.medium};
  box-shadow: ${(props) => props.theme.shadows.medium};
`;

function Card({ children }) {
  const { theme } = useTheme();

  return <StyledCard>{children}</StyledCard>;
}
```

## 暗色模式支持

数云 UI 组件原生支持暗色模式。`ThemeProvider` 组件提供了一个 `toggleMode` 函数，您可以使用它在亮色和暗色模式之间切换：

```tsx
import React from 'react';
import { Button, useTheme } from '@shuyun/ai-ui';

function ThemeToggleButton() {
  const { mode, toggleMode } = useTheme();

  return <Button onClick={toggleMode}>切换至{mode === 'light' ? '暗色' : '亮色'}模式</Button>;
}
```

## TypeScript 支持

主题系统完全类型化，提供出色的 TypeScript 支持。主题类型从库中导出：

```tsx
import { ShuyunTheme } from '@shuyun/ai-ui';

// 在您的组件中使用主题类型
const customTheme: ShuyunTheme = {
  // 您的自定义主题
};
```
