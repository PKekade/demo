
export interface CandidateEvaluation {
  id: string;
  candidateName: string;
  overallScore: number;
  alignmentReasoning: string;
  agentReasoningLog: {
    scrutinizerNotes: string;
    criticNotes: string;
    strategistNotes: string;
  };
  keyStrengths: string[];
  keywordAnalysis: {
    stuffingDetected: boolean;
    suspiciousKeywords: string[];
    justification: string;
  };
  gapsAndInconsistencies: {
    point: string;
    impact: string;
  }[];
  interviewQuestions: {
    question: string;
    targetSkill: string;
    probeReason: string;
  }[];
  scoringBreakdown: {
    technicalSkills: number;
    experienceDepth: number;
    culturalFitPotential: number;
  };
  status: 'pending' | 'processing' | 'completed' | 'failed';
}

export interface JobDescription {
  title: string;
  content: string;
}

export interface ResumeData {
  fileName: string;
  content: string;
}
