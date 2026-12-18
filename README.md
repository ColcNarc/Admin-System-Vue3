# Admin System

基于 Vue3 + Vite + TypeScript 的后台管理系统个人项目，用于练习前端工程化、权限路由、接口联调与性能优化。

目前持续更新优化中

## 技术栈

- Vue 3（Composition API）
- Vite
- TypeScript
- Vue Router 4
- Pinia
- Element Plus
- Axios
- ESLint + Prettier

## 功能列表

- 登录 / 退出登录，token 持久化
- 路由守卫：未登录跳转登录页，已登录访问登录页跳首页
- 动态菜单 / 权限路由（可按角色扩展）
- 用户列表：搜索、分页、加载态
- Axios 封装：请求拦截注入 token，响应拦截统一错误处理，401 自动跳登录
- 路由懒加载，首屏按需加载
- ESLint + Prettier 代码规范

## 本地运行

```bash
npm install
npm run dev