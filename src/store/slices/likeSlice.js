// 点赞状态管理 - Redux Toolkit版
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { toggleLikeAPI } from '@/apis/house'
import { fetchHousesAsync } from './houseSlice'

// 异步切换点赞状态（调用后端API）
export const toggleLikeAsync = createAsyncThunk(
  'like/toggleLike',
  async (houseId, { rejectWithValue }) => {
    try {
      const response = await toggleLikeAPI(houseId)
      return { houseId, ...response.data } // { houseId, liked, count }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || '点赞失败')
    }
  }
)

const likeSlice = createSlice({
  name: 'like',
  initialState: {
    likeData: {}, // 格式：{ houseId: { count: 点赞量, liked: 是否已点赞 } }
  },
  reducers: {
    // 本地切换点赞状态（乐观更新，供未登录时使用）
    toggleLike: (state, action) => {
      const houseId = action.payload
      const item = state.likeData[houseId] || { count: 0, liked: false }
      state.likeData[houseId] = {
        count: item.liked ? item.count - 1 : item.count + 1,
        liked: !item.liked,
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // 从房源列表API获取数据后初始化点赞状态
      .addCase(fetchHousesAsync.fulfilled, (state, action) => {
        const data = {}
        action.payload.forEach(h => {
          data[h.id] = { count: h.likes || 0, liked: !!h.liked }
        })
        state.likeData = data
      })
      // API切换点赞成功后更新本地状态
      .addCase(toggleLikeAsync.fulfilled, (state, action) => {
        const { houseId, liked, count } = action.payload
        state.likeData[houseId] = { count, liked }
      })
  },
})

// 导出action
export const { toggleLike } = likeSlice.actions

// 选择器：获取指定房源的点赞信息
export const selectLikeInfo = (state, houseId) => {
  return state.like.likeData[houseId] || { count: 0, liked: false }
}

// 导出reducer
export default likeSlice.reducer
