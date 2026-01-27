
import React, { useState } from 'react';
import { CandidateEvaluation } from '../types';

interface Props {
  evaluation: CandidateEvaluation;
}

const ScoreBadge: React.FC<{ score: number }> = ({ score }) => {
  const getColor = () => {
    if (score >= 80) return 'bg-green-100 text-green-700 border-green-200';
    if (score >= 60) return 'bg-amber-100 text-amber-700 border-amber-200';
    return 'bg-red-100 text-red-700 border-red-200';
  };
  return (
    <div className={`px-4 py-2 rounded-full border font-bold text-lg ${getColor()}`}>
      {score}%
    </div>
  );
};

export const EvaluationResult: React.FC<Props> = ({ evaluation }) => {
  const [showLogs, setShowLogs] = useState(false);

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-md overflow-hidden animate-fadeIn mb-8">
      <div className="p-6 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-slate-900">{evaluation.candidateName}</h3>
          <p className="text-sm text-slate-500 italic mt-1">{evaluation.alignmentReasoning}</p>
        </div>
        <ScoreBadge score={evaluation.overallScore} />
      </div>

      <div className="p-6 space-y-8">
        {/* Agent Orchestration Log - Toggleable */}
        <section className="bg-slate-50 rounded-lg border border-slate-200 p-4">
          <button 
            onClick={() => setShowLogs(!showLogs)}
            className="flex items-center justify-between w-full text-xs font-bold text-slate-500 uppercase tracking-widest hover:text-indigo-600 transition-colors"
          >
            <span>Agent Orchestration Log (Transparency)</span>
            <span>{showLogs ? '− Hide' : '+ View Reasoning'}</span>
          </button>
          
          {showLogs && (
            <div className="mt-4 space-y-3 animate-slideDown">
              <div className="text-[11px] leading-relaxed">
                <p className="text-indigo-600 font-bold mb-1">[AGENT: SCRUTINIZER]</p>
                <p className="text-slate-600 pl-3 border-l-2 border-indigo-200">{evaluation.agentReasoningLog.scrutinizerNotes}</p>
              </div>
              <div className="text-[11px] leading-relaxed">
                <p className="text-red-600 font-bold mb-1">[AGENT: CRITIC]</p>
                <p className="text-slate-600 pl-3 border-l-2 border-red-200">{evaluation.agentReasoningLog.criticNotes}</p>
              </div>
              <div className="text-[11px] leading-relaxed">
                <p className="text-emerald-600 font-bold mb-1">[AGENT: STRATEGIST]</p>
                <p className="text-slate-600 pl-3 border-l-2 border-emerald-200">{evaluation.agentReasoningLog.strategistNotes}</p>
              </div>
            </div>
          )}
        </section>

        {/* Scoring Breakdown Bar */}
        <section>
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Scoring Breakdown</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span>Technical</span>
                <span>{evaluation.scoringBreakdown.technicalSkills}%</span>
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-indigo-600 h-full transition-all" style={{ width: `${evaluation.scoringBreakdown.technicalSkills}%` }}></div>
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span>Experience</span>
                <span>{evaluation.scoringBreakdown.experienceDepth}%</span>
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full transition-all" style={{ width: `${evaluation.scoringBreakdown.experienceDepth}%` }}></div>
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span>Culture Fit</span>
                <span>{evaluation.scoringBreakdown.culturalFitPotential}%</span>
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-amber-500 h-full transition-all" style={{ width: `${evaluation.scoringBreakdown.culturalFitPotential}%` }}></div>
              </div>
            </div>
          </div>
        </section>

        {/* Keyword Stuffing Alert */}
        {evaluation.keywordAnalysis.stuffingDetected && (
          <div className="p-4 bg-red-50 border border-red-100 rounded-lg">
            <div className="flex items-center space-x-2 text-red-700 mb-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
              <span className="font-bold text-sm uppercase tracking-tight">Agent Alert: Keyword Trickery Detected</span>
            </div>
            <p className="text-xs text-red-800 font-medium mb-2">{evaluation.keywordAnalysis.justification}</p>
            <div className="flex flex-wrap gap-1">
              {evaluation.keywordAnalysis.suspiciousKeywords.map((k, i) => (
                <span key={i} className="px-2 py-0.5 bg-red-100 text-red-700 text-[10px] font-bold rounded uppercase">{k}</span>
              ))}
            </div>
          </div>
        )}

        {/* Key Strengths */}
        <section>
          <h4 className="flex items-center text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
            <svg className="w-4 h-4 mr-2 text-green-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
            Verified Strengths
          </h4>
          <div className="flex flex-wrap gap-2">
            {evaluation.keyStrengths.map((s, i) => (
              <span key={i} className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-md text-sm border border-indigo-100">
                {s}
              </span>
            ))}
          </div>
        </section>

        {/* Gaps & Inconsistencies */}
        <section>
          <h4 className="flex items-center text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
            <svg className="w-4 h-4 mr-2 text-amber-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
            Critical Gaps & Reasoning
          </h4>
          <div className="grid gap-3">
            {evaluation.gapsAndInconsistencies.map((gap, i) => (
              <div key={i} className="p-4 bg-amber-50 rounded-lg border border-amber-100 flex items-start">
                <div className="flex-1">
                  <p className="text-sm font-bold text-amber-900">{gap.point}</p>
                  <p className="text-xs text-amber-700 mt-1"><span className="font-semibold">Impact on Role:</span> {gap.impact}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Interview Questions */}
        <section>
          <h4 className="flex items-center text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
            <svg className="w-4 h-4 mr-2 text-indigo-600" fill="currentColor" viewBox="0 0 20 20"><path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" /><path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z" /></svg>
            Strategic Probing Questions
          </h4>
          <div className="space-y-4">
            {evaluation.interviewQuestions.map((q, i) => (
              <div key={i} className="p-4 border border-slate-100 rounded-lg hover:border-indigo-200 transition-colors bg-white group">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-bold bg-indigo-100 px-2 py-0.5 rounded text-indigo-700 uppercase tracking-tighter">
                    TARGET: {q.targetSkill}
                  </span>
                </div>
                <p className="text-slate-800 font-medium group-hover:text-indigo-600 transition-colors">"{q.question}"</p>
                <p className="text-xs text-slate-500 italic mt-2"><span className="font-bold text-slate-400 not-italic">WHY:</span> {q.probeReason}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
