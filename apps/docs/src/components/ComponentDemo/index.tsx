import React, { useState } from 'react';
import styles from './styles.module.css';
// Import components from theme
import CodeBlock from '@theme/CodeBlock';
import TabItem from '@theme/TabItem';
import Tabs from '@theme/Tabs';

interface ComponentDemoProps {
  title?: string;
  description?: string;
  children?: React.ReactNode;
  demo?: React.ReactElement;
  demoSource?:
    | string
    | Array<{
        name: string;
        source: string;
      }>; // New prop for direct source code
  showThemeToggle?: boolean;
  fullWidth?: boolean;
}

/**
 * Component for displaying live component examples with code
 */
export default function ComponentDemo({
  title,
  description,
  children,
  demo,
  demoSource,
  fullWidth = false,
}: ComponentDemoProps) {
  const [showCode, setShowCode] = useState(false);

  // Determine content to render
  const demoContent = demo || children;

  const hasCode = demoSource && demoSource.length > 0;

  return (
    <div className={`component-demo ${fullWidth ? styles.fullWidth : ''}`}>
      {title && <div className={styles.demoHeader}>{title && <h3>{title}</h3>}</div>}

      {description && <p className={styles.description}>{description}</p>}

      {demoContent && <div className={styles.demoContainer}>{demoContent}</div>}

      <div className={styles.demoControls}>
        {hasCode && (
          <button className='button button--secondary button--sm' onClick={() => setShowCode(!showCode)}>
            {showCode ? 'Hide Code' : 'Show Code'}
          </button>
        )}
      </div>

      {showCode && hasCode && (
        <div className={`code-block margin-top--md ${styles.codeBlock}`}>
          <Tabs>
            {Array.isArray(demoSource) ? (
              demoSource.map((item, index) => (
                <TabItem value={item.name} label={item.name} key={`${item.name}-${index}`}>
                  <CodeBlock language='tsx'>{item.source}</CodeBlock>
                </TabItem>
              ))
            ) : (
             [
                <TabItem value='tsx' label='TSX' default>
                  <CodeBlock language='tsx'>{demoSource}</CodeBlock>
                </TabItem>,
              ]
            )}
          </Tabs>
        </div>
      )}
    </div>
  );
}
