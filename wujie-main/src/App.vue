<script setup>
import { defineComponent, ref, onMounted } from 'vue'
import { bus } from 'wujie'
import WujieVue from 'wujie-vue3'

const { setupApp, preloadApp, destroyApp } = WujieVue

// 判断环境
const isProduction = import.meta.env.PROD

// 微应用URL配置
const getMicroAppUrl = (appName) => {
  return isProduction ? `/${appName}` : {
    'vue-app': 'http://localhost:5002/',
    'react-app': 'http://localhost:7001/'
  }[appName]
}

// 微应用配置
const microApps = [
  {
    name: 'vue-app',
    url: getMicroAppUrl('vue-app'),
    exec: true
  },
  {
    name: 'react-app',
    url: getMicroAppUrl('react-app'),
    exec: true
  }
]

// 微应用URL
const vueAppUrl = getMicroAppUrl('vue-app')
const reactAppUrl = getMicroAppUrl('react-app')

const count = ref(0)
const name = ref('')
const hanldeClick = () => {
  count.value++;
  bus.$emit('changeBus', 'hello wujie-main'+count.value)
}

console.log(bus, '--bus')
bus.$on('changeBus', (data) => {
  console.log(data, '--changeBus')
  name.value = data
  console.log(name.value, '--name.value')
})


// 预加载微应用
onMounted(() => {
  microApps.forEach(app => {
    preloadApp(app)
  })
})
</script>

<template>
  <div>
    <h1 @click="hanldeClick">我是 无界 vue 主应用-点我-「{{count}}」</h1>
    <input v-model="name">
    <div class="vue-app">
      外部样式大红色
    </div>
    <div>
      <h2>Vue 微应用-{{  name }}</h2>
      <WujieVue
    
        class="wujie-vue-class"
        name="vue-app"
        :props="{
          count: count.value,
          name: name.value
        }"
        :sync="true"
        :url="vueAppUrl"
        :height="'400px'"
        :width="'100%'"
      />
    </div>
    <div style="margin-top: 20px;">
      <h2>React 微应用</h2>
      <WujieVue
       class="wujie-vue-class"
        name="react-app"
        :url="reactAppUrl"
        :height="'400px'"
        :width="'100%'"
      />
    </div>
    <WujieVue
      url='http://101.201.237.131/admSystem'
    >
    </WujieVue>
  </div>
</template>

<style scoped>
div {
  padding: 20px;
  border: 1px solid #ddd;
  margin: 10px 0;
}
.wujie-vue-class{
  box-sizing: border-box;
}
.vue-app{
  background: #f00;
  opacity: 0.5;
  color: #ffff;
}
</style>
