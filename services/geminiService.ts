
import { GoogleGenAI, Type } from "@google/genai";
import { CandidateEvaluation, JobDescription } from "../types";

export class HiringAgentService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async evaluateCandidate(
    jd: JobDescription,
    resumeText: string,
    fileName: string
  ): Promise<CandidateEvaluation> {
    const response = await this.ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `SYSTEM ARCHITECTURE: AGENTIC COMMITTEE ORCHESTRATION
              
              CONTEXT:
              JOB_DESCRIPTION: "${jd.title}" - ${jd.content}
              RESUME_CONTENT: "${resumeText}"

              TASK: Process the resume through three virtual agents and provide a unified evaluation.

              AGENT 1: THE SCRUTINIZER (Extraction & Verification)
              - Focus ONLY on evidence.
              - Rule: If a skill is listed but has no associated project/company in the timeline, mark it "Suspicious."

              AGENT 2: THE CRITIC (Logic & Anti-Fraud)
              - Detect "Keyword Stuffing" and AI-generated resume filler.
              - Flag logical inconsistencies (e.g., tech stacks that didn't exist during the claimed years).

              AGENT 3: THE STRATEGIST (Synthesis)
              - Combine logs from Agent 1 and 2.
              - Calculate a final score based on REAL verified experience.
              - Create 3 probing questions that "Agent 2" would want to ask to confirm or debunk the candidate's claims.`
            }
          ]
        }
      ],
      config: {
        thinkingConfig: { thinkingBudget: 8000 },
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            candidateName: { type: Type.STRING },
            overallScore: { type: Type.NUMBER },
            alignmentReasoning: { type: Type.STRING },
            agentReasoningLog: {
              type: Type.OBJECT,
              properties: {
                scrutinizerNotes: { type: Type.STRING },
                criticNotes: { type: Type.STRING },
                strategistNotes: { type: Type.STRING }
              },
              required: ["scrutinizerNotes", "criticNotes", "strategistNotes"]
            },
            keyStrengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            keywordAnalysis: {
              type: Type.OBJECT,
              properties: {
                stuffingDetected: { type: Type.BOOLEAN },
                suspiciousKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
                justification: { type: Type.STRING }
              },
              required: ["stuffingDetected", "suspiciousKeywords", "justification"]
            },
            gapsAndInconsistencies: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  point: { type: Type.STRING },
                  impact: { type: Type.STRING }
                },
                required: ["point", "impact"]
              }
            },
            interviewQuestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  targetSkill: { type: Type.STRING },
                  probeReason: { type: Type.STRING }
                },
                required: ["question", "targetSkill", "probeReason"]
              }
            },
            scoringBreakdown: {
              type: Type.OBJECT,
              properties: {
                technicalSkills: { type: Type.NUMBER },
                experienceDepth: { type: Type.NUMBER },
                culturalFitPotential: { type: Type.NUMBER }
              },
              required: ["technicalSkills", "experienceDepth", "culturalFitPotential"]
            }
          },
          required: [
            "candidateName", 
            "overallScore", 
            "alignmentReasoning", 
            "agentReasoningLog", 
            "keyStrengths", 
            "keywordAnalysis", 
            "gapsAndInconsistencies", 
            "interviewQuestions", 
            "scoringBreakdown"
          ]
        }
      }
    });

    const data = JSON.parse(response.text || '{}');
    return {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      status: 'completed'
    } as CandidateEvaluation;
  }
}

export const hiringAgent = new HiringAgentService();
