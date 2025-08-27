import React from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';
import MountainSvg from '@site/static/img/undraw_docusaurus_mountain.svg';
import TreeSvg from '@site/static/img/undraw_docusaurus_tree.svg';
import ReactSvg from '@site/static/img/undraw_docusaurus_react.svg';

interface FeatureItem {
  title: string;
  Svg: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  description: JSX.Element;
}

const FeatureList: FeatureItem[] = [
  {
    title: '易于使用',
    Svg: MountainSvg,
    description: <>设计时考虑了简单性，我们的组件易于集成到您的React项目中。只需导入并使用！</>,
  },
  {
    title: '专注于重要的事情',
    Svg: TreeSvg,
    description: <>让我们处理复杂的UI逻辑，让您专注于构建应用程序的核心功能。</>,
  },
  {
    title: '高度可定制',
    Svg: ReactSvg,
    description: <>使用Emotion样式和强大的主题系统，定制组件以匹配您的品牌和设计系统。</>,
  },
];

interface FeatureProps {
  Svg: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: JSX.Element;
}

function Feature({ Svg, title, description }: FeatureProps): JSX.Element {
  return (
    <div className={clsx('col col--4')}>
      <div className='text--center'>
        <Svg className={styles.featureSvg} role='img' />
      </div>
      <div className='text--center padding-horiz--md'>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

function HomepageFeatures(): JSX.Element {
  return (
    <section className={styles.features}>
      <div className='container'>
        <div className='row'>
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default HomepageFeatures;
