# 电池护照系统 Docker 部署指南

## 🚀 一键启动

### 方法一：使用启动脚本（推荐）

#### Linux/macOS
```bash
# 给脚本执行权限
chmod +x start.sh

# 运行启动脚本
./start.sh
```

#### Windows
```cmd
# 双击运行或在命令行执行
start.bat
```

### 方法二：使用Docker Compose命令

```bash
# 构建并启动
docker-compose up -d

# 或者使用新版本Docker Compose
docker compose up -d
```

## 📋 系统要求

- Docker 20.10+ 
- Docker Compose 2.0+ 或 Docker Compose V2
- 至少 2GB 可用内存
- 至少 1GB 可用磁盘空间

## 🌐 访问系统

启动成功后，在浏览器中访问：
- **本地访问**: http://localhost:8080
- **局域网访问**: http://[你的IP地址]:8080

## 🔧 管理命令

### 查看服务状态
```bash
docker-compose ps
```

### 查看日志
```bash
# 查看所有日志
docker-compose logs

# 实时查看日志
docker-compose logs -f

# 查看最近100行日志
docker-compose logs --tail=100
```

### 停止服务
```bash
docker-compose down
```

### 重启服务
```bash
docker-compose restart
```

### 重新构建并启动
```bash
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

## 🛠️ 故障排除

### 1. 端口被占用
如果8080端口被占用，可以修改 `docker-compose.yml` 中的端口映射：
```yaml
ports:
  - "8081:80"  # 改为其他端口
```

### 2. 构建失败
```bash
# 清理Docker缓存
docker system prune -a

# 重新构建
docker-compose build --no-cache
```

### 3. 容器启动失败
```bash
# 查看详细错误信息
docker-compose logs

# 检查容器状态
docker ps -a
```

### 4. 内存不足
如果系统内存不足，可以：
- 关闭其他应用程序
- 增加Docker的内存限制
- 使用更轻量的基础镜像

## 📁 项目结构

```
battery-passport-system/
├── Dockerfile              # Docker构建文件
├── docker-compose.yml      # Docker Compose配置
├── nginx.conf              # Nginx配置文件
├── start.sh               # Linux/macOS启动脚本
├── start.bat              # Windows启动脚本
├── .dockerignore          # Docker忽略文件
└── README-Docker.md       # 本文档
```

## 🔒 安全说明

- 系统默认运行在80端口（容器内），映射到8080端口（主机）
- 生产环境建议修改默认端口
- 建议配置防火墙规则限制访问
- 定期更新Docker镜像以获得安全补丁

## 📊 性能优化

### 1. 启用Gzip压缩
Nginx已配置Gzip压缩，静态资源会被自动压缩。

### 2. 静态资源缓存
- JS/CSS文件：缓存1年
- HTML文件：不缓存
- 图片文件：缓存1年

### 3. 健康检查
系统包含健康检查端点：http://localhost:8080/health

## 🚀 生产环境部署

### 1. 使用环境变量
```bash
# 设置环境变量
export NODE_ENV=production
export PORT=8080

# 启动服务
docker-compose up -d
```

### 2. 使用Docker Swarm
```bash
# 初始化Swarm
docker swarm init

# 部署服务栈
docker stack deploy -c docker-compose.yml battery-passport
```

### 3. 使用Kubernetes
可以将docker-compose.yml转换为Kubernetes YAML文件进行部署。

## 📞 技术支持

如果遇到问题，请：
1. 查看本文档的故障排除部分
2. 检查Docker和Docker Compose版本
3. 查看系统日志获取详细错误信息
4. 确保系统满足最低要求

## 🔄 更新系统

```bash
# 停止服务
docker-compose down

# 拉取最新代码
git pull

# 重新构建并启动
docker-compose build --no-cache
docker-compose up -d
```

---

**注意**: 首次启动可能需要几分钟时间来下载依赖和构建镜像，请耐心等待。