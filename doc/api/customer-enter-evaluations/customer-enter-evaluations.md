# Customer Enter Evaluations API Endpoints

## GET /api/customer-enter-evaluations/:project_id

根据项目ID获取单个客户进入评估记录。

- **URL**: `/api/customer-enter-evaluations/:project_id`
- **Method**: `GET`
- **URL参数**:
  - `project_id`: 项目ID

### 成功响应

- **状态码**: `200 OK`
- **响应内容**:
  ```json
  {
    "success": true,
    "data": {
      "project_id": 1,
      "enterprise_type": 8,
      "paid_in_capital": 7,
      "business_qualification": 7,
      "tax_situation": 8,
      "financial_status": 6,
      "social_security_payment": 7,
      "legal_disputes": 9,
      "product_standard_compliance": 8,
      "market_inquiry": 7,
      "property_rights": 8,
      "total_score": 75,
      "grade": "B",
      "created_at": "2025-08-03T08:20:37.000Z",
      "updated_at": "2025-08-03T08:20:37.000Z"
    }
  }
  ```

### 错误响应

#### 评估记录不存在 (404)
```json
{
  "success": false,
  "message": "Evaluation not found"
}
```

#### 无效的项目ID (400)
```json
{
  "success": false,
  "message": "Invalid project ID"
}
```

### 示例请求

```bash
curl -X GET 'http://localhost:3000/api/customer-enter-evaluations/1'
```

## POST /api/customer-enter-evaluations

创建或更新客户进入评估记录。

- **URL**: `/api/customer-enter-evaluations`
- **Method**: `POST`
- **请求体**:
  - `project_id`: 项目ID，必填
  - `enterprise_type`: 企业类型评分，必填
  - `paid_in_capital`: 实缴资本评分，必填
  - `business_qualification`: 经营资质情况评分，必填
  - `tax_situation`: 纳税情况评分，必填
  - `financial_status`: 财务状况评分，必填
  - `social_security_payment`: 社保缴纳评分，必填
  - `legal_disputes`: 法律纠纷评分，必填
  - `product_standard_compliance`: 产品标准合规评分，必填
  - `market_inquiry`: 市场询价评分，必填
  - `property_rights`: 财产权利评分，必填

### 成功响应

- **状态码**: `201 Created`
- **响应内容**:
  ```json
  {
    "success": true,
    "data": {
      "project_id": 1,
      "enterprise_type": 10,
      "paid_in_capital": 9,
      "business_qualification": 9,
      "tax_situation": 10,
      "financial_status": 8,
      "social_security_payment": 9,
      "legal_disputes": 10,
      "product_standard_compliance": 10,
      "market_inquiry": 9,
      "property_rights": 10,
      "total_score": 85,
      "grade": "A",
      "created_at": "2025-08-03T08:20:37.000Z",
      "updated_at": "2025-08-03T08:22:37.000Z"
    },
    "message": "Evaluation upserted successfully"
  }
  ```

### 错误响应

#### 缺少必填字段 (400)
```json
{
  "success": false,
  "message": "Missing required fields: project_id, enterprise_type, paid_in_capital"
}
```

#### 无效的项目ID (400)
```json
{
  "success": false,
  "message": "Invalid project_id. Must be a positive integer"
}
```

#### 项目不存在 (404)
```json
{
  "success": false,
  "message": "Project not found with the specified project_id"
}
```

### 示例请求

```bash
curl -X POST 'http://localhost:3000/api/customer-enter-evaluations' \
     -H 'Content-Type: application/json' \
     -d '{
       "project_id": 1,
       "enterprise_type": 10,
       "paid_in_capital": 9,
       "business_qualification": 9,
       "tax_situation": 10,
       "financial_status": 8,
       "social_security_payment": 9,
       "legal_disputes": 10,
       "product_standard_compliance": 10,
       "market_inquiry": 9,
       "property_rights": 10
     }'
```

## POST /api/customer-enter-evaluations/evaluate/:project_id

根据项目ID计算评估总分和等级。

- **URL**: `/api/customer-enter-evaluations/evaluate/:project_id`
- **Method**: `POST`
- **URL参数**:
  - `project_id`: 项目ID

### 成功响应

- **状态码**: `200 OK`
- **响应内容**:
  ```json
  {
    "success": true,
    "data": {
      "project_id": 1,
      "total_score": 75,
      "grade": "B"
    }
  }
  ```

### 错误响应

#### 项目不存在 (404)
```json
{
  "success": false,
  "message": "Project not found with the specified project_id"
}
```

#### 评估数据不存在 (404)
```json
{
  "success": false,
  "message": "Evaluation data not found for this project"
}
```

#### 无效的项目ID (400)
```json
{
  "success": false,
  "message": "Invalid project ID"
}
```

### 示例请求

```bash
curl -X POST 'http://localhost:3000/api/customer-enter-evaluations/evaluate/1'
```

### 业务逻辑

该端点执行以下步骤：

1. **获取评估数据**: 从 `customer_enter_evaluations` 表中根据 `project_id` 获取所有评分字段
2. **计算总分**: 将所有评分字段相加（空值按0计算）
3. **计算等级**: 根据总分计算对应等级
4. **返回结果**: 返回项目ID、总分和等级

## 业务逻辑说明

### 评分计算

- **总分计算**: 所有评分字段的总和
- **等级计算**: 
  - A级：> 90分
  - B级：75-90分
  - C级：60-75分
  - D级：< 60分

### 项目状态更新

创建评估记录成功后，系统会自动将对应项目的 `stage` 字段更新为 `1`，表示项目进入评估阶段。

### 数据一致性

使用数据库事务确保评估记录创建和项目状态更新的一致性。如果任一操作失败，整个事务将回滚。
