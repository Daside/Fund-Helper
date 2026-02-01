// 网页应用入口文件
import Vue from "vue";
import App from "./popup/App";
import axios from "axios";
import {
  Select,
  Option,
  Switch,
  Slider,
  Tabs,
  TabPane,
  RadioButton,
  RadioGroup,
  Dialog,
  Button,
  Loading,
  Icon
} from 'element-ui';
import './common/storage';

// 使用DefinePlugin定义的变量
console.log('环境模式:', process.env.NODE_ENV);
console.log('API基础URL:', process.env.VUE_APP_API_BASE_URL);
axios.defaults.baseURL = process.env.VUE_APP_API_BASE_URL;
axios.defaults.headers.common['Content-Type'] = 'application/json';
Vue.prototype.$axios = axios;
Vue.prototype.$ELEMENT = { size: 'mini' };
Vue.use(Loading.directive);
Vue.prototype.$loading = Loading.service;

Vue.use(Select)
Vue.use(Option)
Vue.use(Switch)
Vue.use(Slider)
Vue.use(Tabs)
Vue.use(TabPane)
Vue.use(RadioButton)
Vue.use(RadioGroup)
Vue.use(Dialog)
Vue.use(Button)
Vue.use(Loading)
Vue.use(Icon)

/* eslint-disable no-new */
new Vue({
  render: h => h(App)
}).$mount('#app');
