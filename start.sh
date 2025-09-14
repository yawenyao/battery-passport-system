#!/bin/bash

# 电池护照系统 Docker 启动脚本
# Battery Passport System Docker Startup Script

echo "🚀 正在启动电池护照系统..."
echo "🚀 Starting Battery Passport System..."

# 检查Docker是否安装
if ! command -v docker &> /dev/null; then
    echo "❌ 错误：未检测到Docker，请先安装Docker"
    echo "❌ Error: Docker not found, please install Docker first"
    exit 1
fi

# 检查Docker Compose是否安装
if ! command -v docker-compose &> /dev/null && ! docker compose version &> /dev/null; then
    echo "❌ 错误：未检测到Docker Compose，请先安装Docker Compose"
    echo "❌ Error: Docker Compose not found, please install Docker Compose first"
    exit 1
fi

# 停止并删除已存在的容器
echo "🔄 清理已存在的容器..."
echo "🔄 Cleaning up existing containers..."
docker-compose down 2>/dev/null || docker compose down 2>/dev/null

# 构建并启动服务
echo "🔨 构建Docker镜像..."
echo "🔨 Building Docker image..."
docker-compose build --no-cache || docker compose build --no-cache

echo "🚀 启动服务..."
echo "🚀 Starting services..."
docker-compose up -d || docker compose up -d

# 等待服务启动
echo "⏳ 等待服务启动..."
echo "⏳ Waiting for service to start..."
sleep 10

# 检查服务状态
if docker ps | grep -q battery-passport-system; then
    echo "✅ 电池护照系统启动成功！"
    echo "✅ Battery Passport System started successfully!"
    echo ""
    echo "🌐 访问地址：http://localhost:8080"
    echo "🌐 Access URL: http://localhost:8080"
    echo ""
    echo "📋 管理命令："
    echo "📋 Management commands:"
    echo "  查看日志: docker-compose logs -f"
    echo "  停止服务: docker-compose down"
    echo "  重启服务: docker-compose restart"
    echo ""
    echo "  View logs: docker-compose logs -f"
    echo "  Stop service: docker-compose down"
    echo "  Restart service: docker-compose restart"
else
    echo "❌ 服务启动失败，请检查日志："
    echo "❌ Service failed to start, please check logs:"
    docker-compose logs || docker compose logs
    exit 1
fi

