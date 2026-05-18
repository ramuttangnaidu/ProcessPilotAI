export interface SOP {
  id: string;
  user_id: string;
  title: string;
  objective: string;
  departments: string[];
  content: SOPContent;
  status: 'draft' | 'active' | 'archived';
  created_at: string;
  updated_at: string;
}

export interface SOPContent {
  title: string;
  objective: string;
  scope: string;
  departments: string[];
  steps: SOPStep[];
  roles: Role[];
  checklist: ChecklistItem[];
  approvalWorkflow: ApprovalNode[];
  risks: Risk[];
  kpis: KPI[];
  complianceNotes: string[];
  version: string;
  effectiveDate: string;
  reviewDate: string;
}

export interface SOPStep {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
  responsible: string;
  duration: string;
  inputs: string[];
  outputs: string[];
  tools: string[];
  notes?: string;
}

export interface Role {
  id: string;
  title: string;
  department: string;
  responsibilities: string[];
  authority: string;
  reportTo: string;
}

export interface ChecklistItem {
  id: string;
  item: string;
  responsible: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  completed?: boolean;
}

export interface ApprovalNode {
  id: string;
  stage: string;
  approver: string;
  role: string;
  action: 'review' | 'approve' | 'sign-off' | 'notify';
  timeLimit: string;
  conditions?: string;
}

export interface Risk {
  id: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  mitigation: string;
  owner: string;
}

export interface KPI {
  id: string;
  metric: string;
  target: string;
  frequency: string;
  owner: string;
}

export interface Template {
  id: string;
  name: string;
  industry: string;
  description: string;
  content: Partial<SOPContent>;
  is_public: boolean;
}

export interface Profile {
  id: string;
  full_name: string;
  company_name: string;
  industry: string;
  plan: 'free' | 'pro' | 'enterprise';
  avatar_url?: string;
  created_at: string;
}

export interface GenerateSOPRequest {
  description: string;
  industry?: string;
  templateId?: string;
}

export interface DashboardStats {
  totalSOPs: number;
  activeSOPs: number;
  drafts: number;
  thisMonth: number;
}
