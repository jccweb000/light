---
sidebar_position: 4
---

# 无障碍性

本指南解释如何使用数云 UI 组件构建无障碍应用程序。无障碍性（通常缩写为 a11y）确保您的应用程序可以被尽可能多的人使用，包括残障人士。

## 无障碍性的重要性

创建无障碍应用程序：

- 确保您的产品可以被各种残障人士使用
- 符合许多司法管辖区的法律要求
- 为所有用户改善可用性
- 增强 SEO 和设备兼容性

## 内置的无障碍功能

数云 UI 组件在设计时考虑了无障碍性：

- 适当的语义 HTML 元素
- 在适当的地方使用 ARIA 属性
- 键盘导航支持
- 足够的颜色对比度
- 焦点管理工具
- 屏幕阅读器友好的组件

## 键盘导航

### 焦点管理

数云 UI 组件中的所有交互式组件都可以正确获得焦点并响应键盘交互：

```jsx
import { Button } from '@shuyun/ai-ui';

// 这个按钮可以通过 Tab 键获得焦点，并通过 Enter 或 Space 键激活
<Button>点击我</Button>;
```

### 焦点指示器

组件在用键盘导航到时会显示可见的焦点环：

```jsx
import { ThemeProvider } from '@shuyun/ai-ui';

// 自定义焦点样式可以在您的主题中定义
<ThemeProvider
  theme={{
    focus: {
      outlineColor: 'blue',
      outlineWidth: '2px',
      outlineStyle: 'solid',
    },
  }}
>
  {/* 您的应用程序 */}
</ThemeProvider>;
```

## 颜色和对比度

默认情况下，所有组件都满足 WCAG 2.1 AA 对比度要求。在自定义时，请确保保持足够的对比度：

```jsx
import { Button, useTheme } from '@shuyun/ai-ui';

const MyAccessibleButton = () => {
  const { theme } = useTheme();

  // 在自定义组件中确保良好对比度的示例
  return (
    <Button
      css={{
        backgroundColor: theme.colors.primary,
        color: theme.colors.white, // 与主色形成高对比度
        fontWeight: 'bold', // 有助于可读性
      }}
    >
      无障碍按钮
    </Button>
  );
};
```

## 屏幕阅读器支持

### 语义化 HTML

尽可能使用语义化 HTML 元素：

```jsx
import { Heading, Text, List, ListItem } from '@shuyun/ai-ui';

// 这些组件渲染语义化 HTML 元素
<Heading as="h2">章节标题</Heading>
<Text>详细段落信息。</Text>
<List>
  <ListItem>第一项</ListItem>
  <ListItem>第二项</ListItem>
</List>
```

### ARIA 属性

必要时，使用 ARIA 属性增强屏幕阅读器信息：

```jsx
import { Button } from '@shuyun/ai-ui';

// 添加 ARIA 属性以明确说明
<Button aria-label='关闭对话框' aria-expanded={isExpanded}>
  <IconClose />
</Button>;
```

### 无障碍标签

始终为表单控件和交互元素提供无障碍标签：

```jsx
import { Input, FormLabel } from '@shuyun/ai-ui';

// 适当关联标签与输入框
<FormLabel htmlFor="email">电子邮件地址</FormLabel>
<Input id="email" type="email" />
```

## 表单无障碍性

我们的表单组件提供无障碍的表单体验：

```jsx
import { Form, FormControl, FormLabel, Input, FormErrorMessage } from '@shuyun/ai-ui';

<Form>
  <FormControl isInvalid={!!error}>
    <FormLabel htmlFor='name'>您的姓名</FormLabel>
    <Input id='name' type='text' aria-describedby='name-error' required />
    {error && <FormErrorMessage id='name-error'>{error}</FormErrorMessage>}
  </FormControl>
</Form>;
```

## 动态内容

当内容动态变化时，确保屏幕阅读器得到通知：

```jsx
import { Alert, useToast } from '@shuyun/ai-ui';

// Alert 组件将使用适当的 ARIA 角色
<Alert status='success' role='status' aria-live='polite'>
  您的更改已保存！
</Alert>;

// Toast 组件示例
const toast = useToast();
toast({
  title: '账户已创建',
  status: 'success',
  isClosable: true,
  // 自动处理适当的 ARIA 设置
});
```

## 测试无障碍性

我们建议使用以下方法测试您应用程序的无障碍性：

1. **键盘导航**：尝试仅使用键盘使用您的应用程序
2. **屏幕阅读器**：使用 VoiceOver（macOS）、NVDA 或 JAWS（Windows）或 TalkBack（Android）进行测试
3. **自动化工具**：
   - [axe DevTools](https://www.deque.com/axe/)
   - [Web Accessibility Evaluation Tool (WAVE)](https://wave.webaim.org/)
   - [Chrome DevTools 中的 Lighthouse](https://developers.google.com/web/tools/lighthouse)

## 常见的无障碍模式

### 切换按钮

```jsx
import { IconButton } from '@shuyun/ai-ui';

<IconButton
  aria-label='切换暗色模式'
  aria-pressed={isDarkMode}
  icon={isDarkMode ? <SunIcon /> : <MoonIcon />}
  onClick={toggleDarkMode}
/>;
```

### 模态对话框

```jsx
import { Modal, ModalOverlay, ModalContent } from '@shuyun/ai-ui';

<Modal isOpen={isOpen} onClose={onClose} returnFocusOnClose={true} aria-labelledby='modal-title'>
  <ModalOverlay />
  <ModalContent>
    <Heading id='modal-title'>对话框标题</Heading>
    {/* 模态内容 */}
  </ModalContent>
</Modal>;
```

### 标签页

```jsx
import { Tabs, TabList, Tab, TabPanel } from '@shuyun/ai-ui';

<Tabs>
  <TabList>
    <Tab>第一个标签</Tab>
    <Tab>第二个标签</Tab>
  </TabList>
  <TabPanel>第一个面板内容</TabPanel>
  <TabPanel>第二个面板内容</TabPanel>
</Tabs>;
```

## 资源

- [Web 内容无障碍指南 (WCAG)](https://www.w3.org/WAI/standards-guidelines/wcag/)
- [WAI-ARIA 创作实践](https://www.w3.org/WAI/ARIA/apg/)
- [MDN Web 文档：无障碍性](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- [A11y 项目](https://www.a11yproject.com/)

## 反馈和改进

我们致力于不断改进我们组件的无障碍性。如果您遇到无障碍问题或有改进建议，请在我们的 GitHub 仓库上[提出问题](https://github.com/your-org/shuyun-ui-components/issues)。
