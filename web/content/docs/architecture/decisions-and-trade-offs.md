## Technology stack and implemented fit

The table explains the role each technology plays in the current implementation. Its suitability is retrospective engineering analysis unless a dated design record explicitly establishes original selection intent. It is not a fabricated account of framework comparisons.

| Technology | Where used and problem addressed | Integration and trade-off |
| --- | --- | --- |
| Next.js 16 / React 19 | Frontend routes, practice state and static documentation | Server proxy keeps backend credentials private; browser state is lost on refresh |
| TypeScript / Zod | Browser/proxy contracts and runtime JSON validation | Explicit checks across untrusted HTTP; Python schemas must remain aligned |
| Python 3.12 / FastAPI / Pydantic | Backend routes, orchestration and validated models | Reuses existing Python services; independent deployment and contract maintenance |
| Redis and Lua | Atomic quota/lease admission across workers | Shared resource controls; fail-closed behaviour reduces availability during Redis failure |
| Existing provider adapters | Question and evaluation generation | Configurable integrations; third-party output and availability remain uncertain |
| Markdown / react-markdown / remark-gfm | Non-executable documentation source and semantic tables | Hash-bound publication; authoring requires review rather than arbitrary runtime content |
| Shiki | Build-side code tokenisation in light/dark themes | Readable examples without shipping the highlighter as a browser editor |
| Pytest / Node tests / Playwright | Python regressions, contract tests and rendered workflows | Synthetic evidence supports software behaviour, not live model validity |

## What the repository establishes

The current source implements a separate Next.js frontend and FastAPI backend. Historical specifications describe an earlier frontend and richer future features. Those records retain provenance and are not rewritten as current runtime evidence.

Schema duplication is a deliberate maintenance responsibility in this architecture. Ephemeral state avoids a recovery database in the active flow but provides no cross-session history. Conservative output grounding can remove useful-looking coaching when evidence is insufficient. Resource admission protects shared capacity but does not demonstrate a capacity benchmark.

## Evaluate alternatives honestly

No comprehensive contemporaneous comparison of all current framework alternatives was found. Do not infer that a particular database, framework or model was rejected on measured grounds. Future design changes need explicit requirements, trade-off review and regression evidence.

See [frontend](/docs/architecture/frontend), [backend](/docs/architecture/backend) and [engineering capabilities](/docs/engineering).
