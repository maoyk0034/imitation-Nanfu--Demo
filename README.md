# 仿南孚品牌官网 Demo

一个基于 Vue 3 + Vite + Express 的品牌官网演示项目，包含首页、品牌历程、产品中心、核心科技、联系我们 5 个页面，并通过本地 Mock API 提供站点内容、产品数据与留言表单能力。

## 项目简介

本项目用于展示一个完整的品牌官网前后端联调示例：

- 前端使用 Vue 3 + Vue Router 构建单页应用
- 后端使用 Express 提供本地接口服务
- 首页与科技页集成 GSAP 动效
- 页面内容与产品数据统一由接口返回，方便后续替换为真实 CMS 或数据库
- 联系我们页面支持提交留言表单

适合用于：

- 品牌官网原型展示
- 前后端分离练习项目
- Vue 3 单页站点搭建参考
- GitHub 项目展示与二次开发基础模板

## 技术栈

### 前端

- Vue 3
- Vue Router
- Vite
- Axios
- Less
- GSAP

### 后端

- Express
- CORS

## 功能概览

### 页面路由

- `/`：首页
- `/about`：品牌历程
- `/products`：产品中心
- `/technology`：核心科技
- `/contact`：联系我们

### 接口能力

- `GET /api/content`：获取站点统一文案与页面内容
- `GET /api/products`：获取产品列表
- `POST /api/contact`：提交联系表单

## 项目结构

```text
maomao-nanfu-demo
├─ public
├─ server
│  └─ index.js
├─ src
│  ├─ api
│  ├─ assets
│  │  └─ css
│  ├─ components
│  ├─ router
│  ├─ utils
│  ├─ views
│  ├─ App.vue
│  ├─ main.js
│  └─ style.css
├─ API接口文档.md
├─ 项目创建过程.md
├─ index.html
├─ package.json
└─ vite.config.js
```

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 同时启动前后端

```bash
npm run serve
```

启动后默认地址：

- 前端：`http://localhost:5173`
- 后端：`http://localhost:3000`

### 3. 单独启动前端

```bash
npm run dev:frontend
```

### 4. 单独启动后端

```bash
npm run dev:backend
```

### 5. 生产构建

```bash
npm run build
```

### 6. 本地预览构建结果

```bash
npm run preview
```

## 可用脚本

| 命令                     | 说明                |
| ---------------------- | ----------------- |
| `npm run serve`        | 并行启动前端和后端         |
| `npm run dev:frontend` | 启动 Vite 前端开发服务    |
| `npm run dev:backend`  | 启动 Express 本地接口服务 |
| `npm run build`        | 构建前端生产包           |
| `npm run preview`      | 预览前端生产包           |

## 环境变量

前端请求基址默认使用：

```env
VITE_API_BASE_URL=http://localhost:3000/api
```

如果不配置该变量，项目会自动回退到默认地址 `http://localhost:3000/api`。

## 页面说明

### 首页

- 展示品牌主视觉、品牌概览、技术亮点、应用场景、产品家族与行动引导
- 使用 GSAP + ScrollTrigger 实现滚动动画

### 品牌历程

- 展示南孚品牌发展阶段、关键里程碑与时间线内容

### 产品中心

- 展示产品矩阵概览
- 支持按分类切换产品
- 产品卡片信息来自后端接口

### 核心科技

- 展示制造实力、质量指标、核心特性与技术体系
- 包含滚动动效与数据表达区块

### 联系我们

- 展示联系信息与服务支持内容
- 支持用户提交姓名、邮箱与留言内容

## 数据与内容维护

### 站点文案

统一维护在：

- `server/index.js`

其中 `siteContent` 负责：

- 导航
- 页脚
- 各页面标题、段落、卡片、标签等文案

### 产品数据

同样维护在：

- `server/index.js`

其中 `products` 数组负责：

- 产品分类
- 产品说明
- 规格信息
- 场景标签

### 前端接口封装

位于：

- `src/api/request.js`
- `src/api/index.js`

主要特点：

- 统一 Axios 实例
- 统一错误处理
- `getSiteContent()` 带有简单缓存

## 开发说明

### 新增页面

如需新增页面，建议按以下步骤进行：

1. 在 `src/views` 中新增页面组件
2. 在 `src/router/index.js` 中注册路由
3. 在 `server/index.js` 的 `siteContent.site.nav` 中追加导航项
4. 按需在 `src/assets/css` 中补充页面样式

### 修改文案

优先修改 `server/index.js` 中的内容数据，而不是把文案硬编码到页面组件里，这样更方便后续替换为真实接口。

### 替换真实后端

如果后续要接入真实服务，建议保留当前前端 API 层结构，仅替换：

- `server/index.js`
- `VITE_API_BASE_URL`
- `src/api` 中的接口路径与返回结构映射

## 接口文档

详细接口说明请查看：

- [API接口文档.md](./API接口文档.md)

## 创建过程文档

项目搭建与结构演化说明请查看：

- [项目创建过程.md](./项目创建过程.md)

## 当前注意事项

- 联系表单目前为本地演示接口，不会真正发送邮件或写入数据库
- 产品图片当前使用 `picsum.photos` 占位图
- 根目录中的 `nanfu_home.html` 更像历史参考文件，不属于当前 Vue 主应用运行链路
- `nanfu-web` 目录当前未接入主工程

