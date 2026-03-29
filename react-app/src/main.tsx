import React from 'react'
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

renderWithQiankun({
  mount(props) {
    console.log('[React 子应用] mount', props)
    render(props)
  },
  bootstrap() {
    console.log('[React 子应用] bootstrap')
  },
  unmount() {
    console.log('[React 子应用] unmount')
    if (root) {
      root.unmount()
      root = null
    }
  }
})

if (!qiankunWindow.__POWERED_BY_QIANKUN__) {
  render()
}
