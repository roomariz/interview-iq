// Hosted HTML/catalogue are real. Every inference route is intercepted locally.
import { createRequire } from 'node:module';
import { readFile, writeFile, rename } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const require = createRequire(resolve(root, 'web/package.json'));
const { chromium, expect } = require('@playwright/test');
const { context: fixtureContext, question, evaluation, answer } = await import('../../web/tests/fixtures.ts');
const [origin, evidencePath] = process.argv.slice(2);
let raw = '';
for await (const chunk of process.stdin) raw += chunk;
const inputs = JSON.parse(raw);
raw = '';
const evidence = {};
let step = 'initialisation';
let browser;
const key = 'synthetic-preview-verification-personal-key';
const record = async (name, value) => {
  evidence[name] = value;
  await writeFile(evidencePath + '.tmp', JSON.stringify(evidence, null, 2) + '\n');
  await rename(evidencePath + '.tmp', evidencePath);
  console.log('Frontend verification: ' + name);
};
const privateValues = Object.values(inputs);
const privateFree = text => privateValues.every(value => !value || !text.includes(value));
try {
  step = 'deployment_protection';
  const protection = await fetch(origin, { redirect: 'manual' });
  const location = new URL(protection.headers.get('location') || '/', origin);
  expect([401, 403].includes(protection.status) ||
    (protection.status === 302 && location.protocol === 'https:' && location.hostname === 'vercel.com')).toBe(true);
  await record(step, { passed: true, status: protection.status });
  browser = await chromium.launch({ channel: 'chrome', headless: true });
  const context = await browser.newContext({ extraHTTPHeaders: {
    'x-vercel-protection-bypass': inputs.FRONTEND_PROTECTION_BYPASS_SECRET,
  } });
  const page = await context.newPage();
  const submissions = [];
  const serverSecrets = privateValues.filter(value => value !== inputs.FRONTEND_PROTECTION_BYPASS_SECRET);
  const scans = [];
  let responsePrivacy = true;
  let requestPrivacy = true;
  let scriptResponses = 0;
  page.on('response', response => {
    if (!['document', 'script', 'stylesheet', 'fetch', 'xhr'].includes(response.request().resourceType())) return;
    scans.push((async () => {
      try {
        responsePrivacy &&= privateFree(await response.text()) && privateFree(JSON.stringify(await response.allHeaders()));
        if (response.request().resourceType() === 'script') scriptResponses++;
      } catch { responsePrivacy = false; }
    })());
  });
  await page.route('**/*', async route => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin !== origin) return route.abort();
    const outgoing = JSON.stringify({ url: request.url(), headers: request.headers(), body: request.postData() });
    if (serverSecrets.some(value => value && outgoing.includes(value))) {
      requestPrivacy = false;
      return route.abort();
    }
    if (!url.pathname.startsWith('/api/interview/') || url.pathname.endsWith('/providers')) return route.continue();
    const action = url.pathname.split('/').at(-1);
    submissions.push({ action, body: request.postDataJSON(), key: request.headers()['x-interview-provider-key'] });
    const fixtures = { context: fixtureContext, question: { questions: [{ question: question(1) }], meta: {} },
      evaluate: evaluation() };
    if (!(action in fixtures)) return route.abort();
    return route.fulfill({ json: fixtures[action] });
  });
  step = 'html_and_real_provider_catalogue';
  const pageResponse = await page.goto(origin);
  expect(pageResponse.status()).toBe(200);
  expect(pageResponse.headers()['content-type']).toContain('text/html');
  expect(privateFree(await pageResponse.text())).toBe(true);
  await expect(page.getByRole('button', { name: 'Start Setup' })).toBeVisible();
  const catalogueResponse = page.waitForResponse(response => response.url().endsWith('/api/interview/providers'));
  await page.getByRole('button', { name: 'Start Setup' }).click();
  const response = await catalogueResponse;
  expect(response.status()).toBe(200);
  const catalogueText = await response.text();
  expect(privateFree(catalogueText)).toBe(true);
  const catalogue = JSON.parse(catalogueText);
  expect(catalogue.mock_mode).toBe(false);
  expect(catalogue.api_key_required).toBe(true);
  expect(catalogue.allow_api_key).toBe(true);
  const providers = catalogue.providers;
  expect(providers.length).toBeGreaterThan(1);
  await record(step, { passed: true, catalogue_status: 200, provider_count: providers.length });
  step = 'provider_model_binding_and_cookie';
  const provider = page.getByRole('combobox', { name: 'AI provider', exact: true });
  const model = page.getByRole('combobox', { name: 'AI model', exact: true });
  const keyInput = page.getByLabel('Your API key', { exact: true });
  for (const option of providers) {
    await provider.selectOption(option.provider);
    await expect(model).toHaveValue(option.models[0]);
    expect(await model.locator('option').allTextContents()).toEqual(option.models);
  }
  await provider.selectOption(providers[0].provider);
  await expect(keyInput).toHaveAttribute('type', 'password');
  await keyInput.fill(key);
  await provider.selectOption(providers[1].provider);
  await expect(keyInput).toHaveValue('');
  const cookie = (await context.cookies()).find(value => value.name === 'interviewiq_visitor');
  expect(cookie?.httpOnly && cookie?.secure && cookie?.sameSite === 'Strict').toBe(true);
  expect(await page.evaluate(() => document.cookie)).not.toContain('interviewiq_visitor');
  await record(step, { passed: true, http_only: true, secure: true, same_site: 'Strict' });
  step = 'session_key_with_mocked_inference';
  await keyInput.fill(key);
  await page.getByRole('button', { name: 'Start Interview' }).click();
  await expect(page.getByRole('heading', { name: /scenario 1/ })).toBeVisible();
  await page.getByLabel('Your answer', { exact: true }).fill(answer);
  await page.getByRole('button', { name: 'Submit Answer' }).click();
  await expect(page.getByRole('heading', { name: 'borderline pass', exact: true })).toBeVisible();
  for (const action of ['context', 'question', 'evaluate']) {
    const request = submissions.find(value => value.action === action);
    expect(request?.key).toBe(key);
    expect(request?.body.provider).toBe(providers[1].provider);
    expect(request?.body.model).toBe(providers[1].models[0]);
    expect(JSON.stringify(request?.body)).not.toContain(key);
  }
  const storage = () => page.evaluate(() => JSON.stringify({ local: { ...localStorage }, session: { ...sessionStorage } }));
  expect(await storage()).not.toContain(key);
  await page.getByRole('button', { name: 'End & View Summary' }).click();
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download Session JSON' }).click();
  const download = await downloadPromise;
  const report = await readFile(await download.path(), 'utf8');
  expect(report).not.toContain(key);
  expect(privateFree(report)).toBe(true);
  await page.getByRole('button', { name: 'Restart', exact: true }).click();
  await provider.selectOption(providers[0].provider);
  await expect(keyInput).toHaveValue('');
  await keyInput.fill(key);
  await page.reload();
  await page.getByRole('button', { name: 'Start Setup' }).click();
  await provider.selectOption(providers[0].provider);
  await expect(keyInput).toHaveValue('');
  expect(await storage()).not.toContain(key);
  await record(step, { passed: true, mocked_actions: submissions.length, hosted_inference_requests: 0,
    report_excludes_keys: true, restart_clears_key: true, refresh_clears_key: true });
  step = 'browser_response_and_bundle_privacy';
  await Promise.all(scans);
  expect(responsePrivacy && requestPrivacy).toBe(true);
  expect(scriptResponses).toBeGreaterThan(0);
  await record(step, { passed: true, responses_scanned: scans.length, client_scripts_scanned: scriptResponses,
    backend_secrets_in_browser_requests: false });
  await record('result', { passed: true });
} catch {
  await record('result', { passed: false, category: step });
  console.log('[Blocked] Frontend verification failed; category=' + step + '; sensitive diagnostics withheld.');
  process.exitCode = 1;
} finally {
  if (browser) await browser.close();
  for (const name of Object.keys(inputs)) delete inputs[name];
}
