import { pool } from '../config/database';
import { Project, CreateProjectRequest, ProjectQueryParams } from '../models/Project';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export class ProjectService {
  // 查询项目列表
  static async getProjects(params: ProjectQueryParams = {}): Promise<{ projects: Project[], total: number }> {
    const { page = 1, limit = 10, type, stage, company_name } = params;
    const offset = (page - 1) * limit;
    
    let whereClause = '';
    const queryParams: any[] = [];
    const conditions: string[] = [];
    
    // 构建WHERE条件
    if (type) {
      conditions.push('type = ?');
      queryParams.push(type);
    }
    
    if (stage !== undefined) {
      conditions.push('stage = ?');
      queryParams.push(stage);
    }
    
    if (company_name) {
      conditions.push('company_name LIKE ?');
      queryParams.push(`%${company_name}%`);
    }
    
    if (conditions.length > 0) {
      whereClause = `WHERE ${conditions.join(' AND ')}`;
    }
    
    // 查询总数
    const countQuery = `SELECT COUNT(*) as total FROM projects ${whereClause}`;
    const [countResult] = await pool.execute<RowDataPacket[]>(countQuery, queryParams);
    const total = countResult[0].total;
    
    // 查询项目列表
    const query = `
      SELECT project_id, name, chain_info, agent, company_name, type, stage, enter_evaluations_total_score, enter_evaluations_grade, created_at, updated_at
      FROM projects 
      ${whereClause}
      ORDER BY created_at DESC 
      LIMIT ${limit} OFFSET ${offset}
    `;
    
    const [rows] = await pool.execute<RowDataPacket[]>(query, queryParams);
    
    return {
      projects: rows as Project[],
      total
    };
  }
  
  // 根据ID查询单个项目
  static async getProjectById(projectId: number): Promise<Project | null> {
    const query = `
      SELECT project_id, name, chain_info, agent, company_name, type, stage, enter_evaluations_total_score, enter_evaluations_grade, created_at, updated_at
      FROM projects 
      WHERE project_id = ?
    `;
    
    const [rows] = await pool.execute<RowDataPacket[]>(query, [projectId]);
    
    if (rows.length === 0) {
      return null;
    }
    
    return rows[0] as Project;
  }
  
  // 创建新项目
  static async createProject(projectData: CreateProjectRequest): Promise<Project> {
    const { project_id, name, chain_info, agent, company_name, type, stage = 0 } = projectData;
    
    const query = `
      INSERT INTO projects (project_id, name, chain_info, agent, company_name, type, stage)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    
    await pool.execute<ResultSetHeader>(query, [
      project_id, name, chain_info, agent, company_name, type, stage
    ]);
    
    // 返回创建的项目
    const createdProject = await this.getProjectById(project_id);
    if (!createdProject) {
      throw new Error('Failed to retrieve created project');
    }
    
    return createdProject;
  }
  
  // 更新项目的评估总分和等级
  static async updateEnterEvaluationScoreAndGrade(projectId: number, totalScore: number, grade: 'A' | 'B' | 'C' | 'D'): Promise<Project | null> {
    // 先检查项目是否存在
    const existingProject = await this.getProjectById(projectId);
    if (!existingProject) {
      return null;
    }
    
    const query = `
      UPDATE projects 
      SET enter_evaluations_total_score = ?, 
          enter_evaluations_grade = ?, 
          updated_at = CURRENT_TIMESTAMP 
      WHERE project_id = ?
    `;
    
    await pool.execute<ResultSetHeader>(query, [totalScore, grade, projectId]);
    
    // 返回更新后的项目
    const updatedProject = await this.getProjectById(projectId);
    return updatedProject;
  }
}
