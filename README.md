# Demo Project

一个使用 TypeScript、Express 和 MySQL 的示例项目，使用 Docker Compose 和 Flyway 进行数据库迁移。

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
# 查看所有可用命令
npm run help

# 后台启动所有服务（推荐）
./auto/docker-up-detached

# 前台启动所有服务
./auto/docker-up

# 查看服务状态
./auto/docker-status

# 查看日志
./auto/docker-logs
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

### 创建新的迁移文件

1. 在 `db/migration/` 目录下创建新的 SQL 文件
2. 按照命名规则命名文件（版本号要递增）
3. 编写 SQL 迁移脚本
4. 运行 `./auto/migrate-db` 或重启服务

### 示例迁移文件

**V1__Create_users_table.sql**
```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**V2__Create_posts_table.sql**
```sql
CREATE TABLE posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT,
    user_id INT,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
```

## 项目结构

```
demo_project/
├── auto/                          # 自动化脚本
│   ├── docker-up                 # 启动 Docker 服务
│   ├── docker-up-detached        # 后台启动 Docker 服务
│   ├── docker-down               # 停止 Docker 服务
│   ├── docker-logs               # 查看日志
│   ├── docker-status             # 查看服务状态
│   ├── migrate-db                # 运行数据库迁移
│   ├── migrate-info              # 查看迁移状态
│   └── migrate-clean             # 清理数据库
├── db/
│   └── migration/                 # Flyway 迁移文件
│       ├── V1__Create_users_table.sql
│       └── V2__Create_posts_table.sql
├── src/
│   └── index.ts                  # 主应用文件
├── docker-compose.yml            # Docker Compose 配置
├── flyway-docker.conf            # Flyway Docker 配置
├── Dockerfile                    # 应用 Docker 镜像
└── package.json
```

## Docker 服务

项目包含以下 Docker 服务：

1. **db** - MySQL 8.0 数据库
2. **flyway** - Flyway 数据库迁移工具
3. **app** - Node.js 应用服务器

服务启动顺序：
1. 数据库启动并通过健康检查
2. Flyway 运行数据库迁移
3. 应用服务器启动

## 开发工作流

```bash
# 1. 启动开发环境
./auto/docker-up-detached

# 2. 查看服务状态
./auto/docker-status

# 3. 查看应用日志
./auto/docker-logs app

# 4. 创建新的迁移文件（如果需要）
# 编辑 db/migration/V3__Your_migration.sql

# 5. 运行新的迁移
./auto/migrate-db

# 6. 停止服务
./auto/docker-down
```

## 注意事项

1. **Docker 依赖**：项目完全依赖 Docker，请确保 Docker 和 Docker Compose 已安装
2. **数据持久化**：数据库数据存储在 Docker volume 中，停止容器不会丢失数据
3. **端口占用**：确保端口 3000（应用）和 3306（数据库）未被占用
4. **迁移文件**：一旦迁移被应用，请勿修改已存在的迁移文件
5. **团队协作**：所有团队成员使用相同的 Docker 环境，确保一致性
