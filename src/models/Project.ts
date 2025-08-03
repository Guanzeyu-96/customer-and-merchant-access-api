export interface Project {
  project_id: number;
  name: string;
  chain_info: string;
  agent: string;
  company_name: string;
  type: 'customer' | 'supplier';
  stage: number;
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
