// 工具模块统一入口文件
// 统一中转所有工具函数和模块

// 导入axios请求模块
export { default as request } from './request'

// 导入mock数据模块
export { mockLogin, mockRegister, getAllMockUsers } from './mock'

// 可以在这里添加其他工具函数
// 例如：时间格式化、数据处理、本地存储等工具函数

// Token相关工具函数
export const tokenUtils = {
  // 设置token
  setToken: (token) => {
    localStorage.setItem('token', token)
  },
  
  // 获取token  
  getToken: () => {
    return localStorage.getItem('token')
  },
  
  // 移除token
  removeToken: () => {
    localStorage.removeItem('token')
  }
}

// 用户信息相关工具函数
export const userUtils = {
  // 设置用户信息
  setUserInfo: (userInfo) => {
    localStorage.setItem('userInfo', JSON.stringify(userInfo))
  },
  
  // 获取用户信息
  getUserInfo: () => {
    const userInfo = localStorage.getItem('userInfo')
    return userInfo ? JSON.parse(userInfo) : null
  },
  
  // 清除用户信息
  clearUserInfo: () => {
    localStorage.removeItem('userInfo')
  }
}

// 时间格式化工具函数
export const timeUtils = {
  // 格式化时间戳为日期字符串
  formatDate: (timestamp, format = 'YYYY-MM-DD HH:mm:ss') => {
    const date = new Date(timestamp)
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const hours = String(date.getHours()).padStart(2, '0')
    const minutes = String(date.getMinutes()).padStart(2, '0')
    const seconds = String(date.getSeconds()).padStart(2, '0')
    
    return format
      .replace('YYYY', year)
      .replace('MM', month)
      .replace('DD', day)
      .replace('HH', hours)
      .replace('mm', minutes)
      .replace('ss', seconds)
  }
}
