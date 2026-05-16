# 网易云音乐 Web 应用

基于 React + GraphQL + 网易云音乐API 的音乐播放器项目

## 项目简介

这是一个仿网易云音乐的 Web 应用，实现了音乐播放、歌单管理、MV/视频浏览、听歌排行等功能。

## 技术栈

### 前端
- React 17 + TypeScript
- React Hooks (useState, useEffect, useContext, useReducer)
- Context API + useReducer 状态管理
- Apollo Client (GraphQL 客户端)
- React Router 路由管理
- Blueprint UI 组件库

### 后端
- Express.js
- Apollo Server (GraphQL 服务器)
- 网易云音乐 API

### 数据源
- [NeteaseCloudMusicApi](https://github.com/Binaryify/NeteaseCloudMusicApi) - 网易云音乐 Node.js API

## 项目结构

```
├── react-netease-music-master/    # React 前端项目
│   ├── src/
│   │   ├── apis/                  # API 接口
│   │   ├── components/            # 公共组件
│   │   ├── pages/                 # 页面组件
│   │   ├── reducers/              # 状态管理
│   │   └── helpers/               # 工具函数
│   └── package.json
│
└── express-graphql-server/        # GraphQL 中间层
    ├── src/
    │   └── graphql/               # GraphQL Schema 和 Resolver
    └── package.json
```

## 主要功能

- 🎵 音乐播放（播放、暂停、上一曲、下一曲、播放模式切换）
- 📝 歌词显示与滚动同步
- 🎬 MV/视频浏览
- 📊 听歌排行（所有时间、最近一周）
- 💿 歌单管理（我喜欢的音乐、创建的歌单、收藏的歌单）
- 🔍 音乐搜索
- 🎼 排行榜
- 👤 歌手列表
- 💬 评论功能

## 技术亮点

1. **状态管理**：使用 Context API + useReducer 替代 Redux，减少 30% 样板代码
2. **GraphQL 集成**：通过 GraphQL 中间层聚合多个 REST API 调用，优化数据获取
3. **歌词同步**：使用 requestAnimationFrame 实现歌词与音频的精确同步
4. **数据映射**：统一处理网易云 API 返回的不同字段格式（ar → artists, al → album, dt → duration）

## 运行项目

### 1. 启动网易云音乐 API 服务

```bash
# 克隆 API 项目
git clone https://github.com/Binaryify/NeteaseCloudMusicApi.git
cd NeteaseCloudMusicApi

# 安装依赖
npm install

# 启动服务（默认端口 3000）
npm start
```

### 2. 启动 GraphQL 服务器

```bash
cd express-graphql-server

# 安装依赖
npm install

# 启动服务（端口 4000）
npm start
```

### 3. 启动前端项目

```bash
cd react-netease-music-master

# 安装依赖
npm install

# 启动开发服务器（端口 8080）
npm start
```

### 4. 访问应用

打开浏览器访问：http://localhost:8080

## 开发说明

- 前端开发端口：8080
- GraphQL 服务端口：4000
- 网易云 API 端口：3000

## License

MIT
