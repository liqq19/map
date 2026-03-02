# 深圳房源地图平台

> 基于高德地图的房源地理信息可视化平台，支持地图浏览、多维筛选、点赞收藏与用户认证，前后端分离架构

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | React 19 |
| 构建 | CRACO (Create React App) |
| 状态管理 | Redux Toolkit (react-redux) |
| 路由 | React Router v7 |
| UI组件 | Ant Design 6 |
| 地图 | 高德地图 JS API 2.0 (@amap/amap-jsapi-loader) |
| HTTP | Axios |
| 样式 | Sass |
| 后端 | Node.js + Express |
| 数据库 | SQLite (sql.js) |
| 认证 | JWT + bcryptjs |

## 项目结构

```
src/
├── components/
│   └── MapContainer/          # 高德地图容器（模块级缓存复用）
├── pages/
│   ├── Layout/                # 主布局（地图 + 侧边栏房源列表 + 筛选）
│   ├── HouseDetail/           # 房源详情页（含HouseCard卡片组件）
│   ├── Login/                 # 登录页
│   ├── Register/              # 注册页
│   └── Profile/               # 个人中心（收藏列表）
├── store/
│   ├── userSlice.js           # 用户状态（登录/注册/Token持久化）
│   └── slices/
│       ├── houseSlice.js      # 房源数据（异步获取/全局共享）
│       ├── likeSlice.js       # 点赞状态管理
│       └── favoriteSlice.js   # 收藏状态管理
├── apis/
│   ├── house.js               # 房源接口
│   └── user.js                # 用户接口
├── utils/
│   ├── request.js             # Axios封装（Token注入/401拦截）
│   ├── token.js               # Token读写工具
│   └── mock.js                # 房源模拟数据
├── router/
│   └── index.js               # 路由配置
└── App.js                     # 根组件

server/                        # 后端服务
├── index.js                   # Express入口
├── config.js                  # 端口/JWT配置
├── db.js                      # SQLite数据库初始化
├── seed.js                    # 种子数据脚本（一键初始化）
├── middleware/                # 中间件（JWT鉴权）
└── routes/
    ├── auth.js                # 认证路由（登录/注册）
    ├── houses.js              # 房源路由（列表/点赞/收藏）
    └── user.js                # 用户路由（信息/收藏列表）

deploy/                        # 部署脚本
├── deploy.bat                 # Windows端一键部署脚本
└── setup.sh                   # 服务器端自动化部署脚本
```

## 功能模块

### 地图与房源

| 模块 | 功能 |
|------|------|
| **地图可视化** | 基于AMap.Marker自定义房源卡片覆盖物，标准/卫星地图切换，缩放控制 |
| **多维筛选** | 区域（8区）、户型（7种）、价格区间三维联动筛选 |
| **房源列表** | 可收缩侧边栏，与地图视图双向同步展示 |
| **房源详情** | 点击卡片跳转详情页，展示完整房源信息 |

### 社交互动

| 模块 | 功能 |
|------|------|
| **点赞** | 地图卡片内点赞按钮，Redux全局状态同步 |
| **收藏** | 收藏功能，未登录时引导登录 |
| **热门标识** | 点赞量>400触发🔥热门标签 + CSS Keyframes浮动爱心动画 |

### 用户系统

| 模块 | 功能 |
|------|------|
| **注册/登录** | JWT + bcryptjs身份认证 |
| **Token管理** | localStorage持久化，Axios拦截器自动注入 |
| **个人中心** | 展示用户信息与收藏房源列表 |

## 特色功能

### 地图零开销复用
- 模块级缓存策略：Map实例、DOM节点、AMap构造器均缓存在模块作用域
- 页面切换时直接移动DOM节点，无需重新初始化地图SDK

### 异步竞态处理
- useRef保存最新props，解决地图SDK异步加载完成时闭包捕获旧值的时序问题

### 自动化部署
- BAT + Shell脚本，实现本地打包→SCP上传→远程解压部署一体化流程
- Nginx配置SPA路由回退与API反向代理

## 快速开始

### 环境要求
- Node.js 18+
- npm 8+

### 安装运行

```bash
# 1. 安装前端依赖
npm install

# 2. 安装后端依赖
cd server && npm install && cd ..

# 3. 初始化种子数据
cd server && npm run seed && cd ..

# 4. 启动后端服务（端口3001）
cd server && npm run dev

# 5. 新终端，启动前端（端口3000）
npm start
```

### API接口

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | /api/auth/login | 用户登录 |
| POST | /api/auth/register | 用户注册 |
| GET | /api/user/info | 获取用户信息（需Token） |
| GET | /api/user/favorites | 获取收藏列表（需Token） |
| GET | /api/houses | 获取房源列表 |
| POST | /api/houses/:id/like | 切换点赞（需Token） |
| POST | /api/houses/:id/favorite | 切换收藏（需Token） |
