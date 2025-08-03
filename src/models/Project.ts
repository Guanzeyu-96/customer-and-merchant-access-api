export interface Project {
  project_id: number;
  name: string;
  chain_info: string;
  agent: string;
  company_name: string;
  type: 'customer' | 'supplier';
  stage: number;
  enter_evaluations_total_score?: number;
  enter_evaluations_grade?: 'A' | 'B' | 'C' | 'D';
  created_at?: Date;
  updated_at?: Date;
}

export interface CreateProjectRequest {
  project_id: number;
  name: string;
  chain_info: string;
  agent: string;
  company_name: string;
  type: 'customer' | 'supplier';
  stage?: number;
}

export interface ProjectQueryParams {
  page?: number;
  limit?: number;
  type?: 'customer' | 'supplier';
  stage?: number;
  company_name?: string;
}

export interface UpdateEvaluationScoreRequest {
  total_score: number;
  grade: 'A' | 'B' | 'C' | 'D';
}
