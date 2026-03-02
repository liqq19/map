// Layout布局组件 - 提供应用的基础布局结构
import { Layout as AntLayout, Button, Modal, message, Select } from 'antd'
import { LogoutOutlined, UserOutlined, FilterOutlined, MenuFoldOutlined, MenuUnfoldOutlined, HomeOutlined } from '@ant-design/icons'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { clearUser, fetchUserInfoAsync } from '@/store/userSlice'
import HouseCard from '@/pages/HouseDetail/components/HouseCard'
import MapContainer from '@/components/MapContainer'
import { toggleLike as toggleLikeAction, selectLikeInfo } from '@/store/slices/likeSlice'
import { fetchHousesAsync, selectHouseList } from '@/store/slices/houseSlice'
import { useEffect, useState, useCallback, useRef } from 'react'
import store from '@/store'
import './index.scss'

const { Header, Content, Sider } = AntLayout

// 价格范围映射表（提到组件外部避免每次渲染重建）
const PRICE_RANGE_MAP = {
  '全部': [0, Infinity],
  '3000元以下': [0, 3000],
  '3000-5000元': [3000, 5000],
  '5000-8000元': [5000, 8000],
  '8000-10000元': [8000, 10000],
  '10000-15000元': [10000, 15000],
  '15000元以上': [15000, Infinity],
}

const Layout = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const location = useLocation()
  
  // 从Redux获取用户信息和房源列表
  const { userInfo, token } = useSelector((state) => state.user)
  const houseList = useSelector(selectHouseList)
  // Redux版点赞状态：包装函数供 MapContainer 通过props使用
  const toggleLike = useCallback((houseId) => {
    dispatch(toggleLikeAction(houseId))
  }, [dispatch])
  const getLikeInfo = useCallback((houseId) => {
    return selectLikeInfo(store.getState(), houseId)
  }, [])
  
  // 有token但无userInfo时自动获取用户信息（刷新页面恢复登录状态）
  useEffect(() => {
    if (token && !userInfo) {
      dispatch(fetchUserInfoAsync())
    }
  }, [token, userInfo, dispatch])

  // 应用启动时从后端API获取房源列表（同时初始化点赞/收藏状态）
  const housesLoadedRef = useRef(false)
  useEffect(() => {
    if (!housesLoadedRef.current) {
      housesLoadedRef.current = true
      dispatch(fetchHousesAsync())
    }
  }, [dispatch])
  
  // 判断是否在子路由页面（非首页时显示Outlet铺满）
  const isSubRoute = location.pathname !== '/'
  
  // 侧边栏收缩状态（默认展开）
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  // 筛选弹窗状态
  const [filterVisible, setFilterVisible] = useState(false)
  // 地区筛选条件（当前已应用的）
  const [district, setDistrict] = useState('全部')
  // 地区筛选条件（弹窗中临时的）
  const [tempDistrict, setTempDistrict] = useState('全部')
  // 室厅筛选条件（当前已应用的）
  const [roomType, setRoomType] = useState('全部')
  // 室厅筛选条件（弹窗中临时的）
  const [tempRoomType, setTempRoomType] = useState('全部')
  // 价格筛选条件（当前已应用的）
  const [priceRange, setPriceRange] = useState('全部')
  // 价格筛选条件（弹窗中临时的）
  const [tempPriceRange, setTempPriceRange] = useState('全部')
  
  // 根据地区、室厅和价格筛选过滤房源列表
  const filteredList = houseList.filter(h => {
    const districtMatch = district === '全部' || h.district === district
    const roomTypeMatch = roomType === '全部' || h.roomType === roomType
    const [minPrice, maxPrice] = PRICE_RANGE_MAP[priceRange]
    const priceMatch = h.price >= minPrice && h.price <= maxPrice
    return districtMatch && roomTypeMatch && priceMatch
  })
  
  // 打开筛选弹窗
  const openFilter = () => {
    setTempDistrict(district)
    setTempRoomType(roomType)
    setTempPriceRange(priceRange)
    setFilterVisible(true)
  }
  
  // 应用筛选
  const applyFilter = () => {
    setDistrict(tempDistrict)
    setRoomType(tempRoomType)
    setPriceRange(tempPriceRange)
    setFilterVisible(false)
  }
  
  // 重置筛选
  const resetFilter = () => {
    setTempDistrict('全部')
    setTempRoomType('全部')
    setTempPriceRange('全部')
  }
  
  // 点击房源卡片跳转详情（缓存引用避免子组件重渲染）
  const handleHouseClick = useCallback((h) => {
    navigate(`/house-detail/${h.id}`)
  }, [navigate])
  
  // 跳转到登录页
  const goToLogin = () => {
    navigate('/login')
  }
  
  // 跳转到个人中心
  const goToProfile = () => {
    navigate('/profile')
  }
  
  // 退出登录
  const handleLogout = () => {
    Modal.confirm({
      title: '退出登录',
      content: '确认要退出登录吗？',
      okText: '确认',
      cancelText: '取消',
      onOk: () => {
        // 清除Redux中的用户信息和token
        dispatch(clearUser())
        message.success('已退出登录')
        // 返回房源地图首页
        navigate('/')
      }
    })
  }

  return (
    <AntLayout className="layout">
      {/* 顶部导航 */}
      <Header className="layout-header">
        <div className="header-left" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          <span className="header-logo"><HomeOutlined /></span>
          <h1>House</h1>
        </div>
        <div className="header-right">
          {userInfo ? (
            // 已登录：显示用户账户和退出按钮
            <>
              <Button 
                type="text" 
                icon={<UserOutlined />}
                onClick={goToProfile}
                style={{ color: '#333' }}
              >
                {userInfo.account}
              </Button>
              <Button 
                type="text" 
                icon={<LogoutOutlined />}
                onClick={handleLogout}
                style={{ color: '#333', marginLeft: '10px' }}
              >
                退出
              </Button>
            </>
          ) : (
            // 未登录：显示登录按钮
            <Button type="primary" onClick={goToLogin}>
              登录
            </Button>
          )}
        </div>
      </Header>
      
      {/* 主内容区域 */}
      <AntLayout className="layout-body">
        {isSubRoute ? (
          // 子路由页面铺满整个主体区域
          <Content className="layout-content">
            <Outlet />
          </Content>
        ) : (
          // 首页显示地图和房源信息
          <>
            {/* 左侧地图区域 */}
            <Content className="layout-map">
              {/* 高德地图 - 标记筛选后的房源点 */}
              <MapContainer markers={filteredList} onCardClick={handleHouseClick} toggleLike={toggleLike} getLikeInfo={getLikeInfo} />
            </Content>
            
            {/* 侧边栏收缩/展开按钮 */}
            <div
              className="sidebar-toggle"
              style={{ right: sidebarCollapsed ? 0 : 400 }}
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            >
              {sidebarCollapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            </div>

            {/* 右侧房源信息区域 */}
            <Sider
              className={`layout-sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}
              width={400}
            >
              <div className="sidebar-header">
                <span>房源列表</span>
                <Button
                  type="text"
                  icon={<FilterOutlined />}
                  onClick={openFilter}
                >
                  筛选
                </Button>
              </div>
              <div className="sidebar-list">
                {filteredList.map(house => (
                  <HouseCard
                    key={house.id}
                    house={house}
                    onClick={handleHouseClick}
                  />
                ))}
                {filteredList.length === 0 && (
                  <div className="sidebar-empty">暂无符合条件的房源</div>
                )}
              </div>
              
              {/* 筛选弹窗 */}
              <Modal
                title="房源筛选"
                open={filterVisible}
                onCancel={() => setFilterVisible(false)}
                maskClosable={true}
                centered
                className="filter-modal"
                footer={
                  <div className="filter-modal-footer">
                    <Button onClick={resetFilter}>重置</Button>
                    <Button type="primary" onClick={applyFilter}>应用</Button>
                  </div>
                }
              >
                <div className="filter-item">
                  <div className="filter-label">地区</div>
                  <Select
                    value={tempDistrict}
                    onChange={(val) => setTempDistrict(val)}
                    style={{ width: '100%' }}
                    options={[
                      { value: '全部', label: '全部' },
                      { value: '福田区', label: '福田区' },
                      { value: '南山区', label: '南山区' },
                      { value: '宝安区', label: '宝安区' },
                      { value: '龙华区', label: '龙华区' },
                      { value: '罗湖区', label: '罗湖区' },
                      { value: '龙岗区', label: '龙岗区' },
                      { value: '光明区', label: '光明区' },
                      { value: '盐田区', label: '盐田区' },
                    ]}
                  />
                </div>
                <div className="filter-item">
                  <div className="filter-label">室厅</div>
                  <Select
                    value={tempRoomType}
                    onChange={(val) => setTempRoomType(val)}
                    style={{ width: '100%' }}
                    options={[
                      { value: '全部', label: '全部' },
                      { value: '1室0厅', label: '1室0厅' },
                      { value: '1室1厅', label: '1室1厅' },
                      { value: '2室1厅', label: '2室1厅' },
                      { value: '2室2厅', label: '2室2厅' },
                      { value: '3室1厅', label: '3室1厅' },
                      { value: '3室2厅', label: '3室2厅' },
                      { value: '4室2厅', label: '4室2厅' },
                    ]}
                  />
                </div>
                <div className="filter-item">
                  <div className="filter-label">价格范围</div>
                  <Select
                    value={tempPriceRange}
                    onChange={(val) => setTempPriceRange(val)}
                    style={{ width: '100%' }}
                    options={[
                      { value: '全部', label: '全部' },
                      { value: '3000元以下', label: '3000元以下' },
                      { value: '3000-5000元', label: '3000-5000元' },
                      { value: '5000-8000元', label: '5000-8000元' },
                      { value: '8000-10000元', label: '8000-10000元' },
                      { value: '10000-15000元', label: '10000-15000元' },
                      { value: '15000元以上', label: '15000元以上' },
                    ]}
                  />
                </div>
              </Modal>
            </Sider>
          </>
        )}
      </AntLayout>
    </AntLayout>
  )
}

export default Layout
