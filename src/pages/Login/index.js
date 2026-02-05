// 导入Ant Design组件和图标
import { Form, Input, Button, Card, Typography } from 'antd'
import { UserOutlined, LockOutlined } from '@ant-design/icons'
import './index.scss'

// 解构Typography中的Title组件
const { Title } = Typography

// Login登录组件 - 提供用户登录功能
const Login = () => {
  // 处理表单提交的函数
  const onFinish = (values) => {
    console.log('登录信息:', values) // 打印登录信息到控制台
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
          {/* 用户名输入框 */}
          <Form.Item
            name="username"
            rules={[{ required: true, message: '请输入用户名!' }]} // 必填验证规则
          >
            <Input 
              prefix={<UserOutlined />} // 用户图标前缀
              placeholder="请输入用户名" 
            />
          </Form.Item>

          {/* 密码输入框 */}
          <Form.Item
            name="password"
            rules={[{ required: true, message: '请输入密码!' }]} // 必填验证规则
          >
            <Input.Password
              prefix={<LockOutlined />} // 锁定图标前缀
              placeholder="请输入密码"
            />
          </Form.Item>

          {/* 登录按钮 */}
          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              登录
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  )
}

export default Login
