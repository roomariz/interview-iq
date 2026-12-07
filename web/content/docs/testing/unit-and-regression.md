## Deterministic rules and probabilistic boundaries

Unit tests exercise deterministic scoring/normalisation, input validation, evidence
consistency and output reconciliation. Provider responses are synthetic. Regression
fixtures encode previous failures without making a model request to reproduce them.

| Concern | Associated tests | Invariant / limitation |
| --- | --- | --- |
| Verdict and confidence | `test_evaluation_calibration_levels.py`, `test_performance_reliability_separation.py` | Score verdict remains distinct from provisional reliability |
| Relevance | `test_relevance_regression.py` | Actual question substance governs; uncertain is not invented off-topic |
| Feedback/evidence | `test_feedback_integrity_regression.py`, `test_trust_consistency.py` | Unsupported coaching removed and aliases reconciled |
| Malformed evaluation | `test_evaluation_parser.py`, `test_evaluation_parser_repair.py` | Accepted structures satisfy parser contracts; repair is bounded |
| Questions | `test_question_contract_regression.py`, `test_single_question_steps.py` | Count/schema agreement and one-step progression |
| Provider transport | Google, Grok and Ollama test modules | Adapter construction and mocked handling, not remote capabilities |
| Frontend state | `web/tests/session.test.ts`, request lifecycle tests | Reset and stale-response behaviour with temporary state |
| Public docs | `web/tests/docs-publication.test.ts`, `docs-traceability.test.ts` | Exact approval membership, safe AST/assets, source symbols and requirements |

## Executable documentation

The advanced examples verifier extracts actual JSON fences from each endpoint page
and actual rows from the scoring page. Python validates request/response models,
field inventory/constraints and OpenAPI inventory. TypeScript validates the same
fences through Zod and checks intentional schema differences with negative fixtures.
This detects drift in the published examples rather than testing an unrelated copy.

Scoring rows test pass boundaries, reasoning floors, lower mean boundary, all-zero
and off-topic core values. Normalisation and confidence checks use their implemented
helpers. These tests establish calculations, not scientific validity of the rubric.

## Running locally

Use the pinned environment and synthetic settings. From the repository root:

```bash
python -m pytest tests/test_documentation_examples.py -q
```

From `web/`, `npm test` runs the existing Node test suite, including documentation
fixtures. `docs:check` validates approved hashes, source references and links.
Neither command needs live provider keys. Do not copy real operator configuration
into test fixtures or remove the network guard to force a test to pass.

## Evidence interpretation

The historical 637-pass backend and 41-pass frontend records belong to the earlier
working-tree expansion. New focused documentation runs are recorded separately in
the advanced acceptance record. A test file's existence is associated coverage,
not evidence of an executed pass. Parameterised test cases count separately in
pytest; do not compare a file count with a case count as if they were equivalent.
