# Projects API Documentation

## GET /api/projects

获取项目列表，支持分页和筛选。

- **URL**: `/api/projects`
- **Method**: `GET`
- **URL参数**:
  - `page`: 页码，可选，默认值：1
  - `limit`: 每页记录数，可选，默认值：10
  - `type`: 类型（`customer` 或 `supplier`），可选
  - `stage`: 项目阶段，可选
  - `company_name`: 公司名称关键字，可选

### 成功响应

- **状态码**: `200 OK`
- **响应内容**:
  ```json
  {
    "success": true,
    "data": [
      {
        "project_id": 1,
        "name": "项目名称",
        "chain_info": "链条信息",
        "agent": "经办人",
        "company_name": "企业名称",
        "type": "customer",
        "stage": 0
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 100,
      "totalPages": 10
    }
  }
  ```

### 示例请求

```bash
curl -X GET 'http://localhost:3000/api/projects?page=1&limit=10'
```

## GET /api/projects/:id

根据ID获取单个项目。

- **URL**: `/api/projects/:id`
- **Method**: `GET`
- **URL参数**: 
  - `id`: 项目ID

### 成功响应

- **状态码**: `200 OK`
- **响应内容**:
  ```json
  {
    "success": true,
    "data": {
      "project_id": 1,
      "name": "项目名称",
      "chain_info": "链条信息",
      "agent": "经办人",
      "company_name": "企业名称",
      "type": "customer",
      "stage": 0
    }
  }
  ```

### 示例请求

```bash
curl -X GET 'http://localhost:3000/api/projects/1'
```

## POST /api/projects

创建新项目。

- **URL**: `/api/projects`
- **Method**: `POST`
- **请求体**:
  - `project_id`: 项目ID，必填
  - `name`: 项目名称，必填
  - `chain_info`: 链条信息，必填
  - `agent`: 经办人，必填
  - `company_name`: 企业名称，必填
  - `type`: 类型（`customer` 或 `supplier`），必填
  - `stage`: 项目阶段，可选，默认值：0

### 成功响应

- **状态码**: `201 Created`
- **响应内容**:
  ```json
  {
    "success": true,
    "data": {
      "project_id": 1,
      "name": "项目名称",
      "chain_info": "链条信息",
      "agent": "经办人",
      "company_name": "企业名称",
      "type": "customer",
      "stage": 0
    },
    "message": "Project created successfully"
  }
  ```

### 示例请求

```bash
curl -X POST 'http://localhost:3000/api/projects' \
     -H 'Content-Type: application/json' \
     -d '{
       "project_id": 123,
       "name": "新项目",
       "chain_info": "链条信息",
       "agent": "经办人",
       "company_name": "企业名称",
       "type": "customer"
     }'
```

## PUT /api/projects/:id/enter-evaluation-score

更新项目的客户进入评估总分和等级。

- **URL**: `/api/projects/:id/enter-evaluation-score`
- **Method**: `PUT`
- **URL参数**: 
  - `id`: 项目ID，必填
- **请求体**:
  - `total_score`: 评估总分，必填，非负整数
  - `grade`: 评估等级，必填，可选值：`A`、`B`、`C`、`D`

### 成功响应

- **状态码**: `200 OK`
- **响应内容**:
  ```json
  {
    "success": true,
    "data": {
      "project_id": 1,
      "name": "项目名称",
      "chain_info": "链条信息",
      "agent": "经办人",
      "company_name": "企业名称",
      "type": "customer",
      "stage": 0,
      "enter_evaluations_total_score": 95,
      "enter_evaluations_grade": "A",
      "created_at": "2025-08-03T09:26:17.000Z",
      "updated_at": "2025-08-03T09:45:49.000Z"
    },
    "message": "Project enter evaluation score and grade updated successfully"
  }
  ```

### 错误响应

#### 项目不存在
- **状态码**: `404 Not Found`
- **响应内容**:
  ```json
  {
    "success": false,
    "message": "Project not found"
  }
  ```

#### 参数验证失败
- **状态码**: `400 Bad Request`
- **响应内容**:
  ```json
  {
    "success": false,
    "message": "Invalid total_score. Must be a non-negative integer"
  }
  ```
  
  或
  
  ```json
  {
    "success": false,
    "message": "Invalid grade. Must be one of: A, B, C, D"
  }
  ```
  
  或
  
  ```json
  {
    "success": false,
    "message": "Missing required fields: total_score, grade"
  }
  ```

### 业务逻辑说明

- 该接口用于更新项目表中的 `enter_evaluations_total_score` 和 `enter_evaluations_grade` 字段
- `total_score` 必须是非负整数
- `grade` 必须是以下值之一：
  - `A`: 优秀（通常对应90分以上）
  - `B`: 良好（通常对应75-90分）
  - `C`: 合格（通常对应60-75分）
  - `D`: 不合格（通常对应60分以下）
- 更新成功后会自动更新项目的 `updated_at` 时间戳

### 示例请求

```bash
# 更新项目1的评估分数为95分，等级为A
curl -X PUT 'http://localhost:3000/api/projects/1/enter-evaluation-score' \
     -H 'Content-Type: application/json' \
     -d '{
       "total_score": 95,
       "grade": "A"
     }'
```

```bash
# 更新项目1的评估分数为68分，等级为C
curl -X PUT 'http://localhost:3000/api/projects/1/enter-evaluation-score' \
     -H 'Content-Type: application/json' \
     -d '{
       "total_score": 68,
       "grade": "C"
     }'
```

