// 用户相关的Redux slice - 管理用户状态和token
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { getToken, setToken, removeToken } from '@/utils'
import { loginAPI, getUserInfoAPI } from '@/apis/user'

// 异步登录action - 获取token
export const loginAsync = createAsyncThunk(
  'user/loginAsync',
  async ({ account, password }, { rejectWithValue }) => {
    try {
      // 发送登录请求（真实API）
      const response = await loginAPI(account, password)
      return response.data // 返回 { userInfo, token }
    } catch (error) {
      // 返回后端错误信息（优先使用后端返回的message）
      const msg = error.response?.data?.message || error.message
      return rejectWithValue(msg)
    }
  }
)

// 异步获取用户信息action - 根据token获取用户信息
export const fetchUserInfoAsync = createAsyncThunk(
  'user/fetchUserInfo',
  async (_, { getState, rejectWithValue }) => {
    try {
      // 根据token获取用户信息（真实API，token由请求拦截器自动注入）
      const response = await getUserInfoAPI()
      return response.data // 返回 { id, account, favoriteHouseIds }
    } catch (error) {
      // token无效时清除本地存储
      removeToken()
      return rejectWithValue(error.message)
    }
  }
)

// 用户slice
const userSlice = createSlice({
  name: 'user',
  initialState: {
    token: getToken() || '', // 使用token工具函数获取token
    userInfo: null, // 用户信息
    loading: false, // 登录加载状态
    error: null // 错误信息
  },
  reducers: {
    // 同步修改token状态
    setTokenState: (state, action) => {
      state.token = action.payload
      // 使用token工具函数存储到本地存储
      setToken(action.payload)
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
      // 使用token工具函数清除本地存储
      removeToken()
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
        // 使用token工具函数存储到本地存储
        setToken(action.payload.token)
      })
      // 登录失败
      .addCase(loginAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // 获取用户信息成功
      .addCase(fetchUserInfoAsync.fulfilled, (state, action) => {
        state.userInfo = action.payload
      })
      // 获取用户信息失败（token无效）
      .addCase(fetchUserInfoAsync.rejected, (state) => {
        state.token = ''
        state.userInfo = null
      })
  }
})

// 导出action creators
export const { setTokenState, setUserInfo, clearUser, clearError } = userSlice.actions

// 导出reducer
export default userSlice.reducer
