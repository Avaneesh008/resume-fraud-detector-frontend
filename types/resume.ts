export interface ResumeAnalysisResult {
  id: string;
  filename: string;
  fraud_score: number;
  risk_level: "LOW" | "MEDIUM" | "HIGH";
  duplicate_similarity: number;
  validations: {
    email: boolean;
    phone: boolean;
    timeline: boolean;
    skills: number;
  };
  flags: string[];
  ai_summary: string;
  timestamp: string;
}
