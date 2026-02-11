// 用户相关的Redux slice - 管理用户状态和token
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { mockLogin } from '@/utils'

// 异步登录action - 获取token
export const loginAsync = createAsyncThunk(
  'user/loginAsync',
  async ({ account, password }, { rejectWithValue }) => {
    try {
      // 发送登录请求
      const response = await mockLogin(account, password)
      return response.data // 返回 { userInfo, token }
    } catch (error) {
      // 返回错误信息
      return rejectWithValue(error.message)
    }
  }
)

// 用户slice
const userSlice = createSlice({
  name: 'user',
  initialState: {
    token: localStorage.getItem('token') || '', // 从本地存储获取token
    userInfo: null, // 用户信息
    loading: false, // 登录加载状态
    error: null // 错误信息
  },
  reducers: {
    // 同步修改token
    setToken: (state, action) => {
      state.token = action.payload
      // 同时存储到本地存储
      if (action.payload) {
        localStorage.setItem('token', action.payload)
      } else {
        localStorage.removeItem('token')
      }
    },
    // 同步修改用户信息
    setUserInfo: (state, action) => {
      state.userInfo = action.payload
    },
    // 清除用户状态（登出）
    clearUser: (state) => {
      state.token = ''
      state.userInfo = null
      state.error = null
      // 清除本地存储
      localStorage.removeItem('token')
    },
    // 清除错误信息
    clearError: (state) => {
      state.error = null
    }
  },
  extraReducers: (builder) => {
    builder
      // 登录开始
      .addCase(loginAsync.pending, (state) => {
        state.loading = true
        state.error = null
      })
      // 登录成功
      .addCase(loginAsync.fulfilled, (state, action) => {
        state.loading = false
        state.token = action.payload.token
        state.userInfo = action.payload.userInfo
        // 存储token到本地存储
        localStorage.setItem('token', action.payload.token)
      })
      // 登录失败
      .addCase(loginAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  }
})

// 导出action creators
export const { setToken, setUserInfo, clearUser, clearError } = userSlice.actions

// 导出reducer
export default userSlice.reducer
