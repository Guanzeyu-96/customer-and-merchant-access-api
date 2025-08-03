# API 数据模型

## Project 项目模型

### 数据库表结构

| 字段名 | 类型 | 约束 | 描述 |
|--------|------|------|------|
| `project_id` | INT | PRIMARY KEY | 项目ID |
| `name` | VARCHAR(255) | NOT NULL | 项目名称 |
| `chain_info` | VARCHAR(255) | NOT NULL | 项目链条信息 |
| `agent` | VARCHAR(255) | NOT NULL | 经办人 |
| `company_name` | VARCHAR(255) | NOT NULL | 企业名称 |
| `type` | ENUM('customer', 'supplier') | NOT NULL | 项目类型 |
| `stage` | INT | NOT NULL, DEFAULT 0 | 当前项目流程进度 |
| `enter_evaluations_total_score` | INT | NULL | 进入评估总分 |
| `enter_evaluations_grade` | CHAR(1) | NULL | 进入评估等级：A/B/C/D |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | 创建时间 |
| `updated_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | 更新时间 |

### TypeScript 接口定义

#### Project 完整项目对象
```typescript
interface Project {
  project_id: number;
  name: string;
  chain_info: string;
  agent: string;
  company_name: string;
  type: 'customer' | 'supplier';
  stage: number;
  enter_evaluations_total_score?: number; // 进入评估总分
  enter_evaluations_grade?: 'A' | 'B' | 'C' | 'D'; // 进入评估等级
  created_at?: Date;
  updated_at?: Date;
}
```

#### CreateProjectRequest 创建项目请求
```typescript
interface CreateProjectRequest {
  project_id: number;
  name: string;
  chain_info: string;
  agent: string;
  company_name: string;
  type: 'customer' | 'supplier';
  stage?: number; // 可选，默认为0
}
```

#### ProjectQueryParams 查询参数
```typescript
interface ProjectQueryParams {
  page?: number;        // 页码，默认1
  limit?: number;       // 每页记录数，默认10
  type?: 'customer' | 'supplier';  // 项目类型筛选
  stage?: number;       // 项目阶段筛选
  company_name?: string; // 公司名称关键字筛选
}
```

### 数据示例

#### 完整项目对象示例
```json
{
  "project_id": 1001,
  "name": "智能制造项目",
  "chain_info": "生产-加工-销售",
  "agent": "张三",
  "company_name": "科技有限公司",
  "type": "customer",
  "stage": 2,
  "created_at": "2024-01-15T08:30:00.000Z",
  "updated_at": "2024-01-16T10:45:00.000Z"
}
```

#### 创建项目请求示例
```json
{
  "project_id": 1002,
  "name": "供应链优化项目",
  "chain_info": "采购-仓储-配送",
  "agent": "李四",
  "company_name": "物流股份公司",
  "type": "supplier",
  "stage": 0
}
```

### 字段说明

#### type 项目类型
- `customer`: 客户项目
- `supplier`: 供应商项目

#### stage 项目阶段
- `0`: 初始阶段
- `1`: 进行中
- `2`: 已完成
- 更多阶段可根据业务需求扩展

### 验证规则

#### 必填字段
- `project_id`: 必须为正整数，且在数据库中唯一
- `name`: 不能为空字符串
- `chain_info`: 不能为空字符串
- `agent`: 不能为空字符串
- `company_name`: 不能为空字符串
- `type`: 必须是 `customer` 或 `supplier`

#### 可选字段
- `stage`: 如果未提供，默认值为 0

### 索引说明

为了提高查询性能，数据库中设置了以下索引：
- 主键索引：`project_id`
- 普通索引：可考虑为常用查询字段如 `type`, `stage`, `company_name` 添加索引
