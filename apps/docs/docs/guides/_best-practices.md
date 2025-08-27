---
sidebar_position: 5
---

# 最佳实践

本指南概述了在项目中使用数云 AI UI 组件的推荐最佳实践。遵循这些指南将帮助您构建可维护、高性能和用户友好的应用程序。

## 组件使用

### 选择正确的组件

基于组件的语义目的而非仅仅是外观来选择组件：

```jsx
// ✅ 好：使用语义化组件
import { Button } from '@shuyun/ai-ui';

<Button onClick={handleSubmit}>提交</Button>

// ❌ 差：使用非语义化元素并添加样式
<div
  onClick={handleSubmit}
  style={{ padding: '8px 16px', backgroundColor: 'blue', color: 'white' }}
>
  提交
</div>
```

### 组合优于配置

优先使用组件组合而非复杂配置：

```jsx
// ✅ 好：组件组合
import { Card, CardHeader, CardBody, CardFooter } from '@shuyun/ai-ui';

<Card>
  <CardHeader>标题</CardHeader>
  <CardBody>内容</CardBody>
  <CardFooter>页脚</CardFooter>
</Card>

// ❌ 差：复杂配置
<Card
  title="标题"
  content="内容"
  footer="页脚"
  titleStyle={{ fontSize: '18px' }}
  contentStyle={{ padding: '16px' }}
/>
```

### 优先使用受控组件

对于复杂的状态管理，使用受控组件：

```jsx
// ✅ 好：受控组件
import { useState } from 'react';
import { Input } from '@shuyun/ai-ui';

function ControlledInput() {
  const [value, setValue] = useState('');

  return <Input value={value} onChange={(e) => setValue(e.target.value)} />;
}
```

## 样式

### 使用主题系统

利用主题系统实现一致的样式：

```jsx
// ✅ 好：使用主题值
import { Box, useTheme } from '@shuyun/ai-ui';

function ThemedBox() {
  const { theme } = useTheme();

  return (
    <Box
      css={{
        padding: theme.spacing.md,
        backgroundColor: theme.colors.background.secondary,
        borderRadius: theme.borderRadius.md,
      }}
    >
      内容
    </Box>
  );
}
```

### 对于复杂样式避免直接使用样式属性

对于复杂的样式，使用 `css` 属性或样式化组件：

```jsx
// ✅ 好：使用 css 属性进行复杂样式设置
import { Button } from '@shuyun/ai-ui';

<Button
  css={{
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    },
    '@media (max-width: 768px)': {
      width: '100%',
    }
  }}
>
  样式化按钮
</Button>

// ❌ 差：多个样式属性
<Button
  backgroundColor="blue"
  color="white"
  padding="16px"
  borderRadius="4px"
  _hover={{ backgroundColor: 'darkblue' }}
>
  属性过多
</Button>
```

### 创建可重用的样式化组件

将常用样式提取为可重用组件：

```jsx
// ✅ 好：可重用的样式化组件
import styled from '@emotion/styled';
import { Card } from '@shuyun/ai-ui';

const DashboardCard = styled(Card)`
  height: 100%;
  box-shadow: ${props => props.theme.shadows.md};
  transition: transform 0.2s ease-in-out;

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${props => props.theme.shadows.lg};
  }
`;

// 多次使用
<DashboardCard>内容 1</DashboardCard>
<DashboardCard>内容 2</DashboardCard>
```

## 性能

### 在必要时记忆化组件

对于经常渲染但使用相同 props 的组件，使用 React.memo：

```jsx
// ✅ 好：记忆化组件
import React from 'react';
import { Card, Text } from '@shuyun/ai-ui';

const ExpensiveComponent = React.memo(({ title, content }) => (
  <Card>
    <Text>{title}</Text>
    <Text>{content}</Text>
  </Card>
));
```

### 避免不必要的重新渲染

使用回调和记忆化防止不必要的重新渲染：

```jsx
// ✅ 好：为事件处理程序使用 useCallback
import { useState, useCallback } from 'react';
import { Button } from '@shuyun/ai-ui';

function Counter() {
  const [count, setCount] = useState(0);

  const handleIncrement = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  return <Button onClick={handleIncrement}>计数：{count}</Button>;
}
```

### 懒加载组件

使用动态导入懒加载不是立即需要的组件：

```jsx
// ✅ 好：懒加载组件
import { lazy, Suspense } from 'react';
import { Spinner } from '@shuyun/ai-ui';

const HeavyComponent = lazy(() => import('./HeavyComponent'));

function App() {
  return (
    <Suspense fallback={<Spinner />}>
      <HeavyComponent />
    </Suspense>
  );
}
```

## 无障碍性

### 提供无障碍标签

始终为交互元素包含无障碍标签：

```jsx
// ✅ 好：带有图标的无障碍按钮
import { IconButton } from '@shuyun/ai-ui';

<IconButton aria-label='关闭对话框' icon={<CloseIcon />} onClick={onClose} />;
```

### 焦点管理

在复杂交互中适当管理焦点：

