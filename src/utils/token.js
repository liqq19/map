// Token存取删工具函数
const TOKEN_KEY = 'token'

// 设置token到本地存储
export const setToken = (token) => {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token)
  } else {
    localStorage.removeItem(TOKEN_KEY)
  }
}

// 获取token从本地存储
export const getToken = () => {
  return localStorage.getItem(TOKEN_KEY)
}

// 移除token从本地存储
export const removeToken = () => {
  localStorage.removeItem(TOKEN_KEY)
}

// 检查是否有token
export const hasToken = () => {
  return !!getToken()
}
