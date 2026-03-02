#!/bin/bash
# 服务器端部署脚本 - 在远程服务器上执行
# 用途：安装依赖、初始化数据库、启动后端服务、配置Nginx

set -e

PROJECT_DIR="/home/lizhenhua/house"
BACKEND_DIR="$PROJECT_DIR/server"
FRONTEND_DIR="$PROJECT_DIR/build"

echo "项目目录: $PROJECT_DIR"
echo "后端目录: $BACKEND_DIR"
echo "前端目录: $FRONTEND_DIR"
ls -la "$PROJECT_DIR"

echo "========== 1. 检查Node.js =========="
if command -v node &> /dev/null; then
    echo "Node.js 已安装: $(node --version)"
else
    echo "安装Node.js..."
    curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash - 2>/dev/null || \
    curl -fsSL https://rpm.nodesource.com/setup_20.x | sudo -E bash - 2>/dev/null
    sudo yum install -y nodejs 2>/dev/null || sudo apt-get install -y nodejs 2>/dev/null
    echo "Node.js 安装完成: $(node --version)"
fi

echo "========== 2. 安装后端依赖 =========="
cd "$BACKEND_DIR"
npm install --production
echo "依赖安装完成"

echo "========== 3. 初始化种子数据 =========="
node seed.js
echo "种子数据初始化完成"

echo "========== 4. 停止旧的后端进程 =========="
# 杀掉之前的后端进程（如果有）
pkill -f "node.*house.*index.js" 2>/dev/null || true
sleep 1

echo "========== 5. 启动后端服务 =========="
# 使用nohup后台运行，日志输出到server.log
cd "$BACKEND_DIR"
nohup node index.js > server.log 2>&1 &
echo "后端服务已启动 (PID: $!)"
sleep 2
# 验证后端是否正常运行
if curl -s http://localhost:3001/api/health | grep -q "运行正常"; then
    echo "后端服务运行正常!"
else
    echo "警告：后端服务可能未正常启动，请检查 $BACKEND_DIR/server.log"
fi

echo "========== 6. 配置Nginx =========="
# 写入Nginx配置
sudo tee /etc/nginx/conf.d/nginx-lizhenhua.conf > /dev/null << 'NGINX_CONF'
server {
    listen 80;
    server_name 81.71.65.207;

    # 前端静态文件
    root /home/lizhenhua/house/build;
    index index.html;

    # 前端SPA路由：所有非API和非静态文件请求都回退到index.html
    location / {
        try_files $uri $uri/ /index.html;
    }

    # 后端API反向代理
    location /api/ {
        proxy_pass http://127.0.0.1:3001;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # 房源图片静态文件（从前端public目录提供）
    location /picture/ {
        alias /home/lizhenhua/house/build/picture/;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
NGINX_CONF
echo "Nginx配置已写入"

echo "========== 7. 检查并重启Nginx =========="
sudo nginx -t
sudo systemctl restart nginx
echo "Nginx已重启"

echo ""
echo "========================================"
echo "  部署完成！"
echo "  访问地址: http://81.71.65.207"
echo "========================================"