```jsx
// ✅ 好：在模态中适当管理焦点
import { useRef, useEffect } from 'react';
import { Modal, ModalContent, Button } from '@shuyun/ai-ui';

function AccessibleModal({ isOpen, onClose }) {
  const initialFocusRef = useRef();

  return (
    <Modal isOpen={isOpen} onClose={onClose} initialFocusRef={initialFocusRef}>
      <ModalContent>
        <Button ref={initialFocusRef}>这个按钮会首先获得焦点</Button>
        {/* 模态内容 */}
      </ModalContent>
    </Modal>
  );
}
```

## 表单处理

### 表单验证

对于复杂表单，使用表单库与数云 UI 组件一起使用：

```jsx
// ✅ 好：使用 React Hook Form 进行表单验证
import { useForm } from 'react-hook-form';
import { Form, FormControl, FormLabel, Input, FormErrorMessage, Button } from '@shuyun/ai-ui';

function ValidatedForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => console.log(data);

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormControl isInvalid={errors.email}>
        <FormLabel htmlFor='email'>电子邮件</FormLabel>
        <Input
          id='email'
          {...register('email', {
            required: '电子邮件是必填项',
            pattern: {
              value: /^\S+@\S+$/i,
              message: '电子邮件地址无效',
            },
          })}
        />
        <FormErrorMessage>{errors.email && errors.email.message}</FormErrorMessage>
      </FormControl>
      <Button type='submit'>提交</Button>
    </Form>
  );
}
```

## 错误处理

### 优雅的错误回退

为错误提供优雅的回退：

```jsx
// ✅ 好：带有回退的错误边界
import { ErrorBoundary } from 'react-error-boundary';
import { Alert, AlertIcon, AlertTitle, AlertDescription } from '@shuyun/ai-ui';

function ErrorFallback({ error }) {
  return (
    <Alert status='error'>
      <AlertIcon />
      <AlertTitle>出现了问题</AlertTitle>
      <AlertDescription>{error.message}</AlertDescription>
    </Alert>
  );
}

function App() {
  return <ErrorBoundary FallbackComponent={ErrorFallback}>{/* 您的应用内容 */}</ErrorBoundary>;
}
```

## 响应式设计

### 移动优先方法

设计布局时采用移动优先的方法：

```jsx
// ✅ 好：移动优先的响应式设计
import { Box, Stack } from '@shuyun/ai-ui';

<Stack
  direction={['column', 'row']} // 在移动设备上为列，在更大的屏幕上为行
  spacing={['2', '4', '6']} // 每个断点的不同间距
>
  <Box flex='1'>第一项</Box>
  <Box flex='1'>第二项</Box>
</Stack>;
```

### 响应式排版

跨不同屏幕尺寸缩放排版：

```jsx
// ✅ 好：响应式排版
import { Heading, Text } from '@shuyun/ai-ui';

<Heading
  fontSize={['xl', '2xl', '3xl']} // 每个断点的不同大小
>
  响应式标题
</Heading>

<Text fontSize={['sm', 'md']}>
  这段文本在移动设备上较小，在桌面设备上较大。
</Text>
```

## 测试

### 测试组件交互

测试与组件的用户交互：

```jsx
// 使用 React Testing Library 的示例测试
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '@shuyun/ai-ui';
import { ThemeProvider } from '@shuyun/ai-ui';

test('按钮在点击时触发 onClick 处理程序', () => {
  const handleClick = jest.fn();

  render(
    <ThemeProvider>
      <Button onClick={handleClick}>点击我</Button>
    </ThemeProvider>,
  );

  fireEvent.click(screen.getByText('点击我'));
  expect(handleClick).toHaveBeenCalledTimes(1);
});
```

## 目录结构

以一致的方式组织组件：

```
src/
├── components/         # 可重用组件
│   ├── Dashboard/      # 特定功能的组件
│   │   ├── index.tsx
│   │   ├── Stats.tsx
│   │   └── Chart.tsx
│   └── common/         # 共享组件
│       ├── Layout.tsx
│       └── ErrorBoundary.tsx
├── hooks/              # 自定义钩子
├── utils/              # 工具函数
├── pages/              # 页面组件
└── theme/              # 主题自定义
```

## 文档

### 记录组件 Props

为更好的团队协作记录自定义组件的 props：

```jsx
// ✅ 好：记录组件 props
import PropTypes from 'prop-types';
import { Card } from '@shuyun/ai-ui';

/**
 * DashboardCard - 专为仪表板项目设计的卡片
 *
 * @param {Object} props
 * @param {string} props.title - 卡片标题
 * @param {React.ReactNode} props.icon - 显示在标题旁边的图标
 * @param {boolean} props.isLoading - 卡片是否处于加载状态
 */
function DashboardCard({ title, icon, children, isLoading }) {
  return <Card>{/* 组件实现 */}</Card>;
}

DashboardCard.propTypes = {
  title: PropTypes.string.isRequired,
  icon: PropTypes.node,
  children: PropTypes.node,
  isLoading: PropTypes.bool,
};

export default DashboardCard;
```

## 结论

遵循这些最佳实践将帮助您使用数云 UI 组件构建健壮的应用程序。请记住，这些指南旨在帮助而非限制——根据您的特定需求，可能有合理的理由偏离这些指南。

有关更具体的指导，请参阅我们的其他文档部分或联系社区寻求帮助。
