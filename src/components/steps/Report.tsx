import { useRef, useEffect, useState } from 'react';
import { useAssessmentStore } from '../../store/useAssessmentStore';
import { generateReport } from '../../engine/reportEngine';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export default function Report() {
  const store  = useAssessmentStore();
  const reset  = useAssessmentStore(s => s.reset);
  const ref    = useRef<HTMLDivElement>(null);
  const report = generateReport(store);
  const [score, setScore] = useState(0);

  // animate score counter on mount
  useEffect(() => {
    let s = 0;
    const iv = setInterval(() => {
      s += 1;
      setScore(s);
      if (s >= report.score) clearInterval(iv);
    }, 20);
    return () => clearInterval(iv);
  }, [report.score]);

  const downloadPDF = async () => {
    if (!ref.current) return;
    const canvas = await html2canvas(ref.current, { scale: 2, backgroundColor: '#F4F0E8' });
    const imgData = canvas.toDataURL('image/png');
    
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgHeight = (canvas.height * pdfWidth) / canvas.width;
    
    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
    heightLeft -= pdfHeight;

    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
      heightLeft -= pdfHeight;
    }

    pdf.save(`GlycoGuard_${store.name.replace(/\s+/g, '_')}_Report.pdf`);
  };

  const circumference = 2 * Math.PI * 36;
  const offset = circumference - (circumference * score) / 100;

  return (
    <div>
      <div ref={ref}>
        {/* Report Header */}
        <div className="report-header">
          <div>
            <div className="report-header__name">{store.name}</div>
            <div className="report-header__meta">
              Age {store.age} · {store.sex} · {store.hasDiabetes ? store.diabetesType || 'Diabetic' : 'No Diabetes'}
              <br/>
              Report generated: {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
            </div>
          </div>
          <div className="report-header__logo">GlycoGuard<br/>Blood Intelligence<br/>Platform</div>
        </div>

        {/* Score Block */}
        <div className="score-block">
          <div className="score-ring-wrap">
            <svg className="score-ring-svg" viewBox="0 0 96 96">
              <defs>
                <linearGradient id="sg" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#B22030" />
                  <stop offset="100%" stopColor="#E63946" />
                </linearGradient>
              </defs>
              <circle cx="48" cy="48" r="36" fill="none" stroke="#DDD7C8" strokeWidth="7" />
              <circle cx="48" cy="48" r="36" fill="none" stroke="url(#sg)" strokeWidth="7"
                strokeDasharray={circumference} strokeDashoffset={offset}
                strokeLinecap="square"
                style={{ transition: 'stroke-dashoffset 0.05s linear' }} />
            </svg>
            <div className="score-ring-num">{score}</div>
          </div>
          <div className="score-info">
            <div className="score-label">Health Score</div>
            <div className="score-title">
              {report.riskLevel === 'LOW' ? 'Low Risk Profile' : report.riskLevel === 'MEDIUM' ? 'Moderate Risk Profile' : 'High Risk Profile'}
            </div>
            <div className={`risk-pill risk-pill--${report.riskLevel.toLowerCase()}`}>
              {report.riskLevel} RISK
            </div>
          </div>
        </div>

        {/* Metrics */}
        <div className="metric-grid">
          <div className="metric-card"><div className="metric-card__label">Blood Sugar</div><div className="metric-card__val">{store.bloodSugar} mg/dL</div></div>
          <div className="metric-card"><div className="metric-card__label">Sleep</div><div className="metric-card__val">{store.sleep}h / night</div></div>
          <div className="metric-card"><div className="metric-card__label">Daily Steps</div><div className="metric-card__val">{store.steps.toLocaleString()}</div></div>
          <div className="metric-card"><div className="metric-card__label">Stress</div><div className="metric-card__val">{store.stress} / 10</div></div>
        </div>

        {/* Lifestyle Bars */}
        <div className="section-stamp"><span className="section-stamp__num">01</span> Lifestyle Breakdown</div>
        <div className="bars-block">
          {report.barScores.map(b => (
            <div key={b.name} className="bar-row">
              <span className="bar-name">{b.name}</span>
              <div className="bar-track">
                <div className={`bar-fill bar-fill--${b.score >= 70 ? 'g' : b.score >= 40 ? 'a' : 'r'}`}
                  style={{ width: `${b.score}%` }} />
              </div>
              <span className="bar-score">{b.score}</span>
            </div>
          ))}
        </div>

        {/* Radar Chart */}
        <div className="section-stamp"><span className="section-stamp__num">02</span> Health Radar</div>
        <div className="radar-block">
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={report.radarData} margin={{ top: 8, right: 24, bottom: 8, left: 24 }}>
              <PolarGrid stroke="#DDD7C8" strokeWidth={1} />
              <PolarAngleAxis dataKey="subject"
                tick={{ fill: '#444440', fontSize: 11, fontFamily: 'Courier New', letterSpacing: 1 }} />
              <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
              <Radar name="Score" dataKey="value"
                stroke="#E63946" fill="#E63946" fillOpacity={0.15} strokeWidth={2}
                dot={{ fill: '#E63946', r: 3, strokeWidth: 1, stroke: '#111' }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Key Findings */}
        <div className="section-stamp"><span className="section-stamp__num">03</span> Key Findings</div>
        <div className="findings-block">
          {report.findings.map((f, i) => (
            <div key={i} className="finding-row">
              <div className="finding-num">{String(i + 1).padStart(2, '0')}</div>
              <div className="finding-text">{f}</div>
            </div>
          ))}
        </div>

        {/* Do's */}
        <div className="section-stamp"><span className="section-stamp__num">04</span> What To Do</div>
        <div className="recs-block">
          {report.dos.map((d, i) => (
            <div key={i} className="rec-row rec-row--do">
              <span className="rec-icon">✅</span>
              <span className="rec-text">{d}</span>
            </div>
          ))}
        </div>

        {/* Don'ts */}
        <div className="section-stamp"><span className="section-stamp__num">05</span> What To Avoid</div>
        <div className="recs-block">
          {report.donts.map((d, i) => (
            <div key={i} className="rec-row rec-row--dont">
              <span className="rec-icon">❌</span>
              <span className="rec-text">{d}</span>
            </div>
          ))}
        </div>

        {/* 30-Day Action Plan */}
        <div className="section-stamp"><span className="section-stamp__num">06</span> 30-Day Action Plan</div>
        <div className="action-block">
          <table className="action-table">
            <thead>
              <tr><th>Week</th><th>Focus</th><th>Action</th></tr>
            </thead>
            <tbody>
              {report.actionPlan.map((row, i) => (
                <tr key={i}>
                  <td>{row.week}</td>
                  <td>{row.focus}</td>
                  <td>{row.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Disclaimer */}
        <div className="disclaimer-block">
          <p className="disclaimer-text">
            This report is for informational purposes only and does not constitute medical advice.
            Consult a qualified healthcare professional for diagnosis and treatment.
            GlycoGuard is not a substitute for professional medical consultation.
          </p>
        </div>
      </div>

      {/* Buttons outside ref so they don't print in PDF */}
      <div className="btn-row">
        <button className="btn-primary" onClick={downloadPDF}>⬇ Download PDF</button>
        <button className="btn-secondary" onClick={() => { reset(); }}>↺ Restart</button>
      </div>
    </div>
  );
}
