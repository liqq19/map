// 房源详情页面组件
import { Card, Descriptions, Tag, Button, Image, Table, message } from 'antd'
import { EnvironmentOutlined, HomeOutlined, ArrowLeftOutlined, HeartOutlined, HeartFilled, StarOutlined, StarFilled } from '@ant-design/icons'
import { useParams, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { selectHouseList } from '@/store/slices/houseSlice'
import { toggleLike, toggleLikeAsync, selectLikeInfo } from '@/store/slices/likeSlice'
import { toggleFavoriteAsync, selectFavoriteInfo } from '@/store/slices/favoriteSlice'
import './index.scss'

const HouseDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const houseId = Number(id)
  const { token } = useSelector((state) => state.user) // 登录状态
  const likeInfo = useSelector(state => selectLikeInfo(state, houseId)) // 点赞信息
  const favInfo = useSelector(state => selectFavoriteInfo(state, houseId)) // 收藏信息
  
  const houseList = useSelector(selectHouseList) // 从Redux获取房源列表
  // 根据路由参数id查找对应房源数据
  const house = houseList.find(h => h.id === houseId)

  // 房源不存在时的提示
  if (!house) {
    return (
      <div className="house-detail">
        <Card>
          <p>房源信息不存在</p>
          <Button type="primary" onClick={() => navigate('/')}>返回首页</Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="house-detail">
      {/* 返回按钮 */}
      <Button
        className="house-detail-back"
        type="link"
        icon={<ArrowLeftOutlined />}
        onClick={() => navigate('/')}
      >
        返回地图
      </Button>

      {/* 房源图片 */}
      <Card className="house-detail-img-card">
        <Image
          src={house.img}
          alt={house.title}
          width="100%"
          height={300}
          style={{ objectFit: 'cover', borderRadius: 8 }}
        />
      </Card>

      {/* 房源基本信息 */}
      <Card className="house-detail-info" title={house.title}>
        <div className="house-detail-price">
          <span className="price-num">{house.price}</span>
          <span className="price-unit">元/月</span>
          {/* 点赞按钮（类似抖音：爱心+点赞量） */}
          <span
            className={`like-btn like-btn-detail ${likeInfo.liked ? 'liked' : ''}`}
            onClick={() => token ? dispatch(toggleLikeAsync(house.id)) : dispatch(toggleLike(house.id))}
          >
            {likeInfo.liked
              ? <HeartFilled className="like-icon" /> // 已点赞：红色实心
              : <HeartOutlined className="like-icon" /> // 未点赞：空心
            }
            <span className="like-count">{likeInfo.count}</span>
          </span>
          {/* 收藏按钮（黄色星形+收藏量，需登录） */}
          <span
            className={`fav-btn fav-btn-detail ${favInfo.favorited ? 'favorited' : ''}`}
            onClick={() => {
              if (!token) {
                message.warning('请先登录后再收藏') // 未登录提醒
                return
              }
              dispatch(toggleFavoriteAsync(house.id))
            }}
          >
            {favInfo.favorited
              ? <StarFilled className="fav-icon" /> // 已收藏：黄色实心星
              : <StarOutlined className="fav-icon" /> // 未收藏：空心星
            }
            <span className="fav-count">{favInfo.count}</span>
          </span>
        </div>

        <div className="house-detail-tags">
          <Tag icon={<HomeOutlined />} color="blue">{house.roomType}</Tag>
          <Tag>{house.area}㎡</Tag>
          <Tag icon={<EnvironmentOutlined />} color="green">{house.district}</Tag>
        </div>

        <Descriptions column={1} bordered style={{ marginTop: 16 }}>
          <Descriptions.Item label="户型">{house.roomType}</Descriptions.Item>
          <Descriptions.Item label="面积">{house.area}㎡</Descriptions.Item>
          <Descriptions.Item label="区域">{house.district}</Descriptions.Item>
          <Descriptions.Item label="描述">{house.desc}</Descriptions.Item>
        </Descriptions>
      </Card>

      {/* 同区房源列表 */}
      <Card
        className="house-detail-nearby"
        title={`${house.district}其他房源`}
        style={{ marginTop: 16 }}
      >
        <Table
          dataSource={houseList.filter(h => h.district === house.district && h.id !== house.id)}
          rowKey="id"
          pagination={false}
          size="small"
          onRow={(record) => ({
            onClick: () => navigate(`/house-detail/${record.id}`), // 点击行跳转对应房源详情
            style: { cursor: 'pointer' },
          })}
          columns={[
            {
              title: '图片', // 房源图片列
              dataIndex: 'img',
              key: 'img',
              width: 100,
              render: (img, record) => (
                <img
                  src={img}
                  alt={record.title}
                  className="nearby-house-img"
                />
              ),
            },
            {
              title: '房源', // 标题+描述
              dataIndex: 'title',
              key: 'title',
              render: (title, record) => (
                <div>
                  <div className="nearby-house-title">{title}</div>
                  <div className="nearby-house-desc">{record.desc}</div>
                </div>
              ),
            },
            {
              title: '户型', // 户型
              dataIndex: 'roomType',
              key: 'roomType',
              width: 80,
            },
            {
              title: '面积', // 面积
              dataIndex: 'area',
              key: 'area',
              width: 70,
              render: (area) => `${area}㎡`,
            },
            {
              title: '价格', // 价格
              dataIndex: 'price',
              key: 'price',
              width: 100,
              render: (price) => (
                <span className="nearby-house-price">¥{price}/月</span>
              ),
            },
          ]}
        />
      </Card>
    </div>
  )
}

export default HouseDetail
