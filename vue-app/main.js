import { createApp } from 'vue'
import App from './App.vue'

let app = null

function render(props = {}) {
  console.log('无界 render 函数被调用，props:', props)
  const { container } = props
  app = createApp(App)
  app.mount(container ? container.querySelector('#vue-app') : '#vue-app')
}

// 无界微前端适配
console.log('window.__WUJIE__:', window.__WUJIE__)
console.log('window.$wujie:', window.$wujie)

if (window.__WUJIE__) {
  console.log('无界微前端模式')
  window.__WUJIE_MOUNT = (props) => {
    console.log('__WUJIE_MOUNT 被调用，props:', props)
    render(props)
  }
  window.__WUJIE_UNMOUNT = () => {
    console.log('__WUJIE_UNMOUNT 被调用')
    if (app) {
      app.unmount()
      app = null
    }
  }
  window.__WUJIE_BOOTSTRAP = () => {
    console.log('__WUJIE_BOOTSTRAP 被调用')
  }
} else {
  // 独立运行
  console.log('独立运行模式')
  render()
}
