import React from 'react';
export interface LoadingProps {
    /**
     * 组件大小
     * @default 24
     */
    size?: number;
    /**
     * 颜色
     */
    color?: string;
    /**
     * 组件类名
     */
    className?: string;
    /**
     * 组件样式
     */
    style?: React.CSSProperties;
    /**
     * loading 类型
     * @default 'loading'
     */
    type?: 'loading' | 'stopLoading';
    /**
     * 组件内容
     */
    children?: React.ReactNode;
}
/**
 * Loading 组件
 * 用于显示加载中状态的动画组件
 */
export declare const Loading: ({ ...restProps }: LoadingProps) => import("@emotion/react/types/jsx-namespace").EmotionJSX.Element;
export default Loading;
