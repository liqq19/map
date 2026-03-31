// 用户相关API接口
import request from '@/utils/request'

// 用户登录
export const loginAPI = (account, password) => request.post('/auth/login', { account, password }) // api

// 用户注册
export const registerAPI = (account, password) => request.post('/auth/register', { account, password }) // api

// 获取用户信息（需token）
export const getUserInfoAPI = () => request.get('/user/info') // api

// 获取用户收藏列表（需token）
export const getUserFavoritesAPI = () => request.get('/user/favorites') // api
