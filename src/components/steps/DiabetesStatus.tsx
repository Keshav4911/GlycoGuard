import { useState } from 'react';
import { useAssessmentStore } from '../../store/useAssessmentStore';

export default function DiabetesStatus() {
  const [choice, setChoice] = useState<boolean | null>(null);
  const setField = useAssessmentStore(s => s.setField);
  const setStep  = useAssessmentStore(s => s.setStep);

  const proceed = () => {
    if (choice === null) return;
    setField('hasDiabetes', choice);
    setStep(choice ? 2 : 3);
  };

  return (
    <div>
      <span className="step-eyebrow">Step 02 of 06 — Health Status</span>
      <h1 className="step-heading">Do You Have<br/>Diabetes?</h1>

      <div className="big-row">
        {[
          { label: 'YES', sub: 'Management Track', val: true,  icon: '🩸' },
          { label: 'NO',  sub: 'Prevention Track', val: false, icon: '🛡️' },
        ].map(opt => (
          <div key={opt.label}
            className={'big-card' + (choice === opt.val ? ' big-card--on' : '')}
            onClick={() => setChoice(opt.val)}>
            <div className="big-card__icon">{opt.icon}</div>
            <div className="big-card__title">{opt.label}</div>
            <div className="big-card__sub">{opt.sub}</div>
          </div>
        ))}
      </div>

      <button className="btn-primary" onClick={proceed}
        disabled={choice === null} style={{ opacity: choice === null ? 0.5 : 1 }}>
        Continue →
      </button>
    </div>
  );
}
