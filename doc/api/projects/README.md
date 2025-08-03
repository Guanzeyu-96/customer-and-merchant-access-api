# Customer and Merchant Access API Documentation

## 概述

客户和商户准入评估API系统的RESTful API，提供项目管理和评估功能。

## 基础信息

- **Base URL**: `http://localhost:3000/api`
- **版本**: v1.0.0
- **认证**: 暂无（后续可添加）

## 响应格式

所有API响应都遵循统一的JSON格式：

### 成功响应
```json
{
  "success": true,
  "data": {}, // 具体数据
  "message": "操作成功信息"
}
```

### 错误响应
```json
{
  "success": false,
  "message": "错误信息",
  "error": "详细错误描述"
}
```

## HTTP状态码

| 状态码 | 说明 |
|--------|------|
| 200 | 请求成功 |
| 201 | 创建成功 |
| 400 | 请求参数错误 |
| 404 | 资源不存在 |
| 409 | 资源冲突（如ID重复） |
| 500 | 服务器内部错误 |

## API列表

### Projects 项目管理

| 方法 | 路径 | 描述 | 文档链接 |
|------|------|------|----------|
| GET | `/api/projects` | 获取项目列表 | [详情](./projects.md#get-projects) |
| GET | `/api/projects/:id` | 获取单个项目 | [详情](./projects.md#get-project-by-id) |
| POST | `/api/projects` | 创建新项目 | [详情](./projects.md#create-project) |
| PUT | `/api/projects/:id/enter-evaluation-score` | 更新项目评估分数和等级 | [详情](./projects.md#update-enter-evaluation-score) |

## 数据模型

详见各个API文档中的数据模型说明。

## 错误处理

API会返回详细的错误信息，包括：
- 参数验证错误
- 数据库操作错误
- 业务逻辑错误

## 开发环境

启动开发服务器后，可以访问：
- API根路径：`http://localhost:3000/`
- 项目列表：`http://localhost:3000/api/projects`
