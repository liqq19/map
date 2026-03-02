// 用户路由 - 用户信息和收藏管理
const express = require('express')
const { queryAll, queryGet } = require('../db')
const authMiddleware = require('../middleware/auth')

const router = express.Router()

// 所有用户路由都需要认证
router.use(authMiddleware)

// GET /api/user/info - 获取当前用户信息
router.get('/info', (req, res) => {
  const user = queryGet('SELECT id, account FROM users WHERE id = ?', [req.user.id])
  if (!user) {
    return res.status(404).json({ code: 404, message: '用户不存在' })
  }

  // 查询用户收藏的房源ID列表
  const favRows = queryAll('SELECT house_id FROM user_favorites WHERE user_id = ?', [user.id])
  const favoriteHouseIds = favRows.map(r => r.house_id)

  res.json({
    code: 200,
    message: '获取成功',
    data: {
      id: user.id,
      account: user.account,
      favoriteHouseIds, // 用户收藏列表
    },
  })
})

// GET /api/user/favorites - 获取当前用户收藏的房源ID列表
router.get('/favorites', (req, res) => {
  const favRows = queryAll('SELECT house_id FROM user_favorites WHERE user_id = ?', [req.user.id])
  const favoriteHouseIds = favRows.map(r => r.house_id)

  res.json({
    code: 200,
    message: '获取成功',
    data: favoriteHouseIds,
  })
})

module.exports = router
