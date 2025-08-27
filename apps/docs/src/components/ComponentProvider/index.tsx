import React, { ReactNode } from 'react';
// import { ThemeProvider } from '@shuyun/ai-ui';

interface ComponentProviderProps {
  children: ReactNode;
  initialColorMode?: 'light' | 'dark';
}

/**
 * Provider component that wraps examples with the ThemeProvider
 */
export default function ComponentProvider({ children }: ComponentProviderProps) {
  return (
    <>
      {/* <GlobalStyle />
      <ConfigProvider>{children}</ConfigProvider> */}
      {children}
    </>
  );
  // return <ThemeProvider>{children}</ThemeProvider>;
}
