@echo off
chcp 65001 >nul

REM 电池护照系统 Docker 启动脚本
REM Battery Passport System Docker Startup Script

echo 🚀 正在启动电池护照系统...
echo 🚀 Starting Battery Passport System...

REM 检查Docker是否安装
docker --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ 错误：未检测到Docker，请先安装Docker
    echo ❌ Error: Docker not found, please install Docker first
    pause
    exit /b 1
)

REM 检查Docker Compose是否安装
docker-compose --version >nul 2>&1
if %errorlevel% neq 0 (
    docker compose version >nul 2>&1
    if %errorlevel% neq 0 (
        echo ❌ 错误：未检测到Docker Compose，请先安装Docker Compose
        echo ❌ Error: Docker Compose not found, please install Docker Compose first
        pause
        exit /b 1
    )
    set COMPOSE_CMD=docker compose
) else (
    set COMPOSE_CMD=docker-compose
)

REM 停止并删除已存在的容器
echo 🔄 清理已存在的容器...
echo 🔄 Cleaning up existing containers...
%COMPOSE_CMD% down

REM 构建并启动服务
echo 🔨 构建Docker镜像...
echo 🔨 Building Docker image...
%COMPOSE_CMD% build --no-cache

echo 🚀 启动服务...
echo 🚀 Starting services...
%COMPOSE_CMD% up -d

REM 等待服务启动
echo ⏳ 等待服务启动...
echo ⏳ Waiting for service to start...
timeout /t 10 /nobreak >nul

REM 检查服务状态
docker ps | findstr battery-passport-system >nul
if %errorlevel% equ 0 (
    echo ✅ 电池护照系统启动成功！
    echo ✅ Battery Passport System started successfully!
    echo.
    echo 🌐 访问地址：http://localhost:8080
    echo 🌐 Access URL: http://localhost:8080
    echo.
    echo 📋 管理命令：
    echo 📋 Management commands:
    echo   查看日志: %COMPOSE_CMD% logs -f
    echo   停止服务: %COMPOSE_CMD% down
    echo   重启服务: %COMPOSE_CMD% restart
    echo.
    echo   View logs: %COMPOSE_CMD% logs -f
    echo   Stop service: %COMPOSE_CMD% down
    echo   Restart service: %COMPOSE_CMD% restart
) else (
    echo ❌ 服务启动失败，请检查日志：
    echo ❌ Service failed to start, please check logs:
    %COMPOSE_CMD% logs
    pause
    exit /b 1
)

pause

