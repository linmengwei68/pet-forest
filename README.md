# 🐾 Pet Forest

3D 回合制多人宠物对战游戏，使用全 JavaScript/TypeScript 技术栈开发。

## 技术栈

| 模块 | 技术 |
|------|------|
| 3D 引擎 | Babylon.js |
| 桌面客户端 | Electron |
| UI | React |
| 游戏服务器 | Colyseus (WebSocket) |
| API 服务器 | NestJS |
| 数据库 | PostgreSQL + Prisma |
| 语言 | TypeScript |
| 包管理 | pnpm workspace (monorepo) |

## 项目结构

```
pet-forest/
├── packages/
│   ├── shared/         # 前后端共享（类型、常量、公式）
│   ├── game-server/    # Colyseus 实时游戏服务器
│   ├── api-server/     # NestJS 业务 API
│   └── client/         # Babylon.js + Electron 客户端
├── pnpm-workspace.yaml
└── package.json
```

## 快速开始

```bash
# 安装依赖
pnpm install

# 启动开发环境（同时启动三个服务）
pnpm dev

# 或分别启动
pnpm dev:game    # 游戏服务器 :2567
pnpm dev:api     # API 服务器 :3001
pnpm dev:client  # 客户端 :5173
```

## 数据库

```bash
cd packages/api-server
cp .env.example .env
# 编辑 .env 中的 DATABASE_URL
pnpm db:migrate
```

## License

MIT
