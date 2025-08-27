import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import typescript from '@rollup/plugin-typescript';
import peerDepsExternal from 'rollup-plugin-peer-deps-external';
import { defineConfig } from 'rollup';


export default defineConfig([
  {
    input: 'src/index.ts',
    output: {
      format: 'esm',
      sourcemap: true,
      preserveModules: true,
      preserveModulesRoot: 'src',
      dir: 'dist/esm',
    },
    plugins: [
      peerDepsExternal(),
      resolve(),
      commonjs(),
      typescript({
        tsconfig: './tsconfig.bundle.json',
        noEmitOnError: false,
        outDir: 'dist/esm',
        exclude: ['**/*.test.*', '**/__tests__/**', '**/demo/**'],
      }),
    ],
    external: [
      'react',
      'react-dom',
      '@emotion/react',
      '@emotion/styled',
      '@kui/base',
      'antd',
      '@ant-design/icons',
      '@ant-design/colors',
      '@ant-design/cssinjs',
      '@ant-design/cssinjs-utils',
      '@ant-design/fast-color',
      'classnames',
      'rc-motion',
      'rc-util',
      'tslib',
      '@shuyun-ep-team/icons',
      /^@emotion\/react\/.*/,
      /^@emotion\/styled\/.*/,
      /node_modules/,
    ],
  },
  {
    input: 'src/index.ts',
    output: {
      format: 'cjs',
      sourcemap: true,
      preserveModules: true,
      preserveModulesRoot: 'src',
      dir: 'dist/cjs',
      exports: 'named',
    },
    plugins: [
      peerDepsExternal(),
      resolve(),
      commonjs(),
      typescript({
        tsconfig: './tsconfig.bundle.json',
        noEmitOnError: false,
        outDir: 'dist/cjs',
        exclude: ['**/*.test.*', '**/__tests__/**', '**/demo/**'],
      }),
    ],
    external: [
      'react',
      'react-dom',
      '@emotion/react',
      '@emotion/styled',
      '@kui/base',
      'antd',
      '@ant-design/icons',
      '@ant-design/colors',
      '@ant-design/cssinjs',
      '@ant-design/cssinjs-utils',
      '@ant-design/fast-color',
      'classnames',
      'rc-motion',
      'rc-util',
      'tslib',
      '@shuyun-ep-team/icons',
      /^@emotion\/react\/.*/,
      /^@emotion\/styled\/.*/,
      /node_modules/,
    ],
  },
]);