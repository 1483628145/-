import { createApp } from 'vue'
import App from './App.vue'

// 注册element-plus
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import zhCn from 'element-plus/es/locale/lang/zh-cn'

import 'virtual:svg-icons-register'

import gloablComponent from './components/index'

// 默认样式
import '@/styles/index.scss'

import router from './router'

const app = createApp(App)

// 全局组件注册

app.use(gloablComponent)

app.use(router)

// element-plus 中文
app.use(ElementPlus, {
  locale: zhCn,
})

// App.use(ElementPlus)

// 挂载app事例
app.mount('#app')
