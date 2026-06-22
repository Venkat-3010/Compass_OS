export interface Thought {
  id: number;
  title: string;
  content?: string;
  status: 'inbox' | 'processing' | 'archived';
  aiCategory?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Decision {
  id: number;
  title: string;
  description?: string;
  status: 'pending' | 'made' | 'reviewed' | 'archived';
  confidence?: number;
  outcome?: string;
  thoughtId?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Experiment {
  id: number;
  title: string;
  hypothesis?: string;
  metric?: string;
  status: 'active' | 'completed' | 'cancelled';
  result?: string;
  decisionId?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Lesson {
  id: number;
  title: string;
  content?: string;
  experimentId?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Review {
  id: number;
  weekStart: string;
  summary?: string;
  focusScore?: number;
  aiSynthesis?: string;
  createdAt: string;
  updatedAt: string;
}
