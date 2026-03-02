// 导入Ant Design组件和图标
import { Form, Input, Button, Typography, message } from 'antd'
import { UserOutlined, LockOutlined, EnvironmentOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { registerAPI } from '@/apis/user'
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

// Register注册组件 - 提供用户注册功能
const Register = () => {
  const navigate = useNavigate() // 路由导航钩子
  const trackRef = useRef(null) // 轮播轨道引用
  const [isDragging, setIsDragging] = useState(false) // 拖动状态
  const [startX, setStartX] = useState(0) // 拖动起始位置
  const [scrollLeft, setScrollLeft] = useState(0) // 拖动起始滚动位置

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

  // 处理表单提交的函数
  const onFinish = async (values) => {
    console.log('提交注册表单:', values) // 打印注册信息到控制台
    
    try {
      // 调用真实注册接口
      const response = await registerAPI(values.account, values.password)
      
      // 注册成功处理
      message.success('注册成功! 请使用新账号登录')
      
      // 跳转到登录页面
      navigate('/login')
      
    } catch (error) {
      // 注册失败处理
      console.error('注册失败:', error)
      message.error(error.response?.data?.message || '注册失败，请重试')
    }
  }

  // 跳转到登录页面
  const goToLogin = () => {
    navigate('/login')
  }

  return (
    <div className="register">
      {/* 左侧悬浮房源图片轮播区域 */}
      <div
        className="register-carousel"
        ref={trackRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <div className="register-carousel-track">
          {/* 复制两份实现无缝循环 */}
          {[...houseImages, ...houseImages].map((src, i) => (
            <div className="register-carousel-item" key={i}>
              <img src={src} alt={`房源${(i % 20) + 1}`} draggable={false} />
            </div>
          ))}
        </div>
      </div>

      {/* 右侧注册表单区域（无Card包裹） */}
      <div className="register-form-wrapper">
        {/* 注册标题 */}
        <Title level={2} style={{ textAlign: 'center', marginBottom: 32 }}>
          用户注册
        </Title>
        {/* 注册表单 */}
        <Form
          name="register"
          onFinish={onFinish} // 表单提交处理函数
          autoComplete="off" // 关闭自动完成
          size="large" // 大尺寸表单项
          style={{ width: '100%' }}
        >
          {/* 账号输入框 */}
          <Form.Item
            name="account"
            rules={[{ required: true, message: '请输入账号!' }]} // 必填验证规则
            validateTrigger={['onChange', 'onBlur']} // 失焦时校验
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

          {/* 确认密码输入框 */}
          <Form.Item
            name="confirmPassword"
            dependencies={['password']} // 依赖密码字段
            rules={[
              { required: true, message: '请确认密码!' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve()
                  }
                  return Promise.reject(new Error('两次输入的密码不一致!'))
                }
              })
            ]}
            validateTrigger={['onChange', 'onBlur']} // 失焦时校验
          >
            <Input.Password
              prefix={<LockOutlined />} // 锁定图标前缀
              placeholder="请确认密码"
            />
          </Form.Item>

          {/* 注册按钮 */}
          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              注册
            </Button>
          </Form.Item>
        </Form>
        
        {/* 返回登录链接 */}
        <div style={{ textAlign: 'left', marginTop: '16px' }}>
          <span 
            onClick={goToLogin}
            style={{ fontSize: '12px', color: '#000', textDecoration: 'underline', cursor: 'pointer' }}
          >
            已有账号，返回登录
          </span>
        </div>
        {/* 返回地图按钮 */}
        <Button
          className="register-back-btn"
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

export default Register
