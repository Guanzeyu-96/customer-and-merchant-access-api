# Customer Enter Evaluations API Documentation

## 概述

客户进入评估系统的RESTful API，提供评估记录的查询和创建/更新功能。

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
| 500 | 服务器内部错误 |

## API列表

### Customer Enter Evaluations 客户进入评估

| 方法 | 路径 | 描述 | 文档链接 |
|------|------|------|----------|
| GET | `/api/customer-enter-evaluations/:project_id` | 根据项目ID获取评估记录 | [详情](./customer-enter-evaluations.md#get-customer-enter-evaluation-by-project-id) |
| POST | `/api/customer-enter-evaluations` | 创建或更新评估记录 | [详情](./customer-enter-evaluations.md#post-api-customer-enter-evaluations) |
| POST | `/api/customer-enter-evaluations/evaluate/:project_id` | 计算项目评估总分和等级 | [详情](./customer-enter-evaluations.md#post-api-customer-enter-evaluations-evaluate-project_id) |

## 数据模型

详见 [数据模型文档](./models.md)。

## 错误处理

API会返回详细的错误信息，详见 [错误处理文档](./errors.md)。

## 开发环境

启动开发服务器后，可以访问：
- API根路径：`http://localhost:3000/`
- 评估记录示例：`http://localhost:3000/api/customer-enter-evaluations/1`
