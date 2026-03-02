// 路由配置文件 - 定义应用的所有路由规则
import { createBrowserRouter } from 'react-router-dom'
import Layout from '@/pages/Layout'
import Login from '@/pages/Login'
import Register from '@/pages/Register'
import HouseDetail from '@/pages/HouseDetail'
import Profile from '@/pages/Profile'

// 创建浏览器路由器实例
const router = createBrowserRouter([
  {
    path: '/', // 根路径
    element: <Layout />, // 使用Layout作为父组件
    children: [
      {
        path: 'house-detail/:id', // 房源详情页路径（带房源ID参数）
        element: <HouseDetail /> // 房源详情组件
      },
      {
        path: 'profile', // 个人中心页路径
        element: <Profile /> // 个人中心组件
      }
    ]
  },
  {
    path: '/login', // 登录页面路径
    element: <Login /> // 登录组件
  },
  {
    path: '/register', // 注册页面路径
    element: <Register /> // 注册组件
  }
])

// 导出路由器实例供应用使用
export default router
