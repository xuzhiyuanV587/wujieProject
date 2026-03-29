import ReactDOM from 'react-dom/client'
import App from './App'
import { renderWithQiankun, qiankunWindow } from 'vite-plugin-qiankun/dist/helper'

let root: ReactDOM.Root | null = null

function render(props: any = {}) {
  const { container } = props
  const containerElement = container
    ? container.querySelector('#root')
    : document.getElementById('root')

  if (containerElement) {
    root = ReactDOM.createRoot(containerElement)
    root.render(<App />)
  } else {
    console.error('[React] 找不到 #root 容器')
  }
}

// Qiankun 微前端适配
renderWithQiankun({
  mount(props: any) {
    console.log('[React 子应用] mount', props)
    render(props)
  },
  update(props: any) {
    console.log('[React 子应用] update', props)
  },
  bootstrap(): void {
    console.log('[React 子应用] bootstrap')
  },
  unmount(props: any) {
    console.log('[React 子应用] unmount', props)
    if (root) {
      root.unmount()
      root = null
    }
  }
})

// 无界微前端适配
if (typeof window !== 'undefined' && (window as any).__WUJIE__) {
  console.log('无界微前端模式')
  ;(window as any).__WUJIE_MOUNT = (props: any) => {
    console.log('__WUJIE_MOUNT 被调用，props:', props)
    render(props)
  }
  ;(window as any).__WUJIE_UNMOUNT = () => {
    console.log('__WUJIE_UNMOUNT 被调用')
    if (root) {
      root.unmount()
      root = null
    }
  }
  ;(window as any).__WUJIE_BOOTSTRAP = () => {
    console.log('__WUJIE_BOOTSTRAP 被调用')
  }
}

// 独立运行
if (!qiankunWindow.__POWERED_BY_QIANKUN__ && (!window || !(window as any).__WUJIE__)) {
  render()
}
