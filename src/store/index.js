// Redux store入口文件 - 组合所有子模块并导出store实例
import { configureStore } from '@reduxjs/toolkit'
import userReducer from './userSlice'
import likeReducer from './slices/likeSlice'
import favoriteReducer from './slices/favoriteSlice'
import houseReducer from './slices/houseSlice'

// 创建并配置store实例
const store = configureStore({
  reducer: {
    user: userReducer, // 用户相关状态管理
    like: likeReducer, // 点赞状态管理
    favorite: favoriteReducer, // 收藏状态管理
    house: houseReducer, // 房源数据管理
  },
  // 开发工具配置
  devTools: process.env.NODE_ENV !== 'production'
})

// 导出store实例
export default store

// 导出RootState类型（用于TypeScript，这里是注释）
// export type RootState = ReturnType<typeof store.getState>

// 导出AppDispatch类型（用于TypeScript，这里是注释）
// export type AppDispatch = typeof store.dispatch
