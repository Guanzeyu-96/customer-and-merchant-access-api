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

