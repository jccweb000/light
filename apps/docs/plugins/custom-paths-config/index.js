const path = require('path');

module.exports = function (__context, __options) {
  return {
    name: 'custom-paths-plugin',
    configureWebpack(__config, __isServer, __utils) {
      return {
        devServer: {
          client: {
            overlay: false,
          },
          // 添加 proxy 配置
          proxy: {
            // deepseek
            '/chat/completions': {
              // 匹配本地请求路径 /api
              target: 'https://api.deepseek.com', // 目标 API 服务器
              changeOrigin: true, // 改变请求头中的 Origin 字段，解决跨域问题
              // pathRewrite: { '^/api': '' }, // 重写请求路径，移除 /api 前缀
              // secure: false, // 如果目标服务器是 https，但证书有问题，可以设置为 false（生产环境慎用）
            },
            // 阿里百炼
            '/compatible-mode/v1/chat/completions': {
              // 匹配本地请求路径 /api
              target: 'https://dashscope.aliyuncs.com', // 目标 API 服务器
              changeOrigin: true, // 改变请求头中的 Origin 字段，解决跨域问题
              // pathRewrite: { '^/api': '' }, // 重写请求路径，移除 /api 前缀
              // secure: false, // 如果目标服务器是 https，但证书有问题，可以设置为 false（生产环境慎用）
            },
          },
        },
        resolve: {
          alias: {
            '@light-base-root': path.resolve(__dirname, '../../../../packages/base'),
            '@light-base': path.resolve(__dirname, '../../../../packages/base/src'),
          },
        },
      };
    },
  };
};
