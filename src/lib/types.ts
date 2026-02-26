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
  name: string;
  description?: string;
  currentStage: number;
  // ... potentially other fields
}

export interface StackItem {
  id: string;
  name: string;
  category: string;
  description: string;
  status: 'Active' | 'Pending' | 'Archived';
  iconName: string; // Storing icon name as string for mapping (e.g. 'Database', 'Cloud')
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
