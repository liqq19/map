// 房源相关API接口
import request from '@/utils/request'

// 获取房源列表
export const getHousesAPI = () => request.get('/api/houses')

// 切换点赞状态
export const toggleLikeAPI = (houseId) => request.post(`/api/houses/${houseId}/like`)

// 切换收藏状态
export const toggleFavoriteAPI = (houseId) => request.post(`/api/houses/${houseId}/favorite`)
