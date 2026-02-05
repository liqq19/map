import { Outlet } from 'react-router-dom'
import './index.scss'

// Layout布局组件 - 提供应用的基础布局结构
const Layout = () => {
  return (
    <div className="layout">
      {/* 头部导航区域 */}
      <header className="layout-header">
        <h1>Map Application</h1>
        <nav>
          <a href="/login">登录</a>
        </nav>
      </header>
      {/* 主内容区域 - 用于显示子路由组件 */}
      <main className="layout-content">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
