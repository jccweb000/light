---
sidebar_position: 3
---

# 贡献指南

本指南解释如何为数云 AI UI 组件库做出贡献。我们欢迎每个人的贡献！无论您是修复错误、添加功能还是改进文档，我们都非常感谢您的帮助。

## 入门

### 设置开发环境

> 你需要保证你的 Node.js 版本大于等于 18，本工程已使用 volta 进行 node 版本管理。

1. **克隆仓库**

   ```bash
   git clone http://gitlab.shuyun.com/kylin-product/front-end/ekylin/shuyun-ai-platform-fe.git
   cd shuyun-ai-platform-fe
   ```

2. **安装依赖**

   我们使用 pnpm@8 作为我们的包管理器：

   ```bash
   # 如果您没有安装 pnpm，请先安装
   npm install -g pnpm@8

   # 安装依赖
   pnpm install
   ```

3. **启动开发环境**

   ```bash
   # 启动开发环境
   pnpm dev

   # 启动文档站点
   pnpm run docs
   ```

## 项目结构

项目组织为一个 monorepo，具有以下结构：

```
/
├── apps/
│   ├── docs/             # 文档站点
├── packages/
│   ├── ui-components/    # 核心 UI 组件库
│   └── utils/            # 工具函数
```

## 开发工作流

### 创建新组件

1. **创建组件文件**

   在 `packages/ui-components/src/components/YourComponent` 中创建一个新目录，包含以下文件：

   - `index.tsx`：主要组件文件
   - `styles.ts`：组件的 Emotion 样式
   - `test.tsx`：组件的测试

2. **实现组件**

   以下是一个新组件的基本模板：

   ```tsx
   // index.tsx
   import React from 'react';
   import { StyledComponent } from './styles';

   export interface YourComponentProps {
     // 在此定义您的 props
   }

   export const YourComponent: React.FC<YourComponentProps> = (props) => {
     return <StyledComponent {...props} />;
   };

   export default YourComponent;
   ```

   ```tsx
   // styles.ts
   import styled from '@emotion/styled';
   import { ShuyunTheme } from '../../styles/theme';

   export interface YourComponentStyleProps {
     // 在此定义样式 props
   }

   export const StyledComponent = styled.div<YourComponentStyleProps>`
     // 在此定义样式
     color: ${(props) => props.theme.colors.text.primary};
   `;
   ```

3. **编写测试**

   我们使用 Vitest 和 React Testing Library 进行测试：

   ```tsx
   // test.tsx
   import React from 'react';
   import { render, screen } from '@testing-library/react';
   import { ThemeProvider } from '../../styles';
   import YourComponent from '.';

   describe('YourComponent', () => {
     it('renders correctly', () => {
       render(
         <ThemeProvider>
           <YourComponent />
         </ThemeProvider>,
       );

       // 您的断言
     });
   });
   ```

4. **导出组件**

   在 `packages/ui-components/src/index.ts` 中添加您的组件到主导出：

   ```ts
   export * from './components/YourComponent';
   export { default as YourComponent } from './components/YourComponent';
   ```

5. **记录组件**

   在 `apps/docs/docs/components/your-component.mdx` 中为您的组件创建文档。

### 运行测试

运行测试以确保您的组件正常工作：

```bash
# 运行所有测试
pnpm test

```

## 本地测试

为了避免频繁的发布版本，我们需要先在本地对如 `@shuyun/ai-ui` 进行测试，待本地测试没问题后，再走发版流程

[本地测试流程查看文档](https://design.shuyun.com/portal/docs/frontend/dev-config/npm-package-local-test/)

## 发版流程

[发版流程](https://design.shuyun.com/portal/docs/frontend/dev-config/monorepo-lerna/#%E5%8F%91%E7%89%88%E6%B5%81%E7%A8%8B)
