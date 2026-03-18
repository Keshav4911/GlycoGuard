import { useEffect, useRef, useState } from 'react';
import { useAssessmentStore } from '../../store/useAssessmentStore';

const MSGS = [
  'Scanning Lifestyle Patterns...',
  'Calculating Glucose Risk...',
  'Mapping Metabolic Profile...',
  'Building Your Report...',
  'Finalising Recommendations...',
];

export default function Analyzing() {
  const setStep = useAssessmentStore(s => s.setStep);
  const [prog, setProg]   = useState(0);
  const [msgIdx, setMsg]  = useState(0);
  const iv = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  useEffect(() => {
    iv.current = setInterval(() => {
      setProg(p => {
        const next = p + 1.6;
        if (next >= 100) {
          clearInterval(iv.current);
          setTimeout(() => setStep(5), 400);
          return 100;
        }
        setMsg(Math.min(Math.floor(next / 22), MSGS.length - 1));
        return next;
      });
    }, 40);
    return () => clearInterval(iv.current);
  }, [setStep]);

  return (
    <div className="analyzing">
      <span className="analyzing__icon">🧬</span>
      <div className="analyzing__title">Analysing Your Profile</div>
      <div className="analyzing__msg">{MSGS[msgIdx]}</div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${prog}%` }} />
      </div>
      <div className="progress-pct">{Math.round(prog)}%</div>
    </div>
  );
}
