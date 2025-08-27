---
sidebar_position: 2
---

# 自定义

本指南解释如何自定义和扩展数云 UI 组件库中的组件。

## 样式组件

数云 UI 组件使用 Emotion 进行样式设置，这为您提供了多种自定义组件外观的方式。

### 使用主题

最推荐的自定义组件方式是通过主题系统。这确保了应用程序中的一致性：

```tsx
import React from 'react';
import { ThemeProvider, defaultTheme, Button } from '@shuyun/ai-ui';

const customTheme = {
  ...defaultTheme,
  colors: {
    ...defaultTheme.colors,
    primary: '#ff5722', // 所有主要按钮将使用此颜色
  },
};

function App() {
  return (
    <ThemeProvider theme={customTheme}>
      <Button>主题按钮</Button>
    </ThemeProvider>
  );
}
```

### 使用 Emotion 的 css 属性

您可以使用 Emotion 的 `css` 属性为组件添加额外的样式：

```tsx
/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import { Button } from '@shuyun/ai-ui';

function App() {
  return (
    <Button
      css={css`
        text-transform: uppercase;
        letter-spacing: 2px;
      `}
    >
      自定义按钮
    </Button>
  );
}
```

### 使用 Emotion 的 styled API

您还可以使用 Emotion 的 `styled` API 扩展组件：

```tsx
import styled from '@emotion/styled';
import { Button } from '@shuyun/ai-ui';

const GradientButton = styled(Button)`
  background: linear-gradient(45deg, #fe6b8b 30%, #ff8e53 90%);
  color: white;

  &:hover {
    background: linear-gradient(45deg, #ff8e53 30%, #fe6b8b 90%);
  }
`;

function App() {
  return <GradientButton>渐变按钮</GradientButton>;
}
```

## 创建组件变体

您可以创建组件变体来重用自定义样式：

```tsx
import React from 'react';
import styled from '@emotion/styled';
import { Button } from '@shuyun/ai-ui';

// 创建自定义按钮变体
const DangerButton = styled(Button)`
  background-color: ${(props) => props.theme.colors.error};
  color: white;

  &:hover {
    background-color: ${(props) => `${props.theme.colors.error}dd`};
  }
`;

// 使用自定义变体
function DeleteItem() {
  return <DangerButton>删除项目</DangerButton>;
}
```

## 组件组合

库中的大多数组件都设计为可组合的。这意味着您可以组合它们来创建更复杂的 UI：

```tsx
import React from 'react';
import { Button, ThemeProvider } from '@shuyun/ai-ui';

function CustomButton({ icon, children, ...props }) {
  return (
    <Button {...props}>
      {icon && <span style={{ marginRight: '8px' }}>{icon}</span>}
      {children}
    </Button>
  );
}

function App() {
  return (
    <CustomButton icon={<Icon name='star' />} variant='outlined'>
      带图标
    </CustomButton>
  );
}
```

## 覆盖组件样式

如果您需要在更精细的级别覆盖样式，可以使用 emotion 的 `css` 属性和特定选择器：

```tsx
/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import { Button } from '@shuyun/ai-ui';

function App() {
  return (
    <Button
      css={css`
        &:disabled {
          opacity: 0.8;
          background-color: #cccccc;
        }
      `}
      disabled
    >
      自定义禁用样式
    </Button>
  );
}
```

## 创建自定义组件

您可以使用现有组件和样式工具创建自己的自定义组件：

```tsx
import React from 'react';
import styled from '@emotion/styled';
import { useTheme } from '@shuyun/ai-ui';

const Card = styled.div`
  background-color: ${(props) => props.theme.colors.background.paper};
  border-radius: ${(props) => props.theme.radii.medium};
  padding: ${(props) => props.theme.spacing(2)};
  box-shadow: ${(props) => props.theme.shadows.small};
`;

const CardTitle = styled.h3`
  color: ${(props) => props.theme.colors.text.primary};
  font-size: ${(props) => props.theme.typography.fontSize.lg};
  margin: 0 0 ${(props) => props.theme.spacing(1)};
`;

const CardContent = styled.div`
  color: ${(props) => props.theme.colors.text.secondary};
`;

function CustomCard({ title, children }) {
  return (
    <Card>
      <CardTitle>{title}</CardTitle>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

// 使用方法
function App() {
  return <CustomCard title='自定义组件'>这是一个使用数云 UI 组件样式工具构建的自定义卡片组件。</CustomCard>;
}
```

## 最佳实践

自定义组件时，请遵循以下最佳实践：

1. **尽可能使用主题系统**来保持一致的样式
2. **扩展现有组件**而不是创建全新的组件
3. **保持自定义的可维护性**，将其组织成可重用的模式
4. **使用 TypeScript** 确保自定义的类型安全
5. **保持无障碍性**，保留 ARIA 属性和键盘导航

通过遵循这些指南，您可以创建自定义组件，这些组件与应用程序的其余部分保持一致，同时表达您独特的设计需求。
