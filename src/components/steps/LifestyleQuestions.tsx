import { useState } from 'react';
import { useAssessmentStore } from '../../store/useAssessmentStore';

function ChipGroup({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="chip-group">
      {options.map(o => (
        <div key={o} className={'chip' + (value === o ? ' chip--on' : '')} onClick={() => onChange(o)}>{o}</div>
      ))}
    </div>
  );
}

export default function LifestyleQuestions() {
  const store = useAssessmentStore();
  const [sleep, setSleep]       = useState(7);
  const [sugar, setSugar]       = useState(98);
  const [steps, setSteps]       = useState(8000);
  const [stress, setStress]     = useState(5);
  const [water, setWater]       = useState(2);
  const [workout, setWorkout]   = useState('1–2x week');
  const [alcohol, setAlcohol]   = useState('Never');
  const [smoking, setSmoking]   = useState('Never');
  const [diet, setDiet]         = useState('Mixed');
  const [fam, setFam]           = useState('No');

  const sugarClass = sugar < 100 ? 'sugar-dot--green' : sugar <= 125 ? 'sugar-dot--yellow' : 'sugar-dot--red';

  const submit = () => {
    store.setField('sleep', sleep);
    store.setField('bloodSugar', sugar);
    store.setField('steps', steps);
    store.setField('stress', stress);
    store.setField('water', water);
    store.setField('workout', workout);
    store.setField('alcohol', alcohol);
    store.setField('smoking', smoking);
    store.setField('diet', diet);
    store.setField('familyHistory', fam === 'Yes');
    store.setStep(4);
  };

  return (
    <div>
      <span className="step-eyebrow">Step 04 of 06 — Lifestyle Data</span>
      <h1 className="step-heading">Your Daily<br/>Habits</h1>

      {/* Sleep */}
      <div className="slider-wrap">
        <div className="slider-row">
          <span className="slider-name">Sleep Duration</span>
          <span className="slider-val">{sleep}h / night</span>
        </div>
        <input type="range" min={2} max={12} step={1} value={sleep} onChange={e => setSleep(Number(e.target.value))} />
      </div>

      {/* Blood Sugar */}
      <div className="slider-wrap">
        <div className="slider-row">
          <span className="slider-name">Fasting Blood Sugar</span>
          <span className="slider-val">
            <span className={`sugar-dot ${sugarClass}`} />
            {sugar} mg/dL
          </span>
        </div>
        <input type="range" min={60} max={400} step={1} value={sugar} onChange={e => setSugar(Number(e.target.value))} />
      </div>

      {/* Steps */}
      <div className="slider-wrap">
        <div className="slider-row">
          <span className="slider-name">Daily Steps</span>
          <span className="slider-val">{steps.toLocaleString()}</span>
        </div>
        <input type="range" min={0} max={20000} step={500} value={steps} onChange={e => setSteps(Number(e.target.value))} />
      </div>

      {/* Stress */}
      <div className="slider-wrap">
        <div className="slider-row">
          <span className="slider-name">Stress Level</span>
          <span className="slider-val">{stress} / 10</span>
        </div>
        <input type="range" min={1} max={10} step={1} value={stress} onChange={e => setStress(Number(e.target.value))} />
      </div>

      {/* Water */}
      <div className="slider-wrap">
        <div className="slider-row">
          <span className="slider-name">Water Intake</span>
          <span className="slider-val">{water}L / day</span>
        </div>
        <input type="range" min={0} max={5} step={0.5} value={water} onChange={e => setWater(Number(e.target.value))} />
      </div>

      <div className="section-divider">
        <div className="section-divider__line" />
        <span className="section-divider__label">Lifestyle Habits</span>
        <div className="section-divider__line" />
      </div>

      <div className="chip-section">
        <label className="field-label">Workout Frequency</label>
        <ChipGroup options={['Never', '1–2x week', '3–4x week', '5+ days']} value={workout} onChange={setWorkout} />
      </div>

      <div className="chip-section">
        <label className="field-label">Alcohol Consumption</label>
        <ChipGroup options={['Never', 'Occasionally', 'Weekly', 'Daily']} value={alcohol} onChange={setAlcohol} />
      </div>

      <div className="chip-section">
        <label className="field-label">Smoking Status</label>
        <ChipGroup options={['Never', 'Ex-smoker', 'Current smoker']} value={smoking} onChange={setSmoking} />
      </div>

      <div className="chip-section">
        <label className="field-label">Diet Type</label>
        <ChipGroup options={['Vegetarian', 'Vegan', 'Non-Veg', 'Mixed']} value={diet} onChange={setDiet} />
      </div>

      <div className="input-group">
        <label className="field-label">Family History of Diabetes</label>
        <div className="toggle-row">
          {['Yes', 'No'].map(v => (
            <button key={v} type="button"
              className={'toggle-btn' + (fam === v ? ' toggle-btn--on' : '')}
              onClick={() => setFam(v)}>{v}</button>
          ))}
        </div>
      </div>

      <button className="btn-primary" onClick={submit}>Analyse My Profile →</button>
    </div>
  );
}
