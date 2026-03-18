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

export function generateReport(i: AssessmentInputs): ReportData {
  const sleepPts    = i.sleep >= 7 && i.sleep <= 9 ? 20 : i.sleep >= 6 || i.sleep <= 10 ? 14 : 5;
  const sugarPts    = i.bloodSugar < 100 ? 25 : i.bloodSugar <= 125 ? 14 : 4;
  const stepPts     = i.steps >= 10000 ? 15 : i.steps >= 7000 ? 10 : i.steps >= 4000 ? 6 : 2;
  const workoutPts  = i.workout === '5+ days' ? 15 : i.workout === '3–4x week' ? 11 : i.workout === '1–2x week' ? 6 : 0;
  const stressPts   = i.stress <= 3 ? 10 : i.stress <= 5 ? 7 : i.stress <= 7 ? 4 : 1;
  const alcoholPts  = i.alcohol === 'Never' ? 5 : i.alcohol === 'Occasionally' ? 3 : i.alcohol === 'Weekly' ? 1 : 0;
  const smokePts    = i.smoking === 'Never' ? 5 : i.smoking === 'Ex-smoker' ? 3 : 0;
  const waterPts    = i.water >= 2.5 ? 5 : i.water >= 1.5 ? 3 : 1;

  const score = sleepPts + sugarPts + stepPts + workoutPts + stressPts + alcoholPts + smokePts + waterPts;
  const riskLevel: 'LOW'|'MEDIUM'|'HIGH' = score >= 70 ? 'LOW' : score >= 45 ? 'MEDIUM' : 'HIGH';

  const findings: string[] = [];
  if (i.sleep < 6) findings.push(`Your sleep of ${i.sleep}h is critically below the recommended 7–9 hours. Poor sleep increases insulin resistance by up to 40%.`);
  else if (i.sleep <= 9) findings.push(`Your sleep of ${i.sleep}h per night is within the healthy range. Consistent sleep strongly supports insulin sensitivity.`);
  else findings.push(`At ${i.sleep}h of sleep, you may be oversleeping — linked to elevated inflammatory markers in sedentary individuals.`);

  if (i.bloodSugar >= 126) findings.push(`Your fasting blood sugar of ${i.bloodSugar} mg/dL is in the diabetic range (≥126). Immediate lifestyle intervention and medical consultation is advised.`);
  else if (i.bloodSugar >= 100) findings.push(`Your blood sugar of ${i.bloodSugar} mg/dL falls in the pre-diabetic range (100–125). Dietary changes and exercise can reverse this trend.`);
  else findings.push(`Your fasting blood sugar of ${i.bloodSugar} mg/dL is in the healthy range (<100 mg/dL). Maintain your current habits.`);

  if (i.steps < 5000) findings.push(`You average fewer than 5,000 steps daily. Sedentary behaviour is a primary driver of Type 2 diabetes and metabolic syndrome.`);
  else if (i.steps >= 10000) findings.push(`${i.steps.toLocaleString()} daily steps puts you in the top percentile for metabolic health. Physical activity is your strongest protective factor.`);
  else findings.push(`Your ${i.steps.toLocaleString()} daily steps are moderate. Increasing to 10,000 steps would meaningfully reduce your metabolic risk.`);

  if (i.stress >= 7) findings.push(`Your stress level of ${i.stress}/10 is elevated. Chronic cortisol directly raises blood glucose and promotes fat deposition around the pancreas.`);
  if (i.smoking === 'Current smoker') findings.push(`Active smoking reduces insulin sensitivity by 30–40% and accelerates diabetes-related complications.`);
  if (i.familyHistory) findings.push(`Your family history of diabetes increases your genetic predisposition. Lifestyle factors become your primary line of defence.`);
  if (i.water < 1.5) findings.push(`Your water intake of ${i.water}L/day is below the minimum recommended 1.5–2.5L. Dehydration impairs kidney glucose clearance.`);

  const tone = i.hasDiabetes ? 'manage your diabetes' : 'prevent diabetes';

  const dos = [
    `Sleep 7–9 hours consistently every night to restore insulin sensitivity`,
    `Walk at least 10,000 steps per day — even light activity lowers post-meal blood glucose significantly`,
    `Eat a low-glycaemic diet: whole grains, legumes, non-starchy vegetables, lean protein, and healthy fats`,
    `Drink 2.5–3.5 litres of water daily to support kidney function and glucose regulation`,
    `Complete 3–5 sessions of moderate-intensity exercise per week`,
    `Monitor your fasting blood sugar at the same time each morning and log the results`,
    `Practice daily stress reduction: 10 minutes of deep breathing, meditation, or yoga`,
    `Eat meals at consistent times to stabilise your circadian insulin response`,
  ];

  const donts = [
    `Avoid refined carbohydrates: white bread, white rice, pastries, and sweetened cereals`,
    `Don't skip meals — irregular eating patterns trigger dangerous blood glucose swings`,
    `Never sit for more than 60 consecutive minutes — stand and move for 5 minutes each hour`,
    `Avoid sugar-sweetened beverages, including fruit juice, energy drinks, and sweetened coffee`,
    `Don't ignore early symptoms: unusual thirst, frequent urination, fatigue, or blurred vision`,
    i.smoking === 'Current smoker' ? `Stop smoking immediately — it is one of the highest-impact interventions to ${tone}` : `Avoid secondhand smoke exposure — it impairs vascular insulin signalling`,
  ];

  const actionPlan = [
    { week: 'Week 1', focus: 'Foundation', action: 'Set a fixed 7–9h sleep schedule. Begin 20-minute post-meal walks. Log blood sugar each morning.' },
    { week: 'Week 2', focus: 'Movement',   action: 'Build to 8,000 steps/day. Add 2 resistance sessions (bodyweight squats, lunges, push-ups).' },
    { week: 'Week 3', focus: 'Nutrition',  action: 'Switch to low-GI foods entirely. Remove sugary drinks. Eat within a consistent 10-hour window.' },
    { week: 'Week 4', focus: 'Review',     action: 'Compare blood sugar logs from Week 1. Track stress levels. Book a GP or endocrinologist appointment.' },
  ];

  const radarData = [
    { subject: 'Sleep',    value: Math.round(sleepPts / 20 * 100),                  fullMark: 100 },
    { subject: 'Activity', value: Math.round((stepPts + workoutPts) / 30 * 100),    fullMark: 100 },
    { subject: 'Sugar',    value: Math.round(sugarPts / 25 * 100),                  fullMark: 100 },
    { subject: 'Stress',   value: Math.round(stressPts / 10 * 100),                 fullMark: 100 },
    { subject: 'Diet',     value: Math.round((alcoholPts + smokePts) / 10 * 100),   fullMark: 100 },
    { subject: 'Hydration',value: Math.round(waterPts / 5 * 100),                   fullMark: 100 },
  ];

  const barScores = [
    { name: 'Sleep',    score: Math.round(sleepPts / 20 * 100) },
    { name: 'Activity', score: Math.round((stepPts + workoutPts) / 30 * 100) },
    { name: 'Nutrition',score: Math.round((alcoholPts + smokePts) / 10 * 100) },
    { name: 'Stress',   score: Math.round(stressPts / 10 * 100) },
    { name: 'Hydration',score: Math.round(waterPts / 5 * 100) },
  ];

  return { score, riskLevel, findings, dos, donts, actionPlan, radarData, barScores };
}
