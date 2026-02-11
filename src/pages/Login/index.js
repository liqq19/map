// 导入Ant Design组件和图标
import { Form, Input, Button, Card, Typography, message } from 'antd'
import { UserOutlined, LockOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { loginAsync, clearError } from '@/store/userSlice'
import './index.scss'

// 解构Typography中的Title组件
const { Title } = Typography

// Login登录组件 - 提供用户登录功能
const Login = () => {
  const navigate = useNavigate() // 路由导航钩子
  const dispatch = useDispatch() // Redux dispatch钩子
  
  // 从Redux store获取用户状态
  const { loading, error } = useSelector((state) => state.user)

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
      {/* 登录卡片容器 */}
      <Card className="login-card" style={{ width: 400 }}>
        {/* 登录标题 */}
        <Title level={2} style={{ textAlign: 'center', marginBottom: 32 }}>
          用户登录
        </Title>
        {/* 登录表单 */}
        <Form
          name="login"
          onFinish={onFinish} // 表单提交处理函数
          autoComplete="off" // 关闭自动完成
          size="large" // 大尺寸表单项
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
        
        {/* 右下角注册提示 */}
        <div style={{ textAlign: 'right', marginTop: '16px' }}>
          <span style={{ fontSize: '12px', color: '#666' }}>
            若无账号，请
          </span>
          <Button 
            type="link" 
            onClick={goToRegister}
            style={{ 
              fontSize: '12px', 
              padding: '0 4px',
              height: 'auto'
            }}
          >
            注册
          </Button>
        </div>
      </Card>
    </div>
  )
}

export default Login
