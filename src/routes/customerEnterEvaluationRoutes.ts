import { Router } from 'express';
import { CustomerEnterEvaluationController } from '../controllers/CustomerEnterEvaluationController';

const router = Router();

// GET /api/customer-enter-evaluations/:project_id - 根据project_id获取评估记录
router.get('/:project_id', CustomerEnterEvaluationController.getByProjectId);

// POST /api/customer-enter-evaluations - Upsert评估记录
router.post('/', CustomerEnterEvaluationController.upsertEvaluation);

export default router;
