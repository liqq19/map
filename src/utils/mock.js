// Mock数据模块 - 模拟后端接口数据

// 模拟用户数据库
const mockUsers = [
  {
    id: 1001,
    account: 'admin',
    password: 'admin123',
    favoriteHouseIds: [1, 3, 6, 11, 20], // 预设收藏房源
  },
  {
    id: 1002,
    account: 'user01',
    password: 'user123a',
    favoriteHouseIds: [2, 5, 9, 14, 17], // 预设收藏房源
  },
  {
    id: 1003,
    account: 'testuser',
    password: 'test123b',
    favoriteHouseIds: [4, 7, 10, 15, 18], // 预设收藏房源
  }
]

// 模拟登录接口
export const mockLogin = (account, password) => {
  return new Promise((resolve, reject) => {
    // 模拟网络延迟
    setTimeout(() => {
      // 查找用户
      const user = mockUsers.find(u => u.account === account)
      
      if (!user) {
        // 用户不存在
        reject({
          code: 404,
          message: '账号不存在',
          data: null
        })
        return
      }
      
      if (user.password !== password) {
        // 密码错误
        reject({
          code: 401,
          message: '密码错误',
          data: null
        })
        return
      }
      
      // 登录成功 - 返回用户信息（不包含密码）
      const userInfo = {
        id: user.id,
        account: user.account,
        favoriteHouseIds: user.favoriteHouseIds || [], // 预设收藏房源
      }
      
      // 生成模拟token
      const token = `mock_token_${user.id}_${Date.now()}`
      
      // 输出完整用户信息到控制台
      console.log('完整用户信息:', userInfo)
      
      resolve({
        code: 200,
        message: '登录成功',
        data: {
          userInfo,
          token
        }
      })
    }, 1000) // 1秒延迟模拟网络请求
  })
}

// 模拟注册接口
export const mockRegister = (account, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // 检查账号是否已存在
      const existUser = mockUsers.find(u => u.account === account)
      
      if (existUser) {
        reject({
          code: 409,
          message: '账号已存在',
          data: null
        })
        return
      }
      
      // 创建新用户
      const newUser = {
        id: Date.now(), // 使用时间戳作为ID
        account,
        password
      }
      
      // 添加到模拟数据库
      mockUsers.push(newUser)
      
      // 返回用户信息（不包含密码）
      const userInfo = {
        id: newUser.id,
        account: newUser.account
      }
      
      // 输出完整用户信息到控制台
      console.log('完整用户信息:', userInfo)
      
      resolve({
        code: 200,
        message: '注册成功',
        data: {
          userInfo
        }
      })
    }, 800)
  })
}

// 模拟根据token获取用户信息接口
export const mockGetUserInfo = (token) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // 从token中解析用户ID（token格式: mock_token_{userId}_{timestamp}）
      const parts = token.split('_')
      const userId = parseInt(parts[2])
      
      // 查找用户
      const user = mockUsers.find(u => u.id === userId)
      
      if (!user) {
        reject({
          code: 401,
          message: 'token无效',
          data: null
        })
        return
      }
      
      // 返回用户信息（不包含密码）
      resolve({
        code: 200,
        message: '获取成功',
        data: {
          id: user.id,
          account: user.account,
          favoriteHouseIds: user.favoriteHouseIds || [], // 预设收藏房源
        }
      })
    }, 300) // 较短延迟
  })
}

