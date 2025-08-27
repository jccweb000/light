import { ReactNode } from 'react';
import ComponentProvider from '../components/ComponentProvider';
import BrowserOnly from '@docusaurus/core/lib/client/exports/BrowserOnly';

/**
 * Docusaurus的根组件
 * 这个组件包裹了整个站点，并使用我们的ComponentProvider组件，
 * 这样每个demo都可以访问@shuyun/ai-ui的主题，而不需要单独包装
 */
export default function Root({ children }: { children: ReactNode }) {
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  return <BrowserOnly>{() => <ComponentProvider>{children}</ComponentProvider>}</BrowserOnly>;
}
