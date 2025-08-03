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
             total_score, grade, created_at, updated_at 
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

    // 使用 ON DUPLICATE KEY UPDATE 进行upsert操作
    const upsertQuery = `
      INSERT INTO customer_enter_evaluations (
        project_id, enterprise_type, paid_in_capital, business_qualification,
        tax_situation, financial_status, social_security_payment, legal_disputes,
        product_standard_compliance, market_inquiry, property_rights, total_score, grade
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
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
        total_score = VALUES(total_score),
        grade = VALUES(grade),
        updated_at = CURRENT_TIMESTAMP
    `;
    
    await pool.execute<ResultSetHeader>(upsertQuery, [
      project_id, enterprise_type, paid_in_capital, business_qualification,
      tax_situation, financial_status, social_security_payment, legal_disputes,
      product_standard_compliance, market_inquiry, property_rights,
      totalScore, grade
    ]);
    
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
}