// 模拟房源数据
export const houseList = [
  {
    id: 1,
    title: "福田CBD精装两房 近地铁",
    price: 8600,
    area: 68,
    roomType: "2室1厅",
    lat: 22.5429,
    lng: 114.0576,
    district: "福田区",
    img: "/picture/house_1.jpg",
    desc: "采光好，拎包入住，近会展中心",
    likes: 328, // 点赞量
    favorites: 76, // 收藏量
  },
  {
    id: 2,
    title: "南山科技园 单身公寓",
    price: 5800,
    area: 35,
    roomType: "1室0厅",
    lat: 22.5408,
    lng: 113.9432,
    district: "南山区",
    img: "/picture/house_2.jpg",
    desc: "近腾讯大厦，上班族首选",
    likes: 156, // 点赞量
    favorites: 42, // 收藏量
  },
  {
    id: 3,
    title: "宝安中心 江景大三房",
    price: 12800,
    area: 118,
    roomType: "3室2厅",
    lat: 22.5633,
    lng: 113.8797,
    district: "宝安区",
    img: "/picture/house_3.jpg",
    desc: "一线江景，配套成熟",
    likes: 512, // 点赞量
    favorites: 158, // 收藏量
  },
  {
    id: 4,
    title: "龙华红山 温馨三房",
    price: 7800,
    area: 89,
    roomType: "3室1厅",
    lat: 22.6371,
    lng: 114.0056,
    district: "龙华区",
    img: "/picture/house_4.jpg",
    desc: "地铁口，小区环境好",
    likes: 89, // 点赞量
    favorites: 23, // 收藏量
  },
  {
    id: 5,
    title: "罗湖东门 老街精装一房",
    price: 4600,
    area: 42,
    roomType: "1室1厅",
    lat: 22.5461,
    lng: 114.1186,
    district: "罗湖区",
    img: "/picture/house_5.jpg",
    desc: "商业中心，交通便利",
    likes: 203, // 点赞量
    favorites: 61, // 收藏量
  },
  {
    id: 6,
    title: "前海自贸区 高端公寓",
    price: 15600,
    area: 126,
    roomType: "3室2厅",
    lat: 22.5401,
    lng: 113.8644,
    district: "南山区",
    img: "/picture/house_6.png",
    desc: "前海核心，高端配置",
    likes: 674, // 点赞量
    favorites: 213, // 收藏量
  },
  {
    id: 7,
    title: "坂田华为基地 两房",
    price: 6200,
    area: 72,
    roomType: "2室1厅",
    lat: 22.6901,
    lng: 114.0397,
    district: "龙岗区",
    img: "/picture/house_7.jpg",
    desc: "近华为，通勤方便",
    likes: 47, // 点赞量
    favorites: 12, // 收藏量
  },
  {
    id: 8,
    title: "光明凤凰城 精装三房",
    price: 5600,
    area: 95,
    roomType: "3室2厅",
    lat: 22.7611,
    lng: 113.9417,
    district: "光明区",
    img: "/picture/house_8.jpg",
    desc: "新小区，环境安静",
    likes: 135, // 点赞量
    favorites: 38, // 收藏量
  },
  {
    id: 9,
    title: "盐田沙头角 海景一房",
    price: 4900,
    area: 48,
    roomType: "1室1厅",
    lat: 22.5517,
    lng: 114.2411,
    district: "盐田区",
    img: "/picture/house_9.jpg",
    desc: "看海无遮挡，适合度假",
    likes: 291, // 点赞量
    favorites: 87, // 收藏量
  },
  {
    id: 10,
    title: "大运城邦 大四房",
    price: 9200,
    area: 138,
    roomType: "4室2厅",
    lat: 22.7214,
    lng: 114.1722,
    district: "龙岗区",
    img: "/picture/house_10.jpg",
    desc: "大户型，适合家庭",
    likes: 178, // 点赞量
    favorites: 52, // 收藏量
  },
  {
    id: 11,
    title: "后海总部基地 轻奢公寓",
    price: 13800,
    area: 88,
    roomType: "2室2厅",
    lat: 22.5164,
    lng: 113.9367,
    district: "南山区",
    img: "/picture/house_11.jpg",
    desc: "近深圳湾，高端社区",
    likes: 423, // 点赞量
    favorites: 134, // 收藏量
  },
  {
    id: 12,
    title: "西乡碧海湾 一线海景两房",
    price: 7200,
    area: 76,
    roomType: "2室1厅",
    lat: 22.5764,
    lng: 113.8411,
    district: "宝安区",
    img: "/picture/house_12.jpg",
    desc: "看海视野好，近地铁",
    likes: 267, // 点赞量
    favorites: 79, // 收藏量
  },
  {
    id: 13,
    title: "民治地铁口 精装一房",
    price: 5200,
    area: 45,
    roomType: "1室1厅",
    lat: 22.6071,
    lng: 114.0183,
    district: "龙华区",
    img: "/picture/house_13.jpg",
    desc: "地铁5分钟，拎包入住",
    likes: 94, // 点赞量
    favorites: 28, // 收藏量
  },
  {
    id: 14,
    title: "华强北 商业中心一房",
    price: 6300,
    area: 50,
    roomType: "1室1厅",
    lat: 22.5471,
    lng: 114.0886,
    district: "福田区",
    img: "/picture/house_14.jpg",
    desc: "市中心，出行方便",
    likes: 361, // 点赞量
    favorites: 105, // 收藏量
  },
  {
    id: 15,
    title: "西丽大学城 两房出租",
    price: 6600,
    area: 65,
    roomType: "2室1厅",
    lat: 22.5891,
    lng: 113.9472,
    district: "南山区",
    img: "/picture/house_15.jpg",
    desc: "近大学，人文环境好",
    likes: 142, // 点赞量
    favorites: 41, // 收藏量
  },
  {
    id: 16,
    title: "松岗 温馨三房",
    price: 4800,
    area: 92,
    roomType: "3室1厅",
    lat: 22.8041,
    lng: 113.8217,
    district: "宝安区",
    img: "/picture/house_16.jpg",
    desc: "性价比高，适合家庭",
    likes: 58, // 点赞量
    favorites: 15, // 收藏量
  },
  {
    id: 17,
    title: "翠竹 近公园一房",
    price: 4500,
    area: 40,
    roomType: "1室0厅",
    lat: 22.5611,
    lng: 114.1476,
    district: "罗湖区",
    img: "/picture/house_17.jpg",
    desc: "环境安静，适合独居",
    likes: 215, // 点赞量
    favorites: 64, // 收藏量
  },
  {
    id: 18,
    title: "观澜 湖景大三房",
    price: 6900,
    area: 112,
    roomType: "3室2厅",
    lat: 22.6941,
    lng: 114.0371,
    district: "龙华区",
    img: "/picture/house_18.png",
    desc: "看湖景，空气好",
    likes: 183, // 点赞量
    favorites: 53, // 收藏量
  },
  {
    id: 19,
    title: "深圳北站 高铁旁两房",
    price: 7500,
    area: 70,
    roomType: "2室1厅",
    lat: 22.6081,
    lng: 114.0276,
    district: "龙华区",
    img: "/picture/house_19.jpg",
    desc: "交通枢纽，出行极方便",
    likes: 306, // 点赞量
    favorites: 91, // 收藏量
  },
  {
    id: 20,
    title: "海上世界 海景公寓",
    price: 11800,
    area: 78,
    roomType: "2室1厅",
    lat: 22.4891,
    lng: 113.9271,
    district: "南山区",
    img: "/picture/house_20.jpg",
    desc: "临海，生活氛围好",
    likes: 489, // 点赞量
    favorites: 147, // 收藏量
  },
]

// 获取所有mock用户信息
export const getAllMockUsers = () => {
  console.log('完整用户信息:', mockUsers)
  return mockUsers
}
