export type UserMode = 'Student' | 'Professional';
export type GoalTerm = 'Short-term' | 'Mid-term' | 'Long-term';
export type GoalStatus = 'Active' | 'Paused' | 'Completed';
export type GoalType = 'Study' | 'Career';

export interface Goal {
  id: string;
  title: string;
  description: string;
  term: GoalTerm;
  status: GoalStatus;
  type: GoalType;
  isCurrentFocus: boolean;
  category?: string; // e.g., "Certification", "Exam", "Role Change"
}

export interface CareerDomain {
// ... existing interface
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  demand: 'High' | 'Medium' | 'Low';
}

export interface CareerRole {
  id: string;
  title: string;
  domainId: string;
  growthRate: number; // percentage
  salaryRange: string;
  description: string;
  requiredSkills: Skill[];
  futureOutlook: string;
}

export interface MarketTrend {
  id: string;
  title: string;
  description: string;
  impact: 'Positive' | 'Neutral' | 'Negative';
  domainId: string;
}

export interface Forecast {
  sixMonths: string;
  oneYear: string;
  longTerm: string;
}

export interface Scenario {
  id: string;
  title: string;
  description: string;
  steps: string[];
}

export interface UserProfile {
  name: string;
  mode: UserMode;
  interests: string[];
  currentGoal: string;
  currentRole?: string;
  targetRole?: string;
  education?: string;
  skills: Skill[];
  goals: Goal[];
}
