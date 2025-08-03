# API 错误处理文档

## 错误响应格式

所有API错误都遵循统一的响应格式：

```json
{
  "success": false,
  "message": "用户友好的错误信息",
  "error": "详细的技术错误信息"
}
```

## HTTP 状态码

| 状态码 | 名称 | 描述 | 使用场景 |
|--------|------|------|----------|
| 400 | Bad Request | 请求参数错误 | 参数验证失败、请求格式错误 |
| 404 | Not Found | 资源不存在 | 请求的项目ID不存在、API路径不存在 |
| 409 | Conflict | 资源冲突 | 项目ID已存在 |
| 500 | Internal Server Error | 服务器内部错误 | 数据库连接失败、未捕获的异常 |

## 错误类型详细说明

### 1. 参数验证错误 (400)

#### 缺少必填字段
```json
{
  "success": false,
  "message": "Missing required fields: project_id, name, chain_info, agent, company_name, type"
}
```

#### 无效的项目ID
```json
{
  "success": false,
  "message": "Invalid project ID"
}
```

#### 无效的项目类型
```json
{
  "success": false,
  "message": "Invalid type. Must be either \"customer\" or \"supplier\""
}
```

### 2. 资源不存在错误 (404)

#### 项目不存在
```json
{
  "success": false,
  "message": "Project not found"
}
```

#### API端点不存在
```json
{
  "success": false,
  "message": "API endpoint not found"
}
```

### 3. 资源冲突错误 (409)

#### 项目ID重复
```json
{
  "success": false,
  "message": "Project with this ID already exists"
}
```

### 4. 服务器错误 (500)

#### 数据库连接错误
```json
{
  "success": false,
  "message": "Internal server error",
  "error": "Database connection failed"
}
```

#### 未知错误
```json
{
  "success": false,
  "message": "Internal server error",
  "error": "Something went wrong"
}
```

## 错误处理最佳实践

### 客户端处理建议

1. **检查 HTTP 状态码**：根据状态码进行不同的处理逻辑
2. **解析错误消息**：显示 `message` 字段给用户
3. **记录详细错误**：将 `error` 字段记录到日志中便于调试
4. **重试机制**：对于 5xx 错误可以考虑重试

### 示例错误处理代码

```javascript
async function createProject(projectData) {
  try {
    const response = await fetch('/api/projects', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(projectData)
    });
    
    const result = await response.json();
    
    if (!response.ok) {
      switch (response.status) {
        case 400:
          console.error('参数错误:', result.message);
          break;
        case 409:
          console.error('项目ID已存在:', result.message);
          break;
        case 500:
          console.error('服务器错误:', result.error);
          break;
        default:
          console.error('未知错误:', result.message);
      }
      throw new Error(result.message);
    }
    
    return result.data;
  } catch (error) {
    console.error('请求失败:', error);
    throw error;
  }
}
```

## 常见错误场景

### 创建项目时的常见错误

1. **project_id 已存在**
   - 状态码：409
   - 解决方案：使用不同的项目ID或先查询是否存在

2. **必填字段缺失**
   - 状态码：400
   - 解决方案：检查请求体是否包含所有必填字段

3. **type 字段值无效**
   - 状态码：400
   - 解决方案：确保 type 为 "customer" 或 "supplier"

### 查询项目时的常见错误

1. **项目ID不存在**
   - 状态码：404
   - 解决方案：先通过列表API确认项目是否存在

2. **项目ID格式错误**
   - 状态码：400
   - 解决方案：确保项目ID为有效的数字

## 开发调试

在开发环境中，错误响应会包含更详细的错误信息。在生产环境中，为了安全考虑，会隐藏敏感的错误详情。
