import './styles/global.css';
import { useAssessmentStore } from './store/useAssessmentStore';
import { AnimatePresence, motion } from 'framer-motion';
import StepBar from './components/StepBar';
import PatientInfo from './components/steps/PatientInfo';
import DiabetesStatus from './components/steps/DiabetesStatus';
import DiabetesType from './components/steps/DiabetesType';
import LifestyleQuestions from './components/steps/LifestyleQuestions';
import Analyzing from './components/steps/Analyzing';
import Report from './components/steps/Report';

const STEPS = [PatientInfo, DiabetesStatus, DiabetesType, LifestyleQuestions, Analyzing, Report];

const variants: any = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.28, ease: 'easeOut' } },
  exit:    { opacity: 0, x: -20, transition: { duration: 0.18 } },
};

export default function App() {
  const step = useAssessmentStore(s => s.step);
  const StepComponent = STEPS[step];

  return (
    <div className="app-shell">
      {/* Logo Header */}
      <div className="logo-wrap">
        <div className="logo-text">Glyco<span>Guard</span></div>
        <div className="logo-tagline">Diabetes Risk<br/>Assessment<br/>Platform</div>
      </div>

      {/* Card */}
      <div className="card">
        <StepBar />
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <StepComponent />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
