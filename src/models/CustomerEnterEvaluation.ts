export interface CustomerEnterEvaluation {
  project_id: number;
  enterprise_type?: number; // 企业类型评分
  paid_in_capital?: number; // 实缴资本评分
  business_qualification?: number; // 经营资质情况评分
  tax_situation?: number; // 纳税情况评分
  financial_status?: number; // 财务状况评分
  social_security_payment?: number; // 社保缴纳评分
  legal_disputes?: number; // 法律纠纷评分
  product_standard_compliance?: number; // 产品标准合规评分
  market_inquiry?: number; // 市场询价评分
  property_rights?: number; // 财产权利评分
  total_score?: number; // 总分
  grade?: 'A' | 'B' | 'C' | 'D'; // 等级
  created_at?: Date;
  updated_at?: Date;
}

export interface UpsertCustomerEnterEvaluationRequest {
  project_id: number;
  enterprise_type: number;
  paid_in_capital: number;
  business_qualification: number;
  tax_situation: number;
  financial_status: number;
  social_security_payment: number;
  legal_disputes: number;
  product_standard_compliance: number;
  market_inquiry: number;
  property_rights: number;
}

// 计算等级的辅助函数
export function calculateGrade(totalScore: number): 'A' | 'B' | 'C' | 'D' {
  if (totalScore > 90) return 'A';
  if (totalScore >= 75) return 'B';
  if (totalScore >= 60) return 'C';
  return 'D';
}

// 计算总分的辅助函数
export function calculateTotalScore(scores: {
  enterprise_type: number;
  paid_in_capital: number;
  business_qualification: number;
  tax_situation: number;
  financial_status: number;
  social_security_payment: number;
  legal_disputes: number;
  product_standard_compliance: number;
  market_inquiry: number;
  property_rights: number;
}): number {
  return scores.enterprise_type +
    scores.paid_in_capital +
    scores.business_qualification +
    scores.tax_situation +
    scores.financial_status +
    scores.social_security_payment +
    scores.legal_disputes +
    scores.product_standard_compliance +
    scores.market_inquiry +
    scores.property_rights;
}
