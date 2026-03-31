// 房源相关API接口
import request from '@/utils/request'

// 获取房源列表
export const getHousesAPI = () => request.get('/houses') // api

// 切换点赞状态
export const toggleLikeAPI = (houseId) => request.post(`/houses/${houseId}/like`) // api

// 切换收藏状态
export const toggleFavoriteAPI = (houseId) => request.post(`/houses/${houseId}/favorite`) // api
