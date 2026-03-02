// Express服务器入口文件
const express = require('express')
const cors = require('cors')
const path = require('path')
const { PORT } = require('./config')
const { initDB } = require('./db')

// 导入路由模块
const authRoutes = require('./routes/auth')
const userRoutes = require('./routes/user')
const housesRoutes = require('./routes/houses')

const app = express()

// ========== 中间件配置 ==========
app.use(cors())                        // 跨域支持
app.use(express.json())                // JSON请求体解析
app.use(express.urlencoded({ extended: true })) // URL编码请求体解析

// 静态文件服务（房源图片）
app.use('/picture', express.static(path.join(__dirname, '..', 'public', 'picture')))

// ========== 注册路由 ==========
app.use('/api/auth', authRoutes)       // 认证路由：登录、注册
app.use('/api/user', userRoutes)       // 用户路由：用户信息、收藏
app.use('/api/houses', housesRoutes)   // 房源路由：列表、点赞、收藏

// 健康检查接口
app.get('/api/health', (req, res) => {
  res.json({ code: 200, message: 'House API 运行正常', timestamp: new Date().toISOString() })
})

// ========== 异步启动服务器（先初始化数据库再监听端口） ==========
async function start() {
  await initDB() // 初始化SQLite数据库
  app.listen(PORT, () => {
    console.log(`House 后端服务已启动: http://localhost:${PORT}`)
    console.log(`API文档:`)
    console.log(`  POST /api/auth/login       - 用户登录`)
    console.log(`  POST /api/auth/register    - 用户注册`)
    console.log(`  GET  /api/user/info        - 获取用户信息(需token)`)
    console.log(`  GET  /api/user/favorites   - 获取收藏列表(需token)`)
    console.log(`  GET  /api/houses           - 获取房源列表`)
    console.log(`  POST /api/houses/:id/like  - 切换点赞(需token)`)
    console.log(`  POST /api/houses/:id/favorite - 切换收藏(需token)`)
  })
}

start().catch(console.error)
