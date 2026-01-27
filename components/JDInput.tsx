
import React from 'react';
import { JobDescription } from '../types';

interface Props {
  jd: JobDescription;
  setJd: (jd: JobDescription) => void;
}

export const JDInput: React.FC<Props> = ({ jd, setJd }) => {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
      <div className="mb-4">
        <label className="block text-sm font-semibold text-slate-700 mb-1">Job Title</label>
        <input
          type="text"
          value={jd.title}
          onChange={(e) => setJd({ ...jd, title: e.target.value })}
          placeholder="e.g. Senior Software Engineer"
          className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
        />
      </div>
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1">Requirements & Context</label>
        <textarea
          value={jd.content}
          onChange={(e) => setJd({ ...jd, content: e.target.value })}
          rows={6}
          placeholder="Paste the full job description or key requirements here..."
          className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none resize-none"
        />
      </div>
    </div>
  );
};
