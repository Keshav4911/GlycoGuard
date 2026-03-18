export interface AssessmentInputs {
  name: string; age: number; sex: string;
  hasDiabetes: boolean; diabetesType: string;
  sleep: number; bloodSugar: number; steps: number; stress: number;
  water: number; workout: string; alcohol: string; smoking: string;
  diet: string; familyHistory: boolean;
}

export interface ReportData {
  score: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  findings: string[];
  dos: string[];
  donts: string[];
  actionPlan: { week: string; focus: string; action: string }[];
  radarData: { subject: string; value: number; fullMark: number }[];
  barScores: { name: string; score: number }[];
}
