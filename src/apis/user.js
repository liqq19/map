// 用户相关API接口
import request from '@/utils/request'

// 用户登录
export const loginAPI = (account, password) => request.post('/api/auth/login', { account, password })

// 用户注册
export const registerAPI = (account, password) => request.post('/api/auth/register', { account, password })

// 获取用户信息（需token）
export const getUserInfoAPI = () => request.get('/api/user/info')

// 获取用户收藏列表（需token）
export const getUserFavoritesAPI = () => request.get('/api/user/favorites')
