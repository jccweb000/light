---
sidebar_position: 3
---

# 配置

了解如何配置和自定义数云 AI UI 组件库以满足您项目的需求。

## 主题自定义

`ThemeProvider` 组件接受一个 `theme` 属性，允许您自定义默认主题：

```jsx
import React from 'react';
import { ThemeProvider, defaultTheme } from '@shuyun/ai-ui';

// 通过扩展默认主题创建自定义主题
const customTheme = {
  ...defaultTheme,
  colors: {
    ...defaultTheme.colors,
    primary: '#ff5722', // 自定义主色
    secondary: '#9c27b0', // 自定义次色
  },
  // 根据需要覆盖其他主题值
};

function App() {
  return <ThemeProvider theme={customTheme}>{/* 您的应用程序代码 */}</ThemeProvider>;
}
```

## 初始颜色模式

您可以使用 `initialMode` 属性设置初始颜色模式：

```jsx
import React from 'react';
import { ThemeProvider } from '@shuyun/ai-ui';

function App() {
  return <ThemeProvider initialMode='dark'>{/* 您的应用程序代码将以暗色模式启动 */}</ThemeProvider>;
}
```

## 全局样式

`ThemeProvider` 会自动向您的应用程序添加一些全局样式。如果您想添加自己的全局样式，可以使用 Emotion 的 `Global` 组件：

```jsx
import React from 'react';
import { ThemeProvider } from '@shuyun/ai-ui';
import { Global, css } from '@emotion/react';

function App() {
  return (
    <ThemeProvider>
      <Global
        styles={(theme) => css`
          body {
            font-family: 'Your Custom Font', sans-serif;
            background-color: ${theme.colors.background.default};
          }
        `}
      />
      {/* 您的应用程序代码 */}
    </ThemeProvider>
  );
}
```

## 组件默认属性

您可以使用 React 的 Context API 配置组件的默认属性。以下是设置 Button 组件默认属性的示例：

```jsx
import React from 'react';
import { Button, ThemeProvider } from '@shuyun/ai-ui';

// 为 Button 默认属性创建上下文
const ButtonDefaultPropsContext = React.createContext({});

// 创建提供者组件
function ButtonDefaultPropsProvider({ children, defaultProps }) {
  return <ButtonDefaultPropsContext.Provider value={defaultProps}>{children}</ButtonDefaultPropsContext.Provider>;
}

// 使用上下文中的默认属性的自定义 Button 组件
function CustomButton(props) {
  const defaultProps = React.useContext(ButtonDefaultPropsContext);
  return <Button {...defaultProps} {...props} />;
}

// 使用方法
function App() {
  return (
    <ThemeProvider>
      <ButtonDefaultPropsProvider defaultProps={{ variant: 'contained', size: 'large' }}>
        <CustomButton>这默认将是一个大型实心按钮</CustomButton>
      </ButtonDefaultPropsProvider>
    </ThemeProvider>
  );
}
```

## 与其他库一起使用

### Next.js

要将数云 UI 组件与 Next.js 一起使用，您需要创建一个自定义的 `_app.js` 文件：

```jsx
// pages/_app.js
import { ThemeProvider } from '@shuyun/ai-ui';

function MyApp({ Component, pageProps }) {
  return (
    <ThemeProvider>
      <Component {...pageProps} />
    </ThemeProvider>
  );
}

export default MyApp;
```

## TypeScript 支持

数云 AI UI 组件是使用 TypeScript 构建的，并且开箱即用地提供类型定义。您可以从库中导入类型：

```tsx
import { ButtonProps, ShuyunTheme } from '@shuyun/ai-ui';

// 创建具有类型安全的自定义按钮组件
const CustomButton: React.FC<ButtonProps> = (props) => {
  // 您的自定义按钮实现
};
```
