import { Router } from 'express';
import { ProjectController } from '../controllers/ProjectController';

const router = Router();

// GET /api/projects - 获取项目列表（支持分页和筛选）
router.get('/', ProjectController.getProjects);

// GET /api/projects/:id - 根据ID获取单个项目
router.get('/:id', ProjectController.getProjectById);

// POST /api/projects - 创建新项目
router.post('/', ProjectController.createProject);

export default router;
