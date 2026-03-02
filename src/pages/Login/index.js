// 导入Ant Design组件和图标
import { Form, Input, Button, Typography, message } from 'antd'
import { UserOutlined, LockOutlined, EnvironmentOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { loginAsync, clearError } from '@/store/userSlice'
import { useRef, useState, useEffect } from 'react'
import './index.scss'

// 解构Typography中的Title组件
const { Title } = Typography

// 房源图片列表（用于左侧轮播）
const houseImages = Array.from({ length: 20 }, (_, i) => {
  const idx = i + 1
  const ext = [6, 18].includes(idx) ? 'png' : 'jpg' // house_6和house_18是png格式
  return `/picture/house_${idx}.${ext}`
})

// Login登录组件 - 提供用户登录功能
const Login = () => {
  const navigate = useNavigate() // 路由导航钩子
  const dispatch = useDispatch() // Redux dispatch钩子
  const trackRef = useRef(null) // 轮播轨道引用
  const [isDragging, setIsDragging] = useState(false) // 拖动状态
  const [startX, setStartX] = useState(0) // 拖动起始位置
  const [scrollLeft, setScrollLeft] = useState(0) // 拖动起始滚动位置
  
  // 从Redux store获取用户状态
  const { loading, error } = useSelector((state) => state.user)

  // 自动循环播放：当未拖动时持续滚动
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let animId = null
    const speed = 0.5 // 每帧滚动像素
    const animate = () => {
      if (!isDragging) {
        track.scrollLeft += speed
        // 滚到一半时无缝重置（因为内容复制了一份）
        if (track.scrollLeft >= track.scrollWidth / 2) {
          track.scrollLeft = 0
        }
      }
      animId = requestAnimationFrame(animate)
    }
    animId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animId)
  }, [isDragging])

  // 鼠标拖动开始
  const handleMouseDown = (e) => {
    setIsDragging(true)
    setStartX(e.pageX - trackRef.current.offsetLeft)
    setScrollLeft(trackRef.current.scrollLeft)
  }
  // 鼠标拖动中
  const handleMouseMove = (e) => {
    if (!isDragging) return
    e.preventDefault()
    const x = e.pageX - trackRef.current.offsetLeft
    const walk = (x - startX) * 1.5 // 拖动灵敏度
    trackRef.current.scrollLeft = scrollLeft - walk
  }
  // 鼠标拖动结束
  const handleMouseUp = () => setIsDragging(false)

  // 密码校验规则：字母数字组合8-16位
  const passwordRules = [
    { required: true, message: '请输入密码!' },
    { min: 8, max: 16, message: '密码长度为8-16位!' },
    { 
      pattern: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,16}$/, 
      message: '密码必须包含字母和数字!' 
    }
  ]

  // 处理表单提交的函数 - 使用Redux管理登录
  const onFinish = async (values) => {
    console.log('提交登录表单:', values) // 打印登录信息到控制台
    
    // 清除之前的错误
    dispatch(clearError())
    
    try {
      // 发送异步登录action，传递表单数据
      const result = await dispatch(loginAsync({ 
        account: values.account, 
        password: values.password 
      })).unwrap()
      
      // 登录成功处理
      message.success('登录成功!')
      
      // 跳转到首页
      navigate('/')
      
    } catch (error) {
      // 登录失败处理 - Redux已经处理了错误状态
      console.error('登录失败:', error)
      message.error(error || '登录失败，请重试')
    }
  }

  // 跳转到注册页面
  const goToRegister = () => {
    navigate('/register')
  }

  return (
    <div className="login">
      {/* 左侧悬浮房源图片轮播区域 */}
      <div
        className="login-carousel"
        ref={trackRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <div className="login-carousel-track">
          {/* 复制两份实现无缝循环 */}
          {[...houseImages, ...houseImages].map((src, i) => (
            <div className="login-carousel-item" key={i}>
              <img src={src} alt={`房源${(i % 20) + 1}`} draggable={false} />
            </div>
          ))}
        </div>
      </div>

      {/* 右侧登录表单区域（无Card包裹） */}
      <div className="login-form-wrapper">
        {/* 登录标题 */}
        <Title level={2} style={{ textAlign: 'center', marginBottom: 32 }}>
          账号密码登录
        </Title>
        {/* 登录表单 */}
        <Form
          name="login"
          onFinish={onFinish} // 表单提交处理函数
          autoComplete="off" // 关闭自动完成
          size="large" // 大尺寸表单项
          style={{ width: '100%' }}
        >
          {/* 账号输入框 */}
          <Form.Item
            name="account"
            rules={[{ required: true, message: '请输入账号!' }]} // 必填验证规则
          >
            <Input 
              prefix={<UserOutlined />} // 用户图标前缀
              placeholder="请输入账号" 
            />
          </Form.Item>

          {/* 密码输入框 */}
          <Form.Item
            name="password"
            rules={passwordRules} // 使用密码校验规则
            validateTrigger={['onChange', 'onBlur']} // 失焦时校验
          >
            <Input.Password
              prefix={<LockOutlined />} // 锁定图标前缀
              placeholder="请输入密码"
            />
          </Form.Item>

          {/* 登录按钮 */}
          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} block>
              登录
            </Button>
          </Form.Item>
        </Form>
        
        {/* 注册提示 */}
        <div style={{ textAlign: 'right', marginTop: '16px' }}>
          <span style={{ fontSize: '12px', color: '#666' }}>
            若无账号，请
          </span>
          <Button 
            type="link" 
            onClick={goToRegister}
            style={{ fontSize: '12px', padding: '0 4px', height: 'auto' }}
          >
            注册
          </Button>
        </div>
        {/* 返回地图按钮 */}
        <Button
          className="login-back-btn"
          shape="round"
          icon={<EnvironmentOutlined />}
          onClick={() => navigate('/')}
        >
          返回地图
        </Button>
      </div>
    </div>
  )
}

export default Login
