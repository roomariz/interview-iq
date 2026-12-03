import { z } from "zod";

const short = z.string().trim().max(300);
const question = z.string().trim().min(1).max(6000);
const context = z.string().trim().max(20000);
const texts = z.array(short).max(30);
const record = z.record(z.string(), z.unknown());
const provider = z.enum(["", "google", "open-router", "ollama", "grok"]);
const selection = { provider: provider.optional(), model: short.optional() };
export const dimensions = {
  relevance: "Relevance", structure: "Structure", specificity: "Specificity",
  communication: "Communication", problem_solving_approach: "Problem-Solving Approach",
} as const;
export const contextRequest = z.object({
  ...selection,
  role: short.min(1), cv_context: context.default(""), jd_context: context.default(""),
  question_type: short.default("auto"),
}).strict();
export const questionRequest = contextRequest.extend({
  difficulty: z.enum(["Easy", "Medium", "Hard"]), persona: z.enum(["Friendly", "Neutral", "Strict"]),
  response_style: z.enum(["Concise", "Detailed"]), focus: short.default(""),
  temperature: z.number().min(0).max(1), question_index: z.number().int().min(1).max(10),
  question_list_count: z.number().int().min(1).max(5), asked_topics: texts.default([]),
  tech_stack: texts.default([]), competencies: texts.default([]),
  previous_questions: z.array(question).max(10).default([]), gap_analysis: record.default({}),
});
export const evaluationRequest = z.object({ ...selection, question, answer: z.string().trim().min(50).max(2000) }).strict();
export const exampleRequest = z.object({ ...selection, answer: z.string().trim().min(1).max(2000) }).strict();
export const providerOptions = z.object({
  mock_mode: z.boolean().default(false),
  api_key_required: z.boolean().default(false),
  providers: z.array(z.object({ provider: provider.exclude([""]), models: z.array(short.min(1)).min(1) })),
  allow_api_key: z.boolean(), default_provider: z.string(), default_model: z.string(),
});
export type ProviderOptions = z.infer<typeof providerOptions>;
export const contextResponse = z.object({
  mock_mode: z.boolean().default(false),
  tech_stack: z.array(z.string()), competencies: z.array(z.string()), question_type: z.string(),
  gap_analysis: record, model: z.string(), provider: z.string(), free_mode: z.boolean(),
  session_question_limit: z.number().int().min(1).max(10), question_list_count: z.number().int().min(1).max(5),
});
const score = z.number().int().min(0).max(10);
export const scoresSchema = z.object({ relevance: score, structure: score, specificity: score,
  communication: score, problem_solving_approach: score });
export const questionResponse = z.object({
  questions: z.array(z.object({ question }).catchall(z.unknown())).min(1).max(5),
  meta: record, llm_metadata: record.default({}),
});
export const evaluationResponse = z.object({
  question, answer: z.string(), scores: scoresSchema,
  overall_decision: z.enum(["pass", "borderline pass", "borderline_pass", "borderline", "fail"]),
  feedback: record, follow_up: record,
}).catchall(z.unknown());
export const exampleResponse = z.object({ text: z.string().max(12000) });
export const contracts = {
  providers: [z.object({}).strict(), providerOptions],
  context: [contextRequest, contextResponse], question: [questionRequest, questionResponse],
  evaluate: [evaluationRequest, evaluationResponse], "example-answer": [exampleRequest, exampleResponse],
} as const;
export type Action = keyof typeof contracts;
export type Context = z.infer<typeof contextResponse>;
export type Evaluation = z.infer<typeof evaluationResponse>;
export type Question = z.infer<typeof questionResponse>["questions"][number];
export type Settings = z.infer<typeof questionRequest>;
export type Scores = z.infer<typeof scoresSchema>;

export function safeInput(value: unknown, depth = 0): boolean {
  if (depth > 8) return false;
  if (typeof value === "string") return value.length <= 20000 && !/\x00|ignore (all )?(previous )?instructions|disregard previous instructions|override system|system prompt|developer message|prompt injection/i.test(value);
  if (Array.isArray(value)) return value.length <= 40 && value.every(v => safeInput(v, depth + 1));
  if (value && typeof value === "object") return Object.keys(value).length <= 40 && Object.values(value).every(v => safeInput(v, depth + 1));
  return true;
}
