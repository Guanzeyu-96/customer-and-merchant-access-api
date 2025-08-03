# API 数据模型

## CustomerEnterEvaluation 客户进入评估模型

### 数据库表结构

| 字段名 | 类型 | 约束 | 描述 |
|--------|------|------|------|
| `project_id` | INT | PRIMARY KEY, FOREIGN KEY | 项目ID，关联projects表 |
| `enterprise_type` | INT | NULL | 企业类型评分 |
| `paid_in_capital` | INT | NULL | 实缴资本评分 |
| `business_qualification` | INT | NULL | 经营资质情况评分 |
| `tax_situation` | INT | NULL | 纳税情况评分 |
| `financial_status` | INT | NULL | 财务状况评分 |
| `social_security_payment` | INT | NULL | 社保缴纳评分 |
| `legal_disputes` | INT | NULL | 法律纠纷评分 |
| `product_standard_compliance` | INT | NULL | 产品标准合规评分 |
| `market_inquiry` | INT | NULL | 市场询价评分 |
| `property_rights` | INT | NULL | 财产权利评分 |
| `total_score` | INT | NULL | 总分（自动计算） |
| `grade` | CHAR(1) | NULL | 等级：A/B/C/D（自动计算） |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | 创建时间 |
| `updated_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | 更新时间 |

### TypeScript 接口定义

#### CustomerEnterEvaluation 完整评估对象
```typescript
interface CustomerEnterEvaluation {
  project_id: number;
  enterprise_type?: number;          // 企业类型评分
  paid_in_capital?: number;          // 实缴资本评分
  business_qualification?: number;   // 经营资质情况评分
  tax_situation?: number;            // 纳税情况评分
  financial_status?: number;         // 财务状况评分
  social_security_payment?: number;  // 社保缴纳评分
  legal_disputes?: number;           // 法律纠纷评分
  product_standard_compliance?: number; // 产品标准合规评分
  market_inquiry?: number;           // 市场询价评分
  property_rights?: number;          // 财产权利评分
  total_score?: number;              // 总分
  grade?: 'A' | 'B' | 'C' | 'D';     // 等级
  created_at?: Date;
  updated_at?: Date;
}
```

#### UpsertCustomerEnterEvaluationRequest 创建/更新请求
```typescript
interface UpsertCustomerEnterEvaluationRequest {
  project_id: number;                // 项目ID，必填
  enterprise_type: number;           // 企业类型评分，必填
  paid_in_capital: number;           // 实缴资本评分，必填
  business_qualification: number;    // 经营资质情况评分，必填
  tax_situation: number;             // 纳税情况评分，必填
  financial_status: number;          // 财务状况评分，必填
  social_security_payment: number;   // 社保缴纳评分，必填
  legal_disputes: number;            // 法律纠纷评分，必填
  product_standard_compliance: number; // 产品标准合规评分，必填
  market_inquiry: number;            // 市场询价评分，必填
  property_rights: number;           // 财产权利评分，必填
}
```

### 数据示例

#### 完整评估对象示例
```json
{
  "project_id": 1,
  "enterprise_type": 9,
  "paid_in_capital": 8,
  "business_qualification": 8,
  "tax_situation": 9,
  "financial_status": 7,
  "social_security_payment": 8,
  "legal_disputes": 10,
  "product_standard_compliance": 9,
  "market_inquiry": 8,
  "property_rights": 9,
  "total_score": 85,
  "grade": "B",
  "created_at": "2025-08-03T08:20:37.000Z",
  "updated_at": "2025-08-03T08:22:37.000Z"
}
```

#### 创建/更新请求示例
```json
{
  "project_id": 1,
  "enterprise_type": 9,
  "paid_in_capital": 8,
  "business_qualification": 8,
  "tax_situation": 9,
  "financial_status": 7,
  "social_security_payment": 8,
  "legal_disputes": 10,
  "product_standard_compliance": 9,
  "market_inquiry": 8,
  "property_rights": 9
}
```

### 字段说明

#### 评分字段
所有评分字段都是整数类型，通常在0-10分范围内：

- `enterprise_type`: 企业类型评分
- `paid_in_capital`: 实缴资本评分
- `business_qualification`: 经营资质情况评分
- `tax_situation`: 纳税情况评分
- `financial_status`: 财务状况评分
- `social_security_payment`: 社保缴纳评分
- `legal_disputes`: 法律纠纷评分
- `product_standard_compliance`: 产品标准合规评分
- `market_inquiry`: 市场询价评分
- `property_rights`: 财产权利评分

#### 自动计算字段

- `total_score`: 所有评分字段的总和
- `grade`: 根据总分自动计算的等级
  - A级：> 90分
  - B级：75-90分
  - C级：60-75分
  - D级：< 60分

### 验证规则

#### 必填字段
在创建/更新请求中，以下字段为必填：
- `project_id`: 必须为正整数，且对应的项目必须存在
- 所有评分字段都必须提供

#### 数据类型
- 所有评分字段必须为整数
- `project_id` 必须为正整数

### 索引说明

为了提高查询性能，数据库中设置了以下索引：
- 主键索引：`project_id`
- 普通索引：`idx_grade`（等级）
- 普通索引：`idx_total_score`（总分）

### 外键约束

- `project_id` 字段与 `projects` 表的 `project_id` 字段建立外键关系
- 支持级联删除和更新
