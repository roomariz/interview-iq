## Primary implementation references

The [source repository](https://github.com/roomariz/interview-iq) is the implementation reference. Every approved article has source paths, symbols, requirements and associated tests in its review footer. Committed links identify the reviewed source base; unreleased documentation tooling is labelled as working-tree source. File existence or a permalink alone does not prove execution.

| Subject | Authoritative portal reference | Implementation entry points |
| --- | --- | --- |
| Product purpose and gaps | [Capabilities](/docs/introduction/capabilities) | Setup, session state and original requirement IDs |
| Architecture and trust | [Architecture](/docs/architecture) | `web/lib/proxy.ts`, `api/index.py`, `api/security.py` |
| Evaluation and providers | [AI engineering](/docs/ai) | `EvaluationPipeline`, `call_llm`, request-scoped selection |
| Request/response compatibility | [Contracts](/docs/api/types-and-validation) | `shared/api_contracts.py`, `web/lib/contracts.ts` |
| Quotas and concurrency | [Redis](/docs/security/redis-and-concurrency) | `Admission`, `ADMIT`, `RENEW`, `RELEASE` |
| Reproducible checks | [Testing](/docs/testing) | Python/Node/Playwright suites, blocked provider networking |
| Release controls | [Operations](/docs/operations) | Source manifests, approval-bound scripts and receipts |
| Case studies and skill evidence | [History and skills](/docs/engineering/history-and-skills) | Source-bound milestones and qualified capability matrix |

## Framework documentation

[Next.js documentation](https://nextjs.org/docs), [React documentation](https://react.dev/learn) and [FastAPI documentation](https://fastapi.tiangolo.com/) explain framework concepts. They are external references, not evidence that this project's implementation satisfies every framework recommendation. Installed versions and project source govern local behaviour; external documentation can change independently.

## Historical and current evidence

The history page links selected commits rather than publishing private operational records. Local verification reports retain exact command scope, environment, failures and limitations outside the public pipeline. Public case studies summarise supported findings and clearly distinguish historical measurements from current checks.

The documentation experience uses a task-oriented technical reader with navigation, search and source metadata. A reference site's visual conventions do not imply shared implementation, endorsement or equivalent engineering maturity.

## Independent examination

Follow the footer from claim to source and test. Run the [development workflow](/docs/development/testing) with synthetic data, then assess [remaining gates](/docs/testing/evidence-and-gaps). Confirm the revision before comparing results. No provider key or live submission is needed to read the documentation. Do not interpret potential applications or contribution metadata as independently validated personal or social outcomes.
