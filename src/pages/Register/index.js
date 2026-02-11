// 导入Ant Design组件和图标
import { Form, Input, Button, Card, Typography, message } from 'antd'
import { UserOutlined, LockOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { mockRegister } from '@/utils'
import './index.scss'

// 解构Typography中的Title组件
const { Title } = Typography

// Register注册组件 - 提供用户注册功能
const Register = () => {
  const navigate = useNavigate() // 路由导航钩子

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
      // 使用mock注册接口
      const response = await mockRegister(values.account, values.password)
      
      // 注册成功处理
      message.success('注册成功! 请使用新账号登录')
      
      // 跳转到登录页面
      navigate('/login')
      
    } catch (error) {
      // 注册失败处理
      console.error('注册失败:', error)
      message.error(error.message || '注册失败，请重试')
    }
  }

  // 跳转到登录页面
  const goToLogin = () => {
    navigate('/login')
  }

  return (
    <div className="register">
      {/* 注册卡片容器 */}
      <Card className="register-card" style={{ width: 400 }}>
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
        
        {/* 左下角返回登录链接 */}
        <div style={{ textAlign: 'left', marginTop: '16px' }}>
          <span 
            onClick={goToLogin}
            style={{ 
              fontSize: '12px', 
              color: '#000',
              textDecoration: 'underline',
              cursor: 'pointer'
            }}
          >
            已有账号，返回登录
          </span>
        </div>
      </Card>
    </div>
  )
}

export default Register
