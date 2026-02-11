// 应用入口文件 - 启动React应用
import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { Provider } from 'react-redux';
import 'antd/dist/reset.css'; // 引入Ant Design重置样式
import './index.scss'; // 引入全局样式
import router from '@/router'; // 引入路由配置
import store from '@/store'; // 引入Redux store

// 导入mock数据
import { getAllMockUsers } from '@/utils'

// 在应用启动时输出用户信息到控制台
getAllMockUsers()

// 获取根DOM节点并创建React根实例
const root = ReactDOM.createRoot(document.getElementById('root'));

// 渲染应用到根节点，使用Redux Provider和路由提供者包装整个应用
root.render(
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>
);
