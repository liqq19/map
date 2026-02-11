// 工具模块统一入口文件
// 统一中转所有工具函数和模块

// 导入axios请求模块
export { default as request } from './request'

// 导入mock数据模块
export { mockLogin, mockRegister, getAllMockUsers } from './mock'

// 导入token工具函数
export { setToken, getToken, removeToken, hasToken } from './token'
