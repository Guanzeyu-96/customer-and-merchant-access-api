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
| 404 | Not Found | 资源不存在 | 评估记录不存在、项目不存在、API路径不存在 |
| 500 | Internal Server Error | 服务器内部错误 | 数据库连接失败、未捕获的异常 |

## 错误类型详细说明

### 1. 参数验证错误 (400)

#### 缺少必填字段
```json
{
  "success": false,
  "message": "Missing required fields: project_id, enterprise_type, paid_in_capital"
}
```

#### 无效的项目ID
```json
{
  "success": false,
  "message": "Invalid project ID"
}
```

#### 项目ID必须为正整数
```json
{
  "success": false,
  "message": "Invalid project_id. Must be a positive integer"
}
```

#### 参数包含undefined值
```json
{
  "success": false,
  "message": "Internal server error",
  "error": "Bind parameters must not contain undefined. To pass SQL NULL specify JS null"
}
```

### 2. 资源不存在错误 (404)

#### 评估记录不存在
```json
{
  "success": false,
  "message": "Evaluation not found"
}
```

#### 评估数据不存在（evaluate端点）
```json
{
  "success": false,
  "message": "Evaluation data not found for this project"
}
```

#### 项目不存在
```json
{
  "success": false,
  "message": "Project not found with the specified project_id"
}
```

#### API端点不存在
```json
{
  "success": false,
  "message": "API endpoint not found"
}
```

### 3. 服务器错误 (500)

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

#### 创建失败
```json
{
  "success": false,
  "message": "Internal server error",
  "error": "Failed to retrieve upserted evaluation"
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
async function createEvaluation(evaluationData) {
  try {
    const response = await fetch('/api/customer-enter-evaluations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(evaluationData)
    });
    
    const result = await response.json();
    
    if (!response.ok) {
      switch (response.status) {
        case 400:
          console.error('参数错误:', result.message);
          // 提示用户检查输入参数
          break;
        case 404:
          console.error('资源不存在:', result.message);
          // 提示用户相关项目不存在
          break;
        case 500:
          console.error('服务器错误:', result.error);
          // 提示用户稍后重试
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

### 创建/更新评估时的常见错误

1. **项目不存在**
   - 状态码：404
   - 解决方案：先确认项目ID是否正确，或先创建项目

2. **必填字段缺失**
   - 状态码：400
   - 解决方案：检查请求体是否包含所有必填的评分字段

3. **项目ID格式错误**
   - 状态码：400
   - 解决方案：确保项目ID为有效的正整数

4. **包含undefined值**
   - 状态码：500
   - 解决方案：确保所有评分字段都有有效的数值，不能为undefined

### 查询评估时的常见错误

1. **评估记录不存在**
   - 状态码：404
   - 解决方案：确认项目ID是否正确，或先创建评估记录

2. **项目ID格式错误**
   - 状态码：400
   - 解决方案：确保URL参数中的项目ID为有效的数字

## 开发调试

在开发环境中，错误响应会包含更详细的错误信息。在生产环境中，为了安全考虑，会隐藏敏感的错误详情。

### 调试技巧

1. **查看完整错误信息**：在开发环境中注意查看 `error` 字段的详细信息
2. **检查数据库日志**：对于数据库相关错误，查看数据库日志可以获得更多信息
3. **使用API测试工具**：使用Postman或curl等工具测试API，确保请求格式正确
4. **验证数据完整性**：确保所有必填字段都包含有效值
