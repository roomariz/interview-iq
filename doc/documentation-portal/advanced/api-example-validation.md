# API example validation

7 December 2026, Europe/Berlin. Local working tree on `frontend-update`,
source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`. No commit/push/deployment.

## Executed fixtures

Twelve JSON examples: five requests, five responses, health response and backend
validation error. Python extracts the actual Markdown fences and validates them with
current Pydantic models; TypeScript extracts the same fences and applies current Zod.
The evaluation response is explicitly a minimal contract illustration, not a complete
or live rich pipeline record. All data/credentials are synthetic or inert placeholders.

The Python verifier also compares per-action field inventories, requiredness,
enumerations and published defaults/bounds; checks six backend OpenAPI operations
and bearer metadata; confirms framework schema/docs routes without exposing them.
Known negative contract-difference fixtures are exercised on both language sides.
The existing real-ASGI/proxy bridge passes with synthetic services.

## Scoring and confidence

Seven published score rows are recomputed by shared.scoring, including mean/reasoning
boundaries and off-topic values. Four optional normalisation mappings and disabled
default are checked separately. Missing/invalid helper input and the confidence
penalty formula are checked. Intermediate uncertain overall 0.29 versus final 0.49
and low/provisional status are executed, avoiding a misleading universal cap claim.

## Evidence and limits

7 December, Windows/Python 3.12.7 and Node 24.22.3, uncommitted advanced candidate.
Commands: focused pytest including test_documentation_examples.py; npm test in web.
Actual logs: backend-final.log, frontend-unit-final.log and closing-unit.log under
.verification-local/docs-advanced/. Fifteen Python documentation cases are included
in the 116-pass focused cohort, not added to it. Two new TS cases are part of 44 units.
Schema validity does not establish model quality, full schema equivalence or real Redis.
