// 房源数据状态管理 - 从后端API获取房源列表
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { getHousesAPI } from '@/apis/house'

// 异步获取房源列表
export const fetchHousesAsync = createAsyncThunk(
  'house/fetchHouses',
  async (_, { rejectWithValue }) => {
    try {
      const response = await getHousesAPI()
      return response.data // 返回房源数组
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const houseSlice = createSlice({
  name: 'house',
  initialState: {
    list: [],        // 房源列表
    loading: false,  // 加载状态
    loaded: false,   // 是否已加载过
  },
  reducers: {
    // 更新单条房源的点赞/收藏数据
    updateHouseStats: (state, action) => {
      const { houseId, field, count } = action.payload // field: 'likes' 或 'favorites'
      const house = state.list.find(h => h.id === houseId)
      if (house) {
        house[field] = count
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHousesAsync.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchHousesAsync.fulfilled, (state, action) => {
        state.loading = false
        state.loaded = true
        state.list = action.payload
      })
      .addCase(fetchHousesAsync.rejected, (state) => {
        state.loading = false
      })
  },
})

export const { updateHouseStats } = houseSlice.actions

// 选择器：获取房源列表
export const selectHouseList = (state) => state.house.list

// 选择器：根据ID获取单个房源
export const selectHouseById = (state, id) => state.house.list.find(h => h.id === Number(id))

export default houseSlice.reducer
