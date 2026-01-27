
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { JDInput } from './components/JDInput';
import { EvaluationResult } from './components/EvaluationResult';
import { hiringAgent } from './services/apiService';
import { CandidateEvaluation, JobDescription } from './types';

const App: React.FC = () => {
  const [jd, setJd] = useState<JobDescription>({
    title: '',
    content: ''
  });
  const [evaluations, setEvaluations] = useState<CandidateEvaluation[]>([]);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    if (!jd.title || !jd.content) {
      alert("Please enter a Job Description first!");
      return;
    }

    setIsEvaluating(true);
    setError(null);

    try {
      const results: CandidateEvaluation[] = [];
      for (const file of Array.from(files) as File[]) {
        // Now passing the actual File object to the backend via our new API service
        const result = await hiringAgent.evaluateCandidate(jd, file);
        results.push(result);
      }
      setEvaluations(prev => [...results, ...prev]);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to evaluate resumes. Ensure the backend server is running at localhost:8000.");
    } finally {
      setIsEvaluating(false);
      e.target.value = '';
    }
  };

  return (
    <Layout>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-6">
          <div className="sticky top-24">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
              <span className="bg-indigo-100 text-indigo-700 p-2 rounded-lg mr-3">1</span>
              Configure Role
            </h2>
            <JDInput jd={jd} setJd={setJd} />

            <div className="mt-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                <span className="bg-indigo-100 text-indigo-700 p-2 rounded-lg mr-3">2</span>
                Upload Resumes
              </h2>
              <div className="bg-white p-8 rounded-xl border-2 border-dashed border-slate-300 hover:border-indigo-400 transition-colors flex flex-col items-center justify-center relative group">
                <input
                  type="file"
                  multiple
                  accept=".txt,.md"
                  onChange={handleFileUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  disabled={isEvaluating}
                />
                <svg className="w-12 h-12 text-slate-400 group-hover:text-indigo-500 transition-colors mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                <p className="text-slate-600 font-medium">Click to upload resumes</p>
                <p className="text-xs text-slate-400 mt-2">Requires FastAPI backend on port 8000</p>
              </div>
              {error && (
                <p className="mt-4 text-sm text-red-600 font-medium bg-red-50 p-3 rounded-lg border border-red-100">
                  Error: {error}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-900 flex items-center">
              Full-Stack Agent Analysis
              <span className="ml-3 px-2 py-0.5 bg-slate-200 text-slate-600 rounded text-sm">
                {evaluations.length} Results
              </span>
            </h2>
          </div>

          <div className="space-y-6">
            {isEvaluating && (
              <div className="bg-white p-12 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center animate-pulse">
                <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-lg font-bold text-indigo-600">Agents are Analyzing...</p>
                <p className="text-slate-500 text-sm mt-1">Processing through FastAPI backend</p>
              </div>
            )}

            {evaluations.length === 0 && !isEvaluating && (
              <div className="bg-slate-50 border-2 border-dashed border-slate-200 p-24 rounded-xl flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-400">Dashboard Empty</h3>
                <p className="text-slate-400 max-w-xs mx-auto">Upload candidate resumes to trigger the Backend Agent Pipeline.</p>
              </div>
            )}

            {evaluations.map((ev) => (
              <EvaluationResult key={ev.id} evaluation={ev} />
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default App;
