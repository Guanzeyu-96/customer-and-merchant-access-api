import { Router } from 'express';
import projectRoutes from './projectRoutes';

const router = Router();

// 注册项目相关路由
router.use('/projects', projectRoutes);

export default router;
