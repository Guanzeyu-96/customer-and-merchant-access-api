import { Request, Response } from 'express';
import { CustomerEnterEvaluationService } from '../services/CustomerEnterEvaluationService';
import { UpsertCustomerEnterEvaluationRequest } from '../models/CustomerEnterEvaluation';

export class CustomerEnterEvaluationController {
  // GET /api/customer-enter-evaluations/:project_id
  static async getByProjectId(req: Request, res: Response): Promise<void> {
    try {
      const projectId = parseInt(req.params.project_id);
      
      if (isNaN(projectId)) {
        res.status(400).json({
          success: false,
          message: 'Invalid project ID'
        });
        return;
      }

      const evaluation = await CustomerEnterEvaluationService.getByProjectId(projectId);
      
      if (!evaluation) {
        res.status(404).json({
          success: false,
          message: 'Evaluation not found'
        });
        return;
      }

      res.json({
        success: true,
        data: evaluation
      });
    } catch (error) {
      console.error('Error getting evaluation by project ID:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  // POST /api/customer-enter-evaluations
  static async upsertEvaluation(req: Request, res: Response): Promise<void> {
    try {
      const evaluationData: UpsertCustomerEnterEvaluationRequest = req.body;
      
      // 验证project_id是否为有效数字
      if (!Number.isInteger(evaluationData.project_id) || evaluationData.project_id <= 0) {
        res.status(400).json({
          success: false,
          message: 'Invalid project_id. Must be a positive integer'
        });
        return;
      }

      // 验证项目是否存在
      const projectExists = await CustomerEnterEvaluationService.validateProjectExists(evaluationData.project_id);
      if (!projectExists) {
        res.status(404).json({
          success: false,
          message: 'Project not found with the specified project_id'
        });
        return;
      }

      const updatedEvaluation = await CustomerEnterEvaluationService.upsert(evaluationData);
      
      res.status(200).json({
        success: true,
        data: updatedEvaluation,
        message: 'Evaluation upserted successfully'
      });
    } catch (error) {
      console.error('Error upserting evaluation:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  // POST /api/customer-enter-evaluations/evaluate/:project_id
  static async evaluateByProjectId(req: Request, res: Response): Promise<void> {
    try {
      const projectId = parseInt(req.params.project_id);
      
      if (isNaN(projectId)) {
        res.status(400).json({
          success: false,
          message: 'Invalid project ID'
        });
        return;
      }

      // 验证项目是否存在
      const projectExists = await CustomerEnterEvaluationService.validateProjectExists(projectId);
      if (!projectExists) {
        res.status(404).json({
          success: false,
          message: 'Project not found with the specified project_id'
        });
        return;
      }

      const evaluationResult = await CustomerEnterEvaluationService.evaluate(projectId);
      
      if (!evaluationResult) {
        res.status(404).json({
          success: false,
          message: 'Evaluation data not found for this project'
        });
        return;
      }

      res.json({
        success: true,
        data: evaluationResult
      });
    } catch (error) {
      console.error('Error evaluating project:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }
}
