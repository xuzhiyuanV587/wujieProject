<template>
  <div class="vue-app">
    <h1>{{ message }}</h1>
    <p>当前运行模式: {{ mode }}</p>
    <button @click="hanldeClick">点我获取数据</button>
    <button @click="handleEmit">通知主组件打印</button>
    <div>
        <el-button type="primary" @click="handleOpenDialog(true)">打开弹窗-tobody</el-button>
        <el-button type="primary" @click="handleOpenDialog(false)">打开弹窗</el-button>
    </div>
   
    <el-dialog
      title="弹窗标题"
      v-model="dialogVisible"
      width="30%"
      :append-to-body="appendToBody"
    >
      <p>这是一个弹窗: {{ appendToBody }} 插入body</p>
    </el-dialog>
  </div>
</template>

<script setup>
import { fa } from 'element-plus/es/locale/index.mjs'
import { ref, computed } from 'vue'

const message = ref('我是 Vue 子应用')
const mode = computed(() => {
  return window.__WUJIE__ ? '无界微前端模式' : '独立运行模式'
})

const dialogVisible = ref(false)
const appendToBody = ref(true)

const handleOpenDialog = (appendToBodyValue) => {
  appendToBody.value = appendToBodyValue
  dialogVisible.value = true
}

const hanldeClick = () => {
  console.log('=== 点击事件触发 ===')
  console.log('window.$wujie:', window.$wujie)
  console.log('window.__WUJIE__:', window.__WUJIE__)
  if (window.$wujie) {
    console.log('$wujie属性:', Object.keys(window.$wujie))
    console.log('$wujie.props:', window.$wujie.props)
    if (window.$wujie.props) {
      console.log('props.name:', window.$wujie.props.name)
      console.log('props.count:', window.$wujie.props.count)
    }
  }
  const props= window.$wujie?.props
  console.log('无界变量', props?.name)
}
const handleEmit = () => {
  window.$wujie?.bus.$emit('changeBus', 'hello vue-app')
}

window.$wujie?.bus.$on('changeBus', (data) => {
  console.log(data, '--changeBus')
  message.value = data
})
</script>

<style scoped>
.vue-app {
  padding: 20px;
  text-align: center;
}

h1 {
  color: #42b883;
  font-size: 2em;
  margin-bottom: 20px;
}

p {
  color: #666;
  font-size: 1.2em;
}
</style>