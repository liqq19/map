// 高德地图容器组件 - 封装地图初始化和标记点渲染
import { useEffect, useRef, useState } from 'react'
import AMapLoader from '@amap/amap-jsapi-loader'
import './index.scss'

// 高德地图Key
const AMAP_KEY = '127038f982d099957cccdb91ec585da1'

// 模块级缓存（切换页面时不销毁，避免重新加载）
let cachedMap = null // 缓存地图实例
let cachedAMap = null // 缓存AMap构造器
let cachedMarkers = [] // 缓存当前标记点实例
let cachedMapDom = null // 缓存地图渲染的DOM节点
let cachedSatelliteLayer = null // 缓存卫星图层实例

const MapContainer = ({ markers = [], onCardClick, toggleLike, getLikeInfo }) => {
  const wrapperRef = useRef(null) // 外层容器引用
  const [mapType, setMapType] = useState('standard') // 地图类型：standard标准 / satellite卫星
  // 用ref保存最新props，解决地图SDK异步加载完成时闭包捕获旧值的时序竞态问题
  const latestPropsRef = useRef({ markers, onCardClick, toggleLike, getLikeInfo })
  latestPropsRef.current = { markers, onCardClick, toggleLike, getLikeInfo }

  // 初始化或复用地图
  useEffect(() => {
    if (cachedMap && cachedAMap && cachedMapDom) {
      // 已有缓存：将地图DOM节点移动到当前容器中（零开销复用）
      wrapperRef.current.appendChild(cachedMapDom)
      const p = latestPropsRef.current
      updateMarkers(p.markers, p.onCardClick, { toggleLike: p.toggleLike, getLikeInfo: p.getLikeInfo })
      return
    }

    // 首次加载：创建地图DOM和实例
    const mapDom = document.createElement('div') // 创建地图渲染用的div
    mapDom.style.width = '100%'
    mapDom.style.height = '100%'
    wrapperRef.current.appendChild(mapDom) // 挂载到容器
    cachedMapDom = mapDom // 缓存DOM节点

    AMapLoader.load({
      key: AMAP_KEY,
      version: '2.0',
      plugins: ['AMap.Marker'], // 加载标记点插件
    })
      .then((AMap) => {
        cachedAMap = AMap // 缓存AMap构造器

        // 创建地图实例，默认定位深圳（精简配置，关闭不必要的图层和功能）
        const map = new AMap.Map(mapDom, {
          zoom: 11, // 缩放级别
          center: [114.0579, 22.5431], // 深圳中心经纬度
          viewMode: '2D', // 2D视图（比3D轻量）
          features: ['bg', 'road', 'point'], // 保留背景、道路和地点标注，关闭建筑(building)
          showBuildingBlock: false, // 关闭3D建筑
          showLabel: true, // 保留地图标注文字（地名、商店、地铁站等）
          jogEnable: false, // 关闭缓动动画，减少GPU开销
          animateEnable: false, // 关闭动画效果
          isHotspot: false, // 关闭热点区域点击
          defaultCursor: 'grab', // 鼠标默认显示手掌
        })

        // 拖拽时切换为抓取样式
        map.on('dragstart', () => { mapDom.style.cursor = 'grabbing' })
        map.on('dragend', () => { mapDom.style.cursor = 'grab' })
        cachedMap = map // 缓存地图实例

        // 地图加载完成后，使用最新props添加标记点（通过ref获取，避免闭包捕获旧值）
        const p = latestPropsRef.current
        updateMarkers(p.markers, p.onCardClick, { toggleLike: p.toggleLike, getLikeInfo: p.getLikeInfo })
      })
      .catch((e) => {
        console.error('地图加载失败:', e)
      })

    // 组件卸载时不销毁地图DOM和实例，保持缓存
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // markers变化时更新标记点（筛选同步）
  useEffect(() => {
    if (cachedMap && cachedAMap) {
      updateMarkers(markers, onCardClick, { toggleLike, getLikeInfo })
    }
  }, [markers, onCardClick, toggleLike, getLikeInfo])

  // 切换标准/卫星地图
  const toggleMapType = () => {
    if (!cachedMap || !cachedAMap) return
    if (mapType === 'standard') {
      // 切换到卫星地图
      if (!cachedSatelliteLayer) {
        cachedSatelliteLayer = new cachedAMap.TileLayer.Satellite() // 创建卫星图层
      }
      cachedMap.addLayer(cachedSatelliteLayer) // 添加卫星图层
      setMapType('satellite')
    } else {
      // 切换回标准地图
      if (cachedSatelliteLayer) {
        cachedMap.removeLayer(cachedSatelliteLayer) // 移除卫星图层
      }
      setMapType('standard')
    }
  }

  // 放大地图
  const zoomIn = () => {
    if (cachedMap) cachedMap.zoomIn()
  }

  // 缩小地图
  const zoomOut = () => {
    if (cachedMap) cachedMap.zoomOut()
  }

  return (
    <div ref={wrapperRef} className="map-container">
      {/* 左上角：标准/卫星地图切换按钮 */}
      <div className="map-control map-control-left">
        <button
          className={`map-btn ${mapType === 'standard' ? 'active' : ''}`}
          onClick={() => { if (mapType !== 'standard') toggleMapType() }}
        >
          标准地图
        </button>
        <button
          className={`map-btn ${mapType === 'satellite' ? 'active' : ''}`}
          onClick={() => { if (mapType !== 'satellite') toggleMapType() }}
        >
          卫星地图
        </button>
      </div>

      {/* 右上角：缩放按钮 */}
      <div className="map-control map-control-right">
        <button className="map-btn zoom-btn" onClick={zoomIn}>+</button>
        <button className="map-btn zoom-btn" onClick={zoomOut}>−</button>
      </div>
    </div>
  )
}

/**
 * 生成房源卡片HTML字符串
 * @param {Object} item - 单条房源数据
 * @returns {string} 卡片HTML
 */
function createCardContent(item, liked, likeCount) {
  // 点赞量>400视为爆火房源
  const isHot = likeCount > 400
  return `
    <div class="map-house-card ${isHot ? 'map-house-hot' : ''}" data-house-id="${item.id}">
      ${isHot ? `
        <div class="map-house-hearts">
          <span class="float-heart">♥</span>
          <span class="float-heart">♥</span>
          <span class="float-heart">♥</span>
          <span class="float-heart">♥</span>
        </div>
        <span class="map-house-hot-tag">🔥热门</span>
      ` : ''}
      <div class="map-house-title">${item.title}</div>
      <div class="map-house-price">
        <span>¥${item.price}<span class="map-house-unit">/月</span></span>
        <span class="map-house-like ${liked ? 'liked' : ''}" data-like-id="${item.id}">♥</span>
      </div>
      <div class="map-house-info">${item.area}㎡ · ${item.roomType} · ${item.district}</div>
      <div class="map-house-arrow"></div>
    </div>
  `
}

/**
 * 更新地图上的标记点：清除旧标记，添加新的房源卡片标记
 * @param {Array} markers - 房源数据数组
 */
function updateMarkers(markers, onCardClick, likeHandlers = {}) {
  if (!cachedMap || !cachedAMap) return
  const { toggleLike, getLikeInfo } = likeHandlers

  // 清除旧标记点
  cachedMarkers.forEach(m => cachedMap.remove(m))
  cachedMarkers = []

  // 添加新的自定义卡片标记点
  markers.forEach((item) => {
    const likeInfo = getLikeInfo ? getLikeInfo(item.id) : { liked: false, count: 0 } // 获取点赞信息
    const marker = new cachedAMap.Marker({
      position: [item.lng, item.lat], // 高德地图使用 [经度, 纬度]
      content: createCardContent(item, likeInfo.liked, likeInfo.count), // 自定义HTML卡片内容（替代默认图标）
      offset: new cachedAMap.Pixel(-100, -95), // 偏移量，使箭头尖端对准坐标点（卡片宽度200px，水平居中约-100）
      map: cachedMap, // 添加到地图实例
    })

    // 点击卡片跳转到房源详情页
    marker.on('click', (e) => {
      // 如果点击的是点赞按钮，不跳转
      const target = e.originEvent?.target
      if (target && target.classList?.contains('map-house-like')) {
        return // 点赞按钮点击由下方事件处理
      }
      if (onCardClick) onCardClick(item)
    })

    cachedMarkers.push(marker) // 保存标记点引用，便于后续清除
  })

  // 事件委托：在地图容器上监听点赞按钮点击
  if (cachedMapDom && toggleLike) {
    cachedMapDom.onclick = (e) => {
      const likeBtn = e.target.closest('.map-house-like') // 查找点赞按钮
      if (likeBtn) {
        e.stopPropagation() // 阻止冒泡，避免触发卡片跳转
        const houseId = Number(likeBtn.dataset.likeId) // 获取房源ID
        toggleLike(houseId) // 切换点赞状态
        // 切换CSS类名更新视觉状态
        likeBtn.classList.toggle('liked')
      }
    }
  }
}

export default MapContainer
