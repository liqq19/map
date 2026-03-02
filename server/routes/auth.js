// 认证路由 - 登录和注册
const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { queryAll, queryGet, queryRun } = require('../db')
const { JWT_SECRET, JWT_EXPIRES_IN } = require('../config')

const router = express.Router()

// POST /api/auth/login - 用户登录
router.post('/login', (req, res) => {
  const { account, password } = req.body

  if (!account || !password) {
    return res.status(400).json({ code: 400, message: '账号和密码不能为空' })
  }

  // 查找用户
  const user = queryGet('SELECT * FROM users WHERE account = ?', [account])
  if (!user) {
    return res.status(404).json({ code: 404, message: '账号不存在' })
  }

  // 验证密码
  if (!bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ code: 401, message: '密码错误' })
  }

  // 查询用户收藏的房源ID列表
  const favRows = queryAll('SELECT house_id FROM user_favorites WHERE user_id = ?', [user.id])
  const favoriteHouseIds = favRows.map(r => r.house_id)

  // 生成JWT token
  const token = jwt.sign({ id: user.id, account: user.account }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN })

  res.json({
    code: 200,
    message: '登录成功',
    data: {
      userInfo: {
        id: user.id,
        account: user.account,
        favoriteHouseIds, // 用户预设收藏
      },
      token,
    },
  })
})

// POST /api/auth/register - 用户注册
router.post('/register', (req, res) => {
  const { account, password } = req.body

  if (!account || !password) {
    return res.status(400).json({ code: 400, message: '账号和密码不能为空' })
  }

  // 检查账号是否已存在
  const existing = queryGet('SELECT id FROM users WHERE account = ?', [account])
  if (existing) {
    return res.status(409).json({ code: 409, message: '账号已存在' })
  }

  // 密码哈希后插入
  const hash = bcrypt.hashSync(password, 10)
  const result = queryRun('INSERT INTO users (account, password) VALUES (?, ?)', [account, hash])

  res.json({
    code: 200,
    message: '注册成功',
    data: {
      userInfo: {
        id: result.lastInsertRowid,
        account,
      },
    },
  })
})

module.exports = router
