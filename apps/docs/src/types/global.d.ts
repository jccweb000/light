import '@emotion/react';
declare module '*.module.css' {
  const classes: { [key: string]: string };
  export default classes;
}

// declare module '@theme/CodeBlock' {
//   import type { ComponentType } from 'react';

//   interface CodeBlockProps {
//     children: string;
//     language: string;
//     title?: string;
//     showLineNumbers?: boolean;
//     metastring?: string;
//   }

//   const CodeBlock: ComponentType<CodeBlockProps>;
//   export default CodeBlock;
// }

// declare module '@theme/TabItem' {
//   import type { ComponentType, ReactNode } from 'react';

//   interface TabItemProps {
//     children: ReactNode;
//     value: string;
//     label: string;
//     default?: boolean;
//   }

//   const TabItem: ComponentType<TabItemProps>;
//   export default TabItem;
// }

declare module '@theme/Tabs' {
  import type { ComponentType, ReactNode } from 'react';

  interface TabsProps {
    children: ReactNode;
    defaultValue?: string;
    values?: Array<{ value: string; label: string }>;
    groupId?: string;
    className?: string;
  }

  const Tabs: ComponentType<TabsProps>;
  export default Tabs;
}

declare module '@docusaurus/Link' {
  import type { ComponentType } from 'react';

  interface LinkProps {
    to: string;
    className?: string;
    [key: string]: any;
  }

  const Link: ComponentType<LinkProps>;
  export default Link;
}

declare module '@docusaurus/useDocusaurusContext' {
  interface DocusaurusContext {
    siteConfig: {
      title: string;
      tagline: string;
      [key: string]: any;
    };
    [key: string]: any;
  }

  function useDocusaurusContext(): DocusaurusContext;
  export default useDocusaurusContext;
}

// declare module '@theme/Layout' {
//   import type { ComponentType, ReactNode } from 'react';

//   interface LayoutProps {
//     children: ReactNode;
//     title?: string;
//     description?: string;
//     [key: string]: any;
//   }

//   const Layout: ComponentType<LayoutProps>;
//   export default Layout;
// }

// declare module '@site/src/components/HomepageFeatures' {
//   import type { ComponentType } from 'react';

//   const HomepageFeatures: ComponentType;
//   export default HomepageFeatures;
// }

