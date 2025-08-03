# Customer and Merchant Access API

客户和商户准入评估API系统，使用 TypeScript、Express 和 MySQL 构建，提供项目管理和评估功能，使用 Docker Compose 和 Flyway 进行数据库迁移。

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置数据库

数据库配置在 `flyway-docker.conf` 和 `docker-compose.yml` 中已预设好，默认配置：
- 数据库：testdb
- 用户名：user
- 密码：password

如需修改，请编辑 `flyway-docker.conf` 和 `docker-compose.yml` 文件。

### 3. 启动项目

使用 Docker Compose 启动所有服务（包括自动数据库迁移）：

```bash
# 前台启动所有服务
./auto/docker-up

```

## Docker Flyway 数据库迁移

### 迁移文件命名规则

迁移文件必须遵循以下命名规则：
- `V{版本号}__{描述}.sql`
- 例如：`V1__Create_users_table.sql`、`V2__Add_email_index.sql`

### 可用的迁移命令

```bash
# 运行数据库迁移
./auto/migrate-db

# 查看迁移状态
./auto/migrate-info

# 清空数据库（危险操作！）
./auto/migrate-clean
```

## 项目结构

```
src/
├── config/
│   └── database.ts          # 数据库配置和连接池
├── models/
│   └── Project.ts           # Project数据模型和接口定义
├── services/
│   └── ProjectService.ts    # 数据访问层，处理数据库操作
├── controllers/  
│   └── ProjectController.ts # 控制器层，处理HTTP请求响应
├── routes/
│   ├── index.ts            # 主路由文件
│   └── projectRoutes.ts    # Project相关路由
└── index.ts                # 应用入口文件
```
