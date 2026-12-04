import { contracts, questionRequest, questionResponse, safeInput, type Action } from "./contracts";
import { issueVisitor, validVisitor } from "./visitor";

export const mockBackend = "https://interviewiq-api-preview-28ndht991-roomas-projects.vercel.app";
const maximumBytes = 65536;
export class ProxyError extends Error {
  constructor(public status: number, message: string) { super(message); }
}
export function backendConfig(env: Record<string, string | undefined> = process.env) {
  const url = new URL(env.BACKEND_API_URL || "http://127.0.0.1:8000");
  const local = ["127.0.0.1", "localhost", "[::1]"].includes(url.hostname);
  const trustedRemote = url.protocol === "https:" && !local &&
    url.origin === env.BACKEND_TRUSTED_ORIGIN;
  if (url.username || url.password || url.search || url.hash || url.pathname !== "/" ||
      !(local && url.protocol === "http:" || url.origin === mockBackend || trustedRemote) ||
      env.VERCEL && local) throw new Error("Invalid backend");
  const secret = env.BACKEND_API_SECRET || "";
  const signingKey = env.BACKEND_VISITOR_SIGNING_KEY || "";
  if (Buffer.byteLength(secret) < 32 || Buffer.byteLength(signingKey) < 32 || secret === signingKey) throw new Error("Invalid secrets");
  const bypass = env.BACKEND_PROTECTION_BYPASS_SECRET || "";
  if (!local && !/^[\x21-\x7e]{1,512}$/.test(bypass)) throw new Error("Backend protection bypass missing or invalid");
  const allowApiKey = local || trustedRemote && env.BACKEND_ALLOW_SESSION_API_KEYS === "true";
  return { url: url.origin, secret, signingKey, bypass, allowApiKey };
}
export async function readLimited(stream: ReadableStream<Uint8Array> | null, maximum = maximumBytes) {
  if (!stream) throw new ProxyError(422, "Please check the interview inputs.");
  const reader = stream.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const result = await reader.read();
      if (result.done) break;
      size += result.value.byteLength;
      if (size > maximum) { await reader.cancel(); throw new ProxyError(413, "The interview content is too large."); }
      chunks.push(result.value);
    }
  } finally { reader.releaseLock(); }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}
const messages: Record<number, string> = {
  401: "The interview service connection is not authorised.",
  413: "Please shorten your CV or job description.", 422: "Please check the interview inputs and their lengths.",
  429: "Please wait before trying again.", 503: "The interview service is busy. Please try again later.",
  504: "The interview service took too long. Please try again.",
};
export async function proxyInterview(request: Request, action: string, token: string,
  env: Record<string, string | undefined> = process.env, transport: typeof fetch = fetch) {
  const origin = request.headers.get("origin");
  const url = new URL(request.url);
  const expectedOrigin = `${url.protocol}//${request.headers.get("host") || url.host}`;
  if (origin !== expectedOrigin || request.headers.get("sec-fetch-site") === "cross-site")
    throw new ProxyError(403, "Please submit from the InterviewIQ page.");
  if (!Object.hasOwn(contracts, action)) throw new ProxyError(404, "Endpoint not found.");
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    throw new ProxyError(415, "Please submit JSON interview data.");
  const contract = contracts[action as Action];
  let body;
  try { body = await readLimited(request.body); }
  catch (error) { if (error instanceof ProxyError) throw error; throw new ProxyError(422, messages[422]); }
  const parsed = contract[0].safeParse(body);
  if (!parsed.success || !safeInput(parsed.data)) throw new ProxyError(422, messages[422]);
  let config;
  try { config = backendConfig(env); }
  catch { throw new ProxyError(503, "The interview service connection is not configured."); }
  const providerKey = request.headers.get("x-interview-provider-key") || "";
  if (providerKey && (!/^[\x21-\x7e]{1,512}$/.test(providerKey) || !config.allowApiKey || config.url === mockBackend))
    throw new ProxyError(422, "Session API keys are unavailable or invalid for this service.");
  const visitor = validVisitor(token, config.signingKey) ? token : issueVisitor(config.signingKey);
  const headers: Record<string, string> = { "Content-Type": "application/json",
    Authorization: `Bearer ${config.secret}`, "X-Interview-Visitor": visitor };
  if (providerKey) headers["X-Interview-Provider-Key"] = providerKey;
  if (config.bypass) headers["x-vercel-protection-bypass"] = config.bypass;
  try {
    const response = await transport(`${config.url}/api/interview/${action}`, {
      method: "POST", headers, body: JSON.stringify(parsed.data), redirect: "error",
      cache: "no-store", signal: AbortSignal.any([request.signal, AbortSignal.timeout(180000)]),
    });
    if (!response.ok) throw new ProxyError(response.status in messages ? response.status : 502,
      messages[response.status] || "Interview service unavailable. Please try again.");
    const output = contract[1].safeParse(await readLimited(response.body, 1048576));
    if (!output.success) throw new Error("Invalid output");
    if (action === "question" && questionResponse.parse(output.data).questions.length !==
        questionRequest.parse(parsed.data).question_list_count) throw new Error("Incomplete questionnaire");
    if (config.url === mockBackend && (action === "context" || action === "providers"))
      return { data: { ...output.data, mock_mode: true }, visitor };
    return { data: output.data, visitor };
  } catch (error) {
    if (error instanceof ProxyError) throw error;
    throw new ProxyError(502, "The interview service returned no valid result. Please try again.");
  }
}
