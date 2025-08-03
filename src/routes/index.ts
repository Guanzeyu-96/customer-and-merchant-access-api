import { Router } from 'express';
import projectRoutes from './projectRoutes';
import customerEnterEvaluationRoutes from './customerEnterEvaluationRoutes';

const router = Router();

// 注册项目相关路由
router.use('/projects', projectRoutes);

// 注册客户进入评估相关路由
router.use('/customer-enter-evaluations', customerEnterEvaluationRoutes);

export default router;
