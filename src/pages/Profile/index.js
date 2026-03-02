// 个人中心页面组件
import { Card, Descriptions, Avatar, Button, Empty } from 'antd'
import { UserOutlined, EnvironmentOutlined, StarFilled } from '@ant-design/icons'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { selectFavoriteHouseIds } from '@/store/slices/favoriteSlice'
import { selectHouseList } from '@/store/slices/houseSlice'
import './index.scss'

const Profile = () => {
  const navigate = useNavigate()
  // 从Redux获取用户信息
  const { userInfo } = useSelector((state) => state.user)
  // 获取当前用户已收藏的房源列表
  const favoriteIds = useSelector(selectFavoriteHouseIds)
  const houseList = useSelector(selectHouseList) // 从Redux获取房源列表
  const favoriteHouses = houseList.filter(h => favoriteIds.includes(h.id))

  return (
    <div className="profile">
      <Card className="profile-card">
        {/* 用户头像区域 */}
        <div className="profile-avatar">
          <Avatar size={80} icon={<UserOutlined />} />
          <h2>{userInfo?.account || '未登录'}</h2>
        </div>
        {/* 用户信息区域 */}
        <Descriptions title="账号信息" column={1} bordered>
          <Descriptions.Item label="账号">
            {userInfo?.account || '-'}
          </Descriptions.Item>
        </Descriptions>

        {/* 收藏房源列表 */}
        <div className="profile-favorites">
          <h3><StarFilled style={{ color: '#faad14', marginRight: 8 }} />我的收藏 ({favoriteHouses.length})</h3>
          {favoriteHouses.length > 0 ? (
            <div className="favorites-list">
              {favoriteHouses.map(house => (
                <div
                  key={house.id}
                  className="favorite-card"
                  onClick={() => navigate(`/house-detail/${house.id}`)}
                >
                  <img className="favorite-card-img" src={house.img} alt={house.title} />
                  <div className="favorite-card-info">
                    <div className="favorite-card-title">{house.title}</div>
                    <div className="favorite-card-price">¥{house.price}<span>/月</span></div>
                    <div className="favorite-card-meta">{house.area}㎡ · {house.roomType} · {house.district}</div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <Empty description="暂无收藏房源" />
          )}
        </div>
      </Card>
      {/* 右下角返回地图按钮 */}
      <Button
        className="profile-back-btn"
        type="primary"
        shape="round"
        icon={<EnvironmentOutlined />}
        onClick={() => navigate('/')}
      >
        返回地图
      </Button>
    </div>
  )
}

export default Profile
