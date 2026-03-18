import { create } from 'zustand';

interface AssessmentState {
  step: number;
  name: string;
  age: number;
  sex: string;
  hasDiabetes: boolean;
  diabetesType: string;
  sleep: number;
  bloodSugar: number;
  steps: number;
  stress: number;
  water: number;
  workout: string;
  alcohol: string;
  smoking: string;
  diet: string;
  familyHistory: boolean;
  setStep: (step: number) => void;
  setField: <K extends keyof AssessmentState>(key: K, value: AssessmentState[K]) => void;
  reset: () => void;
}

const defaults = {
  step: 0, name: '', age: 0, sex: '',
  hasDiabetes: false, diabetesType: '',
  sleep: 7, bloodSugar: 98, steps: 8000, stress: 5, water: 2,
  workout: '1–2x week', alcohol: 'Never', smoking: 'Never',
  diet: 'Mixed', familyHistory: false,
};

export const useAssessmentStore = create<AssessmentState>((set) => ({
  ...defaults,
  setStep: (step) => set({ step }),
  setField: (key, value) => set({ [key]: value } as any),
  reset: () => set(defaults),
}));
