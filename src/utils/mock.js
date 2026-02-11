// Mock数据模块 - 模拟后端接口数据

// 模拟用户数据库
const mockUsers = [
  {
    id: 1001,
    account: 'admin',
    password: 'admin123'
  },
  {
    id: 1002,
    account: 'user01',
    password: 'user123a'
  },
  {
    id: 1003,
    account: 'testuser',
    password: 'test123b'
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
        account: user.account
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

// 获取所有mock用户信息
export const getAllMockUsers = () => {
  console.log('完整用户信息:', mockUsers)
  return mockUsers
}
