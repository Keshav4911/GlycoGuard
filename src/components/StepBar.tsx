import { useAssessmentStore } from '../store/useAssessmentStore';

const TOTAL = 6;

export default function StepBar() {
  const step = useAssessmentStore(s => s.step);
  return (
    <div className="step-bar">
      {Array.from({ length: TOTAL }).map((_, i) => (
        <div
          key={i}
          className={
            'step-bar__seg' +
            (i === step ? ' step-bar__seg--active' : '') +
            (i < step  ? ' step-bar__seg--done'   : '')
          }
        />
      ))}
    </div>
  );
}
