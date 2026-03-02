// 种子数据脚本 - 初始化数据库中的用户和房源数据
const { initDB, queryRun, queryAll } = require('./db')
const bcrypt = require('bcryptjs')

async function seed() {
  await initDB() // 异步初始化数据库
  console.log('开始插入种子数据...')

  // 清空旧数据（按外键依赖顺序删除）
  queryRun('DELETE FROM user_favorites')
  queryRun('DELETE FROM user_likes')
  queryRun('DELETE FROM houses')
  queryRun('DELETE FROM users')

  // ========== 插入用户数据 ==========
  const users = [
    { id: 1001, account: 'admin', password: 'admin123' },
    { id: 1002, account: 'user01', password: 'user123a' },
    { id: 1003, account: 'testuser', password: 'test123b' },
  ]
  for (const u of users) {
    const hash = bcrypt.hashSync(u.password, 10) // bcrypt哈希密码
    queryRun('INSERT INTO users (id, account, password) VALUES (?, ?, ?)', [u.id, u.account, hash])
  }
  console.log(`已插入 ${users.length} 个用户`)

  // ========== 插入房源数据 ==========
  const houses = [
    { id: 1, title: '福田CBD精装两房 近地铁', price: 8600, area: 68, roomType: '2室1厅', lat: 22.5429, lng: 114.0576, district: '福田区', img: '/picture/house_1.jpg', desc: '采光好，拎包入住，近会展中心', likes: 328, favorites: 76 },
    { id: 2, title: '南山科技园 单身公寓', price: 5800, area: 35, roomType: '1室0厅', lat: 22.5408, lng: 113.9432, district: '南山区', img: '/picture/house_2.jpg', desc: '近腾讯大厦，上班族首选', likes: 156, favorites: 42 },
    { id: 3, title: '宝安中心 江景大三房', price: 12800, area: 118, roomType: '3室2厅', lat: 22.5633, lng: 113.8797, district: '宝安区', img: '/picture/house_3.jpg', desc: '一线江景，配套成熟', likes: 512, favorites: 158 },
    { id: 4, title: '龙华红山 温馨三房', price: 7800, area: 89, roomType: '3室1厅', lat: 22.6371, lng: 114.0056, district: '龙华区', img: '/picture/house_4.jpg', desc: '地铁口，小区环境好', likes: 89, favorites: 23 },
    { id: 5, title: '罗湖东门 老街精装一房', price: 4600, area: 42, roomType: '1室1厅', lat: 22.5461, lng: 114.1186, district: '罗湖区', img: '/picture/house_5.jpg', desc: '商业中心，交通便利', likes: 203, favorites: 61 },
    { id: 6, title: '前海自贸区 高端公寓', price: 15600, area: 126, roomType: '3室2厅', lat: 22.5401, lng: 113.8644, district: '南山区', img: '/picture/house_6.png', desc: '前海核心，高端配置', likes: 674, favorites: 213 },
    { id: 7, title: '坂田华为基地 两房', price: 6200, area: 72, roomType: '2室1厅', lat: 22.6901, lng: 114.0397, district: '龙岗区', img: '/picture/house_7.jpg', desc: '近华为，通勤方便', likes: 47, favorites: 12 },
    { id: 8, title: '光明凤凰城 精装三房', price: 5600, area: 95, roomType: '3室2厅', lat: 22.7611, lng: 113.9417, district: '光明区', img: '/picture/house_8.jpg', desc: '新小区，环境安静', likes: 135, favorites: 38 },
    { id: 9, title: '盐田沙头角 海景一房', price: 4900, area: 48, roomType: '1室1厅', lat: 22.5517, lng: 114.2411, district: '盐田区', img: '/picture/house_9.jpg', desc: '看海无遮挡，适合度假', likes: 291, favorites: 87 },
    { id: 10, title: '大运城邦 大四房', price: 9200, area: 138, roomType: '4室2厅', lat: 22.7214, lng: 114.1722, district: '龙岗区', img: '/picture/house_10.jpg', desc: '大户型，适合家庭', likes: 178, favorites: 52 },
    { id: 11, title: '后海总部基地 轻奢公寓', price: 13800, area: 88, roomType: '2室2厅', lat: 22.5164, lng: 113.9367, district: '南山区', img: '/picture/house_11.jpg', desc: '近深圳湾，高端社区', likes: 423, favorites: 134 },
    { id: 12, title: '西乡碧海湾 一线海景两房', price: 7200, area: 76, roomType: '2室1厅', lat: 22.5764, lng: 113.8411, district: '宝安区', img: '/picture/house_12.jpg', desc: '看海视野好，近地铁', likes: 267, favorites: 79 },
    { id: 13, title: '民治地铁口 精装一房', price: 5200, area: 45, roomType: '1室1厅', lat: 22.6071, lng: 114.0183, district: '龙华区', img: '/picture/house_13.jpg', desc: '地铁5分钟，拎包入住', likes: 94, favorites: 28 },
    { id: 14, title: '华强北 商业中心一房', price: 6300, area: 50, roomType: '1室1厅', lat: 22.5471, lng: 114.0886, district: '福田区', img: '/picture/house_14.jpg', desc: '市中心，出行方便', likes: 361, favorites: 105 },
    { id: 15, title: '西丽大学城 两房出租', price: 6600, area: 65, roomType: '2室1厅', lat: 22.5891, lng: 113.9472, district: '南山区', img: '/picture/house_15.jpg', desc: '近大学，人文环境好', likes: 142, favorites: 41 },
    { id: 16, title: '松岗 温馨三房', price: 4800, area: 92, roomType: '3室1厅', lat: 22.8041, lng: 113.8217, district: '宝安区', img: '/picture/house_16.jpg', desc: '性价比高，适合家庭', likes: 58, favorites: 15 },
    { id: 17, title: '翠竹 近公园一房', price: 4500, area: 40, roomType: '1室0厅', lat: 22.5611, lng: 114.1476, district: '罗湖区', img: '/picture/house_17.jpg', desc: '环境安静，适合独居', likes: 215, favorites: 64 },
    { id: 18, title: '观澜 湖景大三房', price: 6900, area: 112, roomType: '3室2厅', lat: 22.6941, lng: 114.0371, district: '龙华区', img: '/picture/house_18.png', desc: '看湖景，空气好', likes: 183, favorites: 53 },
    { id: 19, title: '深圳北站 高铁旁两房', price: 7500, area: 70, roomType: '2室1厅', lat: 22.6081, lng: 114.0276, district: '龙华区', img: '/picture/house_19.jpg', desc: '交通枢纽，出行极方便', likes: 306, favorites: 91 },
    { id: 20, title: '海上世界 海景公寓', price: 11800, area: 78, roomType: '2室1厅', lat: 22.4891, lng: 113.9271, district: '南山区', img: '/picture/house_20.jpg', desc: '临海，生活氛围好', likes: 489, favorites: 147 },
  ]
  for (const h of houses) {
    queryRun(
      'INSERT INTO houses (id, title, price, area, room_type, lat, lng, district, img, description, likes, favorites) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [h.id, h.title, h.price, h.area, h.roomType, h.lat, h.lng, h.district, h.img, h.desc, h.likes, h.favorites]
    )
  }
  console.log(`已插入 ${houses.length} 条房源数据`)

  // ========== 插入预设收藏数据 ==========
  const userFavorites = {
    1001: [1, 3, 6, 11, 20],   // admin的预设收藏
    1002: [2, 5, 9, 14, 17],   // user01的预设收藏
    1003: [4, 7, 10, 15, 18],  // testuser的预设收藏
  }
  for (const [userId, houseIds] of Object.entries(userFavorites)) {
    for (const houseId of houseIds) {
      queryRun('INSERT INTO user_favorites (user_id, house_id) VALUES (?, ?)', [Number(userId), houseId])
    }
  }
  console.log('已插入预设收藏数据')

  console.log('种子数据插入完成!')
}

seed().catch(console.error)
