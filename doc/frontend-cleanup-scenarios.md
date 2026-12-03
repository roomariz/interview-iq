# Legacy browser assertion decisions

Original source: Git HEAD `8b3f210`, `tests/test_playwright_interview_evaluation.py`.
There were four evaluation cases and four journey cases, all already deselected.
The earlier six-plus-two description was incorrect. Neither original function
actually navigated to session summary; the migrated journey tests also do that.

## Relevant assertions migrated

Each row runs independently in `web/e2e/scenarios.spec.ts`. Responses are synthetic
at the browser evaluation boundary, as the original scenarios replaced the entire
evaluation service. These are rendering/behaviour checks, not model-quality tests.
The separate G1 cases use real FastAPI and provider-boundary doubles.

| Original case | Original responsibilities retained in current assertions |
|---|---|
| evaluation/out_of_scope | Fail; low reliability; off-topic interpretation; no caching, latency improvement or trade-offs. |
| evaluation/ok | Borderline pass; medium reliability; limited evidence; missing metrics and weak structure; no strong metrics. Current test calls this weak. |
| evaluation/good | Pass; medium reliability; limited evidence; no off-topic/fail coaching; reasoning plus latency/ms. |
| evaluation/best | Pass; high reliability; strong evidence; no borderline/fail coaching; reasoning, latency and both 120ms/400ms. |
| journey/out_of_scope | Fail/low/off-topic; relevant-question guidance; no caching, latency, trade-off, metrics or technical coaching. |
| journey/weak | Borderline/medium/limited evidence; missing metrics and weak structure; no caching or invented 120ms/400ms. |
| journey/good | Pass/medium/limited evidence; latency and reasoning; no off-topic, fail or caching coaching. |
| journey/best | Pass/high/strong evidence; both metric quotes and trade-off reasoning; no borderline/fail/caching coaching. |

Every case asserts the visible verdict, reliability, interpretation, summary and
follow-up. Required/forbidden tokens are checked in rendered coaching paragraphs,
excluding the raw JSON diagnostic disclosure. Journey cases additionally assert
the exported answer equals the response, count is one and recap matches feedback.
The original best-case numbers are fixture quotes; no improvement direction or
live assessment validity is inferred from them.

## Obsolete implementation assertions and pre-existing differences

| Original assertion or mechanism | Classification and decision |
|---|---|
| `?screen=question`, `_stcore/health`, `.feedback-*` selectors, screenshot filenames | Obsolete retired implementation. Current tests use normal setup, roles, labels and current rendering. |
| Outcome casing and old outcome-card DOM | Obsolete representation; same verdict asserted against the current h1. |
| Reliability card `Confidence` label | Relevant uncertainty preserved through canonical `trust.trust_level`, shown as Assessment reliability. It is not the verdict. |
| Exact old `Assessment` labels | Pre-existing feature/copy difference: Next.js renders backend interpretation rather than manufacturing these labels. Tests supply supported interpretation and verify it is preserved. Requiring production to generate exactly these three old phrases requires a separately authorised product decision. |
| Old journey `Off-topic`, `Borderline`, `Pass` label anywhere in body | Relevant meaning covered by the exact verdict or interpretation; old duplicated badge is obsolete. |
| Old grounding extraction | Helper read the field but neither test asserted it. No removed assertion or new feature implied. |
| No caching anywhere on off-topic page | Relevant coaching assertion retained; raw JSON may contain schema/diagnostic words and is not fabricated coaching. No obsolete whole-document ban is imposed on diagnostics. |
| Reasoning/trade-off/metric and forbidden-claim checks | Relevant; migrated individually above, with visible paragraph assertions. |
| Waits, Python browser process and CSS helpers | Obsolete tooling; current owned production servers and Playwright lifecycle replace them. |

These differences existed in Next.js at original HEAD. They are not reclassified
as newly fixed features. G2's current behavioural coverage is closed when all eight
replacement cases pass. Exact old copy remains a deferred product choice, separate
from cleanup regression acceptance. No production behaviour was changed for G2.
