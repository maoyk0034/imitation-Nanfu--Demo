# API 接口文档

## 基础信息
- 接口基址：`http://localhost:3000/api`
- 数据格式：`application/json`

## 1. 获取站点文案内容

### 请求
- 方法：`GET`
- 路径：`/content`

### 说明
- 用于统一返回站点可见文案内容
- 当前已覆盖：
  - 导航与页脚
  - 首页
  - 品牌历程页
  - 产品中心页中的非商品型文案
  - 核心科技页
  - 联系我们页

### 成功响应

```json
{
  "success": true,
  "data": {
    "site": {
      "nav": [
        { "path": "/", "label": "首页" }
      ],
      "external": {
        "label": "CN",
        "url": "https://www.nanfu.com/"
      },
      "footer": {
        "logo": "NANFU Global",
        "copyright": "NANFU Battery. All rights reserved."
      }
    },
    "pages": {
      "home": {},
      "about": {},
      "products": {},
      "technology": {},
      "contact": {}
    }
  }
}
```

### 主要字段说明

#### `site`
- `nav`：导航菜单
- `external`：右上角外链按钮
- `footer`：页脚文案

#### `pages.home`
- `hero`：首屏文案
- `overview`：品牌概览区
- `performanceChips`：性能标签条
- `power`：核心技术主区
- `applications`：应用场景
- `productFamilies`：产品家族区
- `trust`：关键节点区
- `bridge`：导流卡片区
- `cta`：收口行动区

#### `pages.about`
- `header`：页面头部
- `timeline`：时间线标题、摘要卡片、时间线明细
- `milestones`：关键节点卡片
- `brandValues`：品牌价值区

#### `pages.products`
- `header`：页面头部
- `overview`：产品矩阵概览
- `categories`：产品分类标签
- `categorySummaries`：分类摘要
- `labels`：产品页状态文案
- `shopping`：在线商城区

#### `pages.technology`
- `hero`：头图区
- `factory`：工厂实力主文案
- `qualityStats`：数据指标卡
- `features`：核心技术卡片
- `process`：技术体系区

#### `pages.contact`
- `header`：页面头部
- `info`：联系信息
- `form`：表单标题、标签、占位文案、按钮文案
- `support`：服务支持区与商城渠道

## 2. 获取产品数据

### 请求
- 方法：`GET`
- 路径：`/products`

### 说明
- 返回产品详情数据
- 当前产品卡片相关内容均来自该接口

### 成功响应

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "category": "alkaline",
      "brandName": "NANFU",
      "name": "南孚聚能环5代碱性电池",
      "tagline": "立体扩容，容量更大更耐用",
      "model": "5号 / 7号",
      "description": "南孚主力消费电池系列，聚焦超大容量、超强耐力与超低损耗表现，适配家庭高频高耗能设备。",
      "features": [
        { "title": "立体扩容", "desc": "在相同体积下装入更多高密度活性材料，容量更大。" }
      ],
      "specs": [
        { "label": "产品型号", "value": "5号 / 7号" }
      ],
      "application": "智能门锁、无线鼠标键盘、电动玩具、遥控器",
      "scenes": ["家庭常备", "高频耗电", "长时续航"],
      "imageType": "alkaline"
    }
  ]
}
```

## 3. 提交联系表单

### 请求
- 方法：`POST`
- 路径：`/contact`
- 请求头：`Content-Type: application/json`

### 请求体

```json
{
  "name": "张三",
  "email": "zhangsan@example.com",
  "message": "想了解产品合作方式"
}
```

### 成功响应

```json
{
  "success": true,
  "message": "留言已收到，我们会尽快与您联系。"
}
```

### 失败响应

```json
{
  "success": false,
  "message": "请完整填写姓名、邮箱和留言内容。"
}
```

## 当前前端调用关系
- `Header.vue`、`Footer.vue`：调用 `GET /content`
- `Home.vue`：调用 `GET /content`
- `About.vue`、`Timeline.vue`：调用 `GET /content`
- `Products.vue`：调用 `GET /content` + `GET /products`
- `Technology.vue`：调用 `GET /content`
- `Contact.vue`：调用 `GET /content` + `POST /contact`
