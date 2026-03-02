// 收藏状态管理 - Redux Toolkit版
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { toggleFavoriteAPI } from '@/apis/house'
import { fetchHousesAsync } from './houseSlice'

// 异步切换收藏状态（调用后端API）
export const toggleFavoriteAsync = createAsyncThunk(
  'favorite/toggleFavorite',
  async (houseId, { rejectWithValue }) => {
    try {
      const response = await toggleFavoriteAPI(houseId)
      return { houseId, ...response.data } // { houseId, favorited, count }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || '收藏失败')
    }
  }
)

const favoriteSlice = createSlice({
  name: 'favorite',
  initialState: {
    favoriteData: {}, // 格式：{ houseId: { count: 收藏量, favorited: 是否已收藏 } }
  },
  reducers: {
    // 本地切换收藏状态（乐观更新，供未登录时使用）
    toggleFavorite: (state, action) => {
      const houseId = action.payload
      const item = state.favoriteData[houseId] || { count: 0, favorited: false }
      state.favoriteData[houseId] = {
        count: item.favorited ? item.count - 1 : item.count + 1,
        favorited: !item.favorited,
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // 从房源列表API获取数据后初始化收藏状态
      .addCase(fetchHousesAsync.fulfilled, (state, action) => {
        const data = {}
        action.payload.forEach(h => {
          data[h.id] = { count: h.favorites || 0, favorited: !!h.favorited }
        })
        state.favoriteData = data
      })
      // API切换收藏成功后更新本地状态
      .addCase(toggleFavoriteAsync.fulfilled, (state, action) => {
        const { houseId, favorited, count } = action.payload
        state.favoriteData[houseId] = { count, favorited }
      })
  },
})

// 导出actions
export const { toggleFavorite } = favoriteSlice.actions

// 选择器：获取指定房源的收藏信息
export const selectFavoriteInfo = (state, houseId) => {
  return state.favorite.favoriteData[houseId] || { count: 0, favorited: false }
}

// 选择器：获取当前用户所有已收藏的房源ID列表
export const selectFavoriteHouseIds = (state) => {
  return Object.keys(state.favorite.favoriteData)
    .filter(id => state.favorite.favoriteData[id].favorited)
    .map(Number)
}

// 导出reducer
export default favoriteSlice.reducer
