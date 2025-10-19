import { createApp } from "vue";

// 引入 Element Plus 及其国际化支持
import ElementPlus from "element-plus";
import langZhCn from "element-plus/es/locale/lang/zh-cn";
import langEn from "element-plus/es/locale/lang/en";
import "element-plus/dist/index.css";
import * as ElementPlusIconsVue from "@element-plus/icons-vue";

import { Http } from "./api/index.js";

import "./style.css";
import App from "./App.vue";

const app = createApp(App);

app.config.globalProperties.$http = Http;

// 使用 Element Plus
app.use(ElementPlus, {
  locale: "zhCn",
});

// 注册所有图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component);
}

app.mount("#app");
