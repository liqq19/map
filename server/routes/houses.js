// 房源路由 - 房源列表、点赞、收藏
const express = require('express')
const { queryAll, queryGet, queryRun } = require('../db')
const authMiddleware = require('../middleware/auth')

const router = express.Router()

// GET /api/houses - 获取房源列表（公开接口，可选登录）
router.get('/', (req, res) => {
  const houses = queryAll(`
    SELECT id, title, price, area, room_type AS roomType, lat, lng,
           district, img, description AS "desc", likes, favorites
    FROM houses ORDER BY id
  `)

  // 如果有token，附加当前用户的点赞和收藏状态
  let userLikes = []
  let userFavs = []
  const authHeader = req.headers.authorization
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const jwt = require('jsonwebtoken')
    const { JWT_SECRET } = require('../config')
    try {
      const decoded = jwt.verify(authHeader.split(' ')[1], JWT_SECRET)
      userLikes = queryAll('SELECT house_id FROM user_likes WHERE user_id = ?', [decoded.id]).map(r => r.house_id)
      userFavs = queryAll('SELECT house_id FROM user_favorites WHERE user_id = ?', [decoded.id]).map(r => r.house_id)
    } catch (e) { /* token无效时忽略 */ }
  }

  // 为每条房源附加用户交互状态
  const result = houses.map(h => ({
    ...h,
    liked: userLikes.includes(h.id),       // 当前用户是否已点赞
    favorited: userFavs.includes(h.id),     // 当前用户是否已收藏
  }))

  res.json({ code: 200, message: '获取成功', data: result })
})

// POST /api/houses/:id/like - 切换点赞状态（需登录）
router.post('/:id/like', authMiddleware, (req, res) => {
  const houseId = Number(req.params.id)
  const userId = req.user.id

  // 检查房源是否存在
  const house = queryGet('SELECT id FROM houses WHERE id = ?', [houseId])
  if (!house) {
    return res.status(404).json({ code: 404, message: '房源不存在' })
  }

  // 检查是否已点赞
  const existing = queryGet('SELECT 1 AS v FROM user_likes WHERE user_id = ? AND house_id = ?', [userId, houseId])

  if (existing) {
    // 已点赞 → 取消点赞
    queryRun('DELETE FROM user_likes WHERE user_id = ? AND house_id = ?', [userId, houseId])
    queryRun('UPDATE houses SET likes = likes - 1 WHERE id = ?', [houseId])
  } else {
    // 未点赞 → 添加点赞
    queryRun('INSERT INTO user_likes (user_id, house_id) VALUES (?, ?)', [userId, houseId])
    queryRun('UPDATE houses SET likes = likes + 1 WHERE id = ?', [houseId])
  }

  // 返回最新点赞信息
  const updated = queryGet('SELECT likes FROM houses WHERE id = ?', [houseId])
  res.json({
    code: 200,
    message: existing ? '已取消点赞' : '点赞成功',
    data: {
      liked: !existing,       // 当前点赞状态
      count: updated.likes,   // 最新点赞总数
    },
  })
})

// POST /api/houses/:id/favorite - 切换收藏状态（需登录）
router.post('/:id/favorite', authMiddleware, (req, res) => {
  const houseId = Number(req.params.id)
  const userId = req.user.id

  // 检查房源是否存在
  const house = queryGet('SELECT id FROM houses WHERE id = ?', [houseId])
  if (!house) {
    return res.status(404).json({ code: 404, message: '房源不存在' })
  }

  // 检查是否已收藏
  const existing = queryGet('SELECT 1 AS v FROM user_favorites WHERE user_id = ? AND house_id = ?', [userId, houseId])

  if (existing) {
    // 已收藏 → 取消收藏
    queryRun('DELETE FROM user_favorites WHERE user_id = ? AND house_id = ?', [userId, houseId])
    queryRun('UPDATE houses SET favorites = favorites - 1 WHERE id = ?', [houseId])
  } else {
    // 未收藏 → 添加收藏
    queryRun('INSERT INTO user_favorites (user_id, house_id) VALUES (?, ?)', [userId, houseId])
    queryRun('UPDATE houses SET favorites = favorites + 1 WHERE id = ?', [houseId])
  }

  // 返回最新收藏信息
  const updated = queryGet('SELECT favorites FROM houses WHERE id = ?', [houseId])
  res.json({
    code: 200,
    message: existing ? '已取消收藏' : '收藏成功',
    data: {
      favorited: !existing,        // 当前收藏状态
      count: updated.favorites,    // 最新收藏总数
    },
  })
})

module.exports = router
