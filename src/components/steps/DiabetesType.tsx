import { useState } from 'react';
import { useAssessmentStore } from '../../store/useAssessmentStore';

const TYPES = [
  { tag: 'Autoimmune', name: 'Type 1' },
  { tag: 'Metabolic',  name: 'Type 2' },
  { tag: 'Pregnancy',  name: 'Gestational' },
  { tag: 'Autoimmune', name: 'LADA' },
  { tag: 'Genetic',    name: 'MODY' },
  { tag: 'Borderline', name: 'Pre-Diabetes' },
];

export default function DiabetesType() {
  const [selected, setSelected] = useState('');
  const setField = useAssessmentStore(s => s.setField);
  const setStep  = useAssessmentStore(s => s.setStep);

  return (
    <div>
      <span className="step-eyebrow">Step 03 of 06 — Diabetes Type</span>
      <h1 className="step-heading">Which<br/>Type?</h1>

      <div className="type-grid">
        {TYPES.map(t => (
          <div key={t.name}
            className={'type-card' + (selected === t.name ? ' type-card--on' : '')}
            onClick={() => setSelected(t.name)}>
            <div className="type-card__tag">{t.tag}</div>
            <div className="type-card__name">{t.name}</div>
          </div>
        ))}
      </div>

      <button className="btn-primary"
        style={{ opacity: !selected ? 0.5 : 1 }}
        onClick={() => { if (!selected) return; setField('diabetesType', selected); setStep(3); }}>
        Continue →
      </button>
    </div>
  );
}
