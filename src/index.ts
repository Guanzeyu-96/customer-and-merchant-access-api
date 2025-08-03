import express from 'express';
import cors from 'cors';
import { testDatabaseConnection } from './config/database';
import apiRoutes from './routes';

const app = express();
const port = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 测试数据库连接
testDatabaseConnection();

// API路由
app.use('/api', apiRoutes);

// 根路径
app.get('/', (req, res) => {
  res.json({
    message: 'Customer and Merchant Access API',
    description: 'RESTful API for managing customer and supplier project evaluations',
    version: '1.0.0',
    endpoints: {
      'GET /api/projects': '获取项目列表',
      'GET /api/projects/:id': '获取单个项目',
      'POST /api/projects': '创建新项目',
      'PUT /api/projects/:id/evaluation-score': '更新项目的评估总分和等级',
      'GET /api/customer-enter-evaluations/:project_id': '根据project_id获取客户进入评估记录',
      'POST /api/customer-enter-evaluations': 'Upsert客户进入评估记录（插入或更新）',
      'POST /api/customer-enter-evaluations/evaluate/:project_id': '计算项目评估总分和等级'
    }
  });
});

// 404处理
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found'
  });
});

// 全局错误处理
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  console.log(`API Documentation available at http://localhost:${port}`);
});
