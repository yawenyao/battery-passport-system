#!/bin/bash

# Docker配置测试脚本
echo "🧪 测试Docker配置..."
echo "🧪 Testing Docker configuration..."

# 检查Dockerfile语法
echo "📋 检查Dockerfile..."
if docker build --dry-run . > /dev/null 2>&1; then
    echo "✅ Dockerfile语法正确"
else
    echo "❌ Dockerfile语法错误"
    exit 1
fi

# 检查docker-compose.yml语法
echo "📋 检查docker-compose.yml..."
if docker-compose config > /dev/null 2>&1; then
    echo "✅ docker-compose.yml语法正确"
else
    echo "❌ docker-compose.yml语法错误"
    exit 1
fi

# 检查nginx.conf语法
echo "📋 检查nginx.conf..."
if docker run --rm -v $(pwd)/nginx.conf:/etc/nginx/nginx.conf nginx:alpine nginx -t > /dev/null 2>&1; then
    echo "✅ nginx.conf语法正确"
else
    echo "❌ nginx.conf语法错误"
    exit 1
fi

echo "🎉 所有配置文件检查通过！"
echo "🎉 All configuration files passed validation!"

