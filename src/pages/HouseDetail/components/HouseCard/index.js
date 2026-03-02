// 房源卡片组件 - 通用房源信息展示卡片
import { memo } from 'react'
import { Card, Tag } from 'antd'
import { EnvironmentOutlined, HomeOutlined, HeartOutlined, HeartFilled } from '@ant-design/icons'
import { useSelector, useDispatch } from 'react-redux'
import { toggleLike, selectLikeInfo } from '@/store/slices/likeSlice'
import './index.scss'

const HouseCard = memo(({ house, onClick }) => {
  const { title, price, area, roomType, district, img, desc, id } = house
  const dispatch = useDispatch()
  const { liked } = useSelector(state => selectLikeInfo(state, id)) // 当前房源点赞状态

  return (
    <Card
      className="house-card"
      hoverable
      onClick={() => onClick && onClick(house)}
      cover={
        <img
          alt={title}
          src={img}
          className="house-card-img"
          loading="lazy"
        />
      }
    >
      {/* 房源标题 */}
      <div className="house-card-title">{title}</div>
      
      {/* 价格信息 */}
      <div className="house-card-price">
        <span className="price-num">{price}</span>
        <span className="price-unit">元/月</span>
        {/* 点赞按钮（不显示点赞量） */}
        <span
          className={`like-btn-card ${liked ? 'liked' : ''}`}
          onClick={(e) => { e.stopPropagation(); dispatch(toggleLike(id)) }}
        >
          {liked ? <HeartFilled /> : <HeartOutlined />}
        </span>
      </div>
      
      {/* 房源标签 */}
      <div className="house-card-tags">
        <Tag icon={<HomeOutlined />} color="blue">{roomType}</Tag>
        <Tag>{area}㎡</Tag>
        <Tag icon={<EnvironmentOutlined />} color="green">{district}</Tag>
      </div>
      
      {/* 房源描述 */}
      <div className="house-card-desc">{desc}</div>
    </Card>
  )
})

export default HouseCard
