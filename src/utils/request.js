// axios请求封装模块
import axios from 'axios'
import { getToken, removeToken } from './token'

// 创建axios实例
const request = axios.create({
  baseURL: 'http://localhost:3001', // 后端API基地址（部署时由Nginx反向代理，本地开发时改为http://localhost:3001）
  timeout: 10000, // 超时时间：10秒
  headers: {
    'Content-Type': 'application/json',
  }
})

// 添加请求拦截器
// 在请求发送之前 做拦截 插入一些自定义的配置 [参数的处理]
request.interceptors.request.use(
  (config) => {
    // 注入token到请求头
    const token = getToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 添加响应拦截器
// 在响应返回到客户端之前 做拦截 重点处理返回的数据
request.interceptors.response.use(
  (response) => {
    // 2xx 范围内的状态码都会触发该函数。
    // 对响应数据做点什么
    return response.data
  },
  (error) => {
    // 超出 2xx 范围的状态码都会触发该函数。
    // 监控401状态码 - token失效处理
    if (error.response && error.response.status === 401) {
      // 清除失效的Token
      removeToken()
      // 跳回地图页面
      window.location.replace('/')
    }
    // 对响应错误做点什么
    return Promise.reject(error)
  }
)

// 导出封装好的request实例
export default request
