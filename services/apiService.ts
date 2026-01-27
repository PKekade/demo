
import { CandidateEvaluation, JobDescription } from "../types";

export class HiringApiService {
  private baseUrl = "http://localhost:8000";

  async evaluateCandidate(
    jd: JobDescription,
    resumeFile: File
  ): Promise<CandidateEvaluation> {
    const formData = new FormData();
    formData.append("jd_title", jd.title);
    formData.append("jd_content", jd.content);
    formData.append("resume", resumeFile);

    const response = await fetch(`${this.baseUrl}/evaluate`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || "Failed to evaluate candidate");
    }

    const data = await response.json();
    return {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      status: 'completed'
    } as CandidateEvaluation;
  }
}

export const hiringAgent = new HiringApiService();
