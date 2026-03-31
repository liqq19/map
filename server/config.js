// 服务器配置
module.exports = {
  PORT: 58001,                          // 服务端口
  JWT_SECRET: 'house_jwt_secret_2024', // JWT密钥（生产环境应使用环境变量）
  JWT_EXPIRES_IN: '7d',                // token有效期7天
}
