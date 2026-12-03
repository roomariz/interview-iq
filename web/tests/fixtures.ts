import { evaluationResponse } from "../lib/contracts";
export const answer = "I would measure request latency, inspect the query plan and compare the result after the change using representative traffic.";
export const context = { mock_mode: true, tech_stack: ["Python / FastAPI"], competencies: ["Reliability"], question_type: "technical",
  gap_analysis: { has_gaps: true, missing_skills: ["sql"] }, model: "local-mocked-model", provider: "mock",
  free_mode: false, session_question_limit: 5, question_list_count: 1 };
export function question(index: number) { return `A service has slow requests in scenario ${index}. How would you diagnose the bottleneck?`; }
export function evaluation(q = question(1), a = answer) {
  return evaluationResponse.parse({ question: q, answer: a,
    scores: { relevance: 8, structure: 4, specificity: 6, communication: 7, problem_solving_approach: 8 },
    overall_decision: "borderline pass", feedback: { summary: "Your diagnosis is grounded in evidence.",
      strengths: ["You measure before making changes."], key_issues: ["Explain your sequence more clearly."],
      improvements: ["Separate diagnosis, action and verification."] },
    follow_up: { question: "How would you decide when to roll back?", target_dimension: "structure" },
    trust: { trust_level: "medium", score_confidence: 0.6, decision_confidence: "high" },
    evaluation_confidence: { overall: 0.6 }, overall_decision_detail: { interpretation: "The performance verdict is separate from assessment uncertainty." },
    reasoning: { clarity: "A clear diagnostic approach.", trade_off_awareness: "Consider rollback criteria." },
  });
}
