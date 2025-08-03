import { pool } from '../config/database';
import { CustomerEnterEvaluation, UpsertCustomerEnterEvaluationRequest, calculateGrade, calculateTotalScore } from '../models/CustomerEnterEvaluation';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export class CustomerEnterEvaluationService {
  // 根据project_id查询评估记录
  static async getByProjectId(projectId: number): Promise<CustomerEnterEvaluation | null> {
    const query = `
      SELECT project_id, enterprise_type, paid_in_capital, business_qualification, 
             tax_situation, financial_status, social_security_payment, legal_disputes, 
             product_standard_compliance, market_inquiry, property_rights, 
             created_at, updated_at 
      FROM customer_enter_evaluations 
      WHERE project_id = ?
    `;
    
    const [rows] = await pool.execute<RowDataPacket[]>(query, [projectId]);
    
    if (rows.length === 0) {
      return null;
    }
    
    return rows[0] as CustomerEnterEvaluation;
  }
  
  // Upsert操作：插入或更新评估记录
  static async upsert(evaluationData: UpsertCustomerEnterEvaluationRequest): Promise<CustomerEnterEvaluation> {
    const {
      project_id,
      enterprise_type,
      paid_in_capital,
      business_qualification,
      tax_situation,
      financial_status,
      social_security_payment,
      legal_disputes,
      product_standard_compliance,
      market_inquiry,
      property_rights
    } = evaluationData;
    
    // 计算总分和等级
    const totalScore = calculateTotalScore({
      enterprise_type,
      paid_in_capital,
      business_qualification,
      tax_situation,
      financial_status,
      social_security_payment,
      legal_disputes,
      product_standard_compliance,
      market_inquiry,
      property_rights
    });

    const grade = calculateGrade(totalScore);

    // 开始事务
    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();
      
      // 1. 插入或更新评估记录
      const upsertEvaluationQuery = `
        INSERT INTO customer_enter_evaluations (
          project_id, enterprise_type, paid_in_capital, business_qualification,
          tax_situation, financial_status, social_security_payment, legal_disputes,
          product_standard_compliance, market_inquiry, property_rights
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          enterprise_type = VALUES(enterprise_type),
          paid_in_capital = VALUES(paid_in_capital),
          business_qualification = VALUES(business_qualification),
          tax_situation = VALUES(tax_situation),
          financial_status = VALUES(financial_status),
          social_security_payment = VALUES(social_security_payment),
          legal_disputes = VALUES(legal_disputes),
          product_standard_compliance = VALUES(product_standard_compliance),
          market_inquiry = VALUES(market_inquiry),
          property_rights = VALUES(property_rights),
          updated_at = CURRENT_TIMESTAMP
      `;
      
      await connection.execute<ResultSetHeader>(upsertEvaluationQuery, [
        project_id, enterprise_type, paid_in_capital, business_qualification,
        tax_situation, financial_status, social_security_payment, legal_disputes,
        product_standard_compliance, market_inquiry, property_rights
      ]);
      
      // 2. 更新projects表中的总分和等级
      const updateProjectQuery = `
        UPDATE projects 
        SET enter_evaluations_total_score = ?, 
            enter_evaluations_grade = ?, 
            updated_at = CURRENT_TIMESTAMP 
        WHERE project_id = ?
      `;
      
      await connection.execute<ResultSetHeader>(updateProjectQuery, [totalScore, grade, project_id]);
      
      // 提交事务
      await connection.commit();
      
    } catch (error) {
      // 回滚事务
      await connection.rollback();
      throw error;
    } finally {
      // 释放连接
      connection.release();
    }
    
    // 返回更新后的评估记录
    const updatedEvaluation = await this.getByProjectId(project_id);
    if (!updatedEvaluation) {
      throw new Error('Failed to retrieve upserted evaluation');
    }
    
    return updatedEvaluation;
  }
  
  // 验证项目是否存在
  static async validateProjectExists(projectId: number): Promise<boolean> {
    const query = `SELECT 1 FROM projects WHERE project_id = ? LIMIT 1`;
    const [rows] = await pool.execute<RowDataPacket[]>(query, [projectId]);
    return rows.length > 0;
  }
  
  // 评估方法：根据项目ID计算总分和等级
  static async evaluate(projectId: number): Promise<{ project_id: number; total_score: number; grade: 'A' | 'B' | 'C' | 'D' } | null> {
    // 从customer_enter_evaluations表中获取评估数据
    const evaluation = await this.getByProjectId(projectId);
    
    if (!evaluation) {
      return null;
    }
    
    // 计算总分
    const totalScore = calculateTotalScore({
      enterprise_type: evaluation.enterprise_type || 0,
      paid_in_capital: evaluation.paid_in_capital || 0,
      business_qualification: evaluation.business_qualification || 0,
      tax_situation: evaluation.tax_situation || 0,
      financial_status: evaluation.financial_status || 0,
      social_security_payment: evaluation.social_security_payment || 0,
      legal_disputes: evaluation.legal_disputes || 0,
      product_standard_compliance: evaluation.product_standard_compliance || 0,
      market_inquiry: evaluation.market_inquiry || 0,
      property_rights: evaluation.property_rights || 0
    });
    
    // 计算等级
    const grade = calculateGrade(totalScore);
    
    return {
      project_id: projectId,
      total_score: totalScore,
      grade: grade
    };
  }
}
