# Qiankun 主应用

## 目录结构

```
main-app/
├── index.html    # 主应用入口页面
└── main.js       # qiankun 配置文件
```

## 子应用配置

- **Vue 应用**
  - 名称: vue-app
  - 端口: 8081
  - 路由: /vue
  - 容器: #vue-container

- **React 应用**
  - 名称: react-app
  - 端口: 8082
  - 路由: /react
  - 容器: #react-container

## 启动方式

使用任意静态服务器启动主应用，例如：

```bash
cd main-app
npx serve -p 8080
```

然后访问 http://localhost:8080
