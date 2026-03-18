import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { useAssessmentStore } from '../../store/useAssessmentStore';

export default function PatientInfo() {
  const { register, handleSubmit, formState: { errors } } = useForm<{ name: string; age: number }>();
  const [sex, setSex] = useState('');
  const [sexError, setSexError] = useState(false);
  const setField = useAssessmentStore(s => s.setField);
  const setStep  = useAssessmentStore(s => s.setStep);

  const onSubmit = (data: { name: string; age: number }) => {
    if (!sex) { setSexError(true); return; }
    setField('name', data.name);
    setField('age', Number(data.age));
    setField('sex', sex);
    setStep(1);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <span className="step-eyebrow">Step 01 of 06 — Patient Information</span>
      <h1 className="step-heading">Who Are<br/>You?</h1>

      <div className="input-group">
        <label className="field-label">Full Name</label>
        <input className="field-input" placeholder="Enter your full name"
          {...register('name', { required: 'Name is required' })} />
        {errors.name && <span className="field-error">// {errors.name.message}</span>}
      </div>

      <div className="input-group">
        <label className="field-label">Age</label>
        <input className="field-input" type="number" placeholder="Your age"
          {...register('age', { required: 'Age is required', min: { value: 1, message: 'Min age is 1' }, max: { value: 120, message: 'Max age is 120' } })} />
        {errors.age && <span className="field-error">// {errors.age.message}</span>}
      </div>

      <div className="input-group">
        <label className="field-label">Biological Sex</label>
        <div className="toggle-row">
          {['Male', 'Female', 'Other'].map(s => (
            <button key={s} type="button"
              className={'toggle-btn' + (sex === s ? ' toggle-btn--on' : '')}
              onClick={() => { setSex(s); setSexError(false); }}>
              {s}
            </button>
          ))}
        </div>
        {sexError && <span className="field-error">// Please select a sex</span>}
      </div>

      <button type="submit" className="btn-primary">Next Step →</button>
    </form>
  );
}
