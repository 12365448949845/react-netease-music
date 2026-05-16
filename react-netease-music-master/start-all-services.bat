@echo off
echo ========================================
echo 启动网易云音乐项目所有服务
echo ========================================
echo.

echo [1/3] 启动 REST API 服务 (端口 3000)...
start "REST API Server" cmd /k "cd /d c:\Users\ccp\Desktop\React\api-enhanced && node app.js"
timeout /t 3 /nobreak >nul

echo [2/3] 启动 GraphQL 服务 (端口 4000)...
start "GraphQL Server" cmd /k "cd /d c:\Users\ccp\Desktop\React\express-graphql-server && set PORT=4000 && npm run start:local"
timeout /t 3 /nobreak >nul

echo [3/3] 启动前端开发服务器 (端口 8080)...
start "Frontend Dev Server" cmd /k "cd /d c:\Users\ccp\Desktop\React\react-netease-music-master && pnpm run dev:local"

echo.
echo ========================================
echo 所有服务启动完成！
echo ========================================
echo.
echo REST API:     http://localhost:3000/api
echo GraphQL:      http://localhost:4000/graphql
echo 前端页面:     http://localhost:8080
echo.
echo 按任意键关闭此窗口...
pause >nul
