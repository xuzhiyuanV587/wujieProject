import { registerMicroApps, start } from 'qiankun';

// 注册子应用
registerMicroApps([
  {
    name: 'vue-app',
    entry: 'http://localhost:5000',
    container: '#vue-container',
    activeRule: '/vue',
  },
  {
    name: 'react-app',
    entry: 'http://localhost:7000',
    container: '#react-container',
    activeRule: '/react',
  },
]);

// 启动 qiankun
start({
  sandbox: {
    experimentalStyleIsolation: true
  }
});

console.log('Qiankun 主应用已启动');
