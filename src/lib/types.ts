export type StageStatus = 'locked' | 'open' | 'completed';

export interface Stage {
  id: number;
  name: string; // e.g., "Problem Reality Stage"
  goal: string; // e.g., "To prove a painful, frequent, and specific problem exists..."
  entryCriteria: string[]; // List of criteria to enter the stage
  exitCriteria: string[]; // List of criteria to complete the stage
  artifacts: ArtifactDefinition[]; // Required outputs
  instructions: Section[]; // The content/guidance from the plan
  statusSignals: {
    ready?: string;
    weak?: string;
    fail?: string;
  };
}

export interface Section {
  title: string;
  content: string[]; // Paragraphs or bullet points
}

export interface ArtifactDefinition {
  id: string;
  name: string;
  description: string;
  isMandatory: boolean;
  type: 'text' | 'link' | 'file';
}

export interface Product {
  id: string;
  user_id: string;
  name: string;
  description?: string;
  currentStage: number;
  status: 'active' | 'paused' | 'killed' | 'scaled';
  created_at: string;
}

export interface StageProgress {
  id: string;
  product_id: string;
  stage_number: number;
  status: 'in_progress' | 'completed' | 'failed';
  entry_date: string;
  exit_date?: string;
}

export interface Artifact {
  id: string;
  product_id: string;
  stage_number: number;
  artifact_type: string;
  content: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface Decision {
  id: string;
  product_id: string;
  stage_number?: number;
  decision_type: 'enter_stage' | 'exit_stage' | 'pivot' | 'kill' | 'scale';
  rationale: string;
  metrics_context: Record<string, any>;
  created_at: string;
}

export interface MetricSnapshot {
  id: string;
  product_id: string;
  week_start_date: string;
  activation_rate?: number;
  retention_rate?: number;
  conversion_rate?: number;
  revenue?: number;
  churn_rate?: number;
  notes?: string;
}

export interface WeeklyReview {
  id: string;
  product_id: string;
  week_start: string;
  summary: string;
  actions_for_next_week: string[];
  created_at: string;
}

export interface UserProfile {
  id: string;
  full_name: string;
  role: 'solo_builder' | 'admin';
  created_at: string;
}

export interface StackItem {
  id: string;
  user_id: string;
  name: string;
  category: string;
  url?: string;
  status: string;
  cost: number;
  created_at: string;
}

export interface AppSettings {
  displayName: string;
  organization: string;
  email: string;
  notifications: {
    stageTransitions: boolean;
    criteriaBreach: boolean;
    dataSync: boolean;
  };
  appearance: {
    theme: 'light' | 'dark' | 'system';
    accentColor: string;
  };
}
