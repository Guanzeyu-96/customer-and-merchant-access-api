import { Request, Response } from 'express';
import { ProjectService } from '../services/ProjectService';
import { CreateProjectRequest, ProjectQueryParams, UpdateEvaluationScoreRequest } from '../models/Project';

export class ProjectController {
  // GET /api/projects - 获取项目列表
  static async getProjects(req: Request, res: Response): Promise<void> {
    try {
      const queryParams: ProjectQueryParams = {
        page: req.query.page ? parseInt(req.query.page as string) : undefined,
        limit: req.query.limit ? parseInt(req.query.limit as string) : undefined,
        type: req.query.type as 'customer' | 'supplier' | undefined,
        stage: req.query.stage ? parseInt(req.query.stage as string) : undefined,
        company_name: req.query.company_name as string | undefined
      };

      const result = await ProjectService.getProjects(queryParams);
      
      res.json({
        success: true,
        data: result.projects,
        pagination: {
          page: queryParams.page || 1,
          limit: queryParams.limit || 10,
          total: result.total,
          totalPages: Math.ceil(result.total / (queryParams.limit || 10))
        }
      });
    } catch (error) {
      console.error('Error getting projects:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  // GET /api/projects/:id - 获取单个项目
  static async getProjectById(req: Request, res: Response): Promise<void> {
    try {
      const projectId = parseInt(req.params.id);
      
      if (isNaN(projectId)) {
        res.status(400).json({
          success: false,
          message: 'Invalid project ID'
        });
        return;
      }

      const project = await ProjectService.getProjectById(projectId);
      
      if (!project) {
        res.status(404).json({
          success: false,
          message: 'Project not found'
        });
        return;
      }

      res.json({
        success: true,
        data: project
      });
    } catch (error) {
      console.error('Error getting project by ID:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  // POST /api/projects - 创建新项目
  static async createProject(req: Request, res: Response): Promise<void> {
    try {
      const projectData: CreateProjectRequest = req.body;
      
      // 基本验证
      if (!projectData.project_id || !projectData.name || !projectData.chain_info || 
          !projectData.agent || !projectData.company_name || !projectData.type) {
        res.status(400).json({
          success: false,
          message: 'Missing required fields: project_id, name, chain_info, agent, company_name, type'
        });
        return;
      }

      if (!['customer', 'supplier'].includes(projectData.type)) {
        res.status(400).json({
          success: false,
          message: 'Invalid type. Must be either "customer" or "supplier"'
        });
        return;
      }

      const newProject = await ProjectService.createProject(projectData);
      
      res.status(201).json({
        success: true,
        data: newProject,
        message: 'Project created successfully'
      });
    } catch (error) {
      console.error('Error creating project:', error);
      
      // 处理重复主键错误
      if (error instanceof Error && error.message.includes('Duplicate entry')) {
        res.status(409).json({
          success: false,
          message: 'Project with this ID already exists'
        });
        return;
      }
      
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  // PUT /api/projects/:id/evaluation-score - 更新项目的评估总分和等级
  static async updateEnterEvaluationScore(req: Request, res: Response): Promise<void> {
    try {
      const projectId = parseInt(req.params.id);
      
      if (isNaN(projectId)) {
        res.status(400).json({
          success: false,
          message: 'Invalid project ID'
        });
        return;
      }

      const updateData: UpdateEvaluationScoreRequest = req.body;
      
      // 基本验证
      if (updateData.total_score === undefined || !updateData.grade) {
        res.status(400).json({
          success: false,
          message: 'Missing required fields: total_score, grade'
        });
        return;
      }

      // 验证total_score是否为数字
      if (!Number.isInteger(updateData.total_score) || updateData.total_score < 0) {
        res.status(400).json({
          success: false,
          message: 'Invalid total_score. Must be a non-negative integer'
        });
        return;
      }

      // 验证grade是否为有效值
      if (!['A', 'B', 'C', 'D'].includes(updateData.grade)) {
        res.status(400).json({
          success: false,
          message: 'Invalid grade. Must be one of: A, B, C, D'
        });
        return;
      }

      const updatedProject = await ProjectService.updateEnterEvaluationScoreAndGrade(
        projectId, 
        updateData.total_score, 
        updateData.grade
      );
      
      if (!updatedProject) {
        res.status(404).json({
          success: false,
          message: 'Project not found'
        });
        return;
      }

      res.json({
        success: true,
        data: updatedProject,
        message: 'Project enter evaluation score and grade updated successfully'
      });
    } catch (error) {
      console.error('Error updating project enter evaluation score:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }
}
