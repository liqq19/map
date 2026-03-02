// JWT认证中间件
const jwt = require('jsonwebtoken')
const { JWT_SECRET } = require('../config')

// 验证token中间件：从Authorization header提取并验证JWT
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ code: 401, message: '未提供认证token' })
  }

  const token = authHeader.split(' ')[1] // 提取Bearer后的token
  try {
    const decoded = jwt.verify(token, JWT_SECRET) // 验证并解码token
    req.user = decoded // 将用户信息挂载到req对象
    next()
  } catch (err) {
    return res.status(401).json({ code: 401, message: 'token无效或已过期' })
  }
}

module.exports = authMiddleware
