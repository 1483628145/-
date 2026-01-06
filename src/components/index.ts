// 引入需要全局注册的组件
import svgIcon from '@/components/SvgIcon/index.vue'

export default {
  install(app) {
    // 这个方法可以拿到app
    app.component('SvgIcon', svgIcon)
  },
}
