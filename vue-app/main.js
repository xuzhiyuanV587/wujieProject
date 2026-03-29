import { createApp } from 'vue'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
let app = null

function render(props = {}) {
  const { container } = props
  app = createApp(App).use(ElementPlus)
  app.mount(container ? container.querySelector('#vue-app') : '#vue-app')
}

// 无界微前端适配
if (window.__WUJIE__) {
  window.__WUJIE_MOUNT = render
  window.__WUJIE_UNMOUNT = () => {
    if (app) {
      app.unmount()
      app = null
    }
  }
  window.__WUJIE_BOOTSTRAP = () => {}
} else {
  // 独立运行
  render()
}
