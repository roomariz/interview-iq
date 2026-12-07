## Evidence status

Source review establishes implemented mechanisms. Mocks establish tested control
flow. Real infrastructure checks establish narrower environment-bound behaviour.
None alone proves user benefit, fairness, empirical calibration or sustained
production capacity. Historical records and fresh advanced checks remain distinct.

## Outstanding verification gates

| Gate | Why still separate / required environment | Method and acceptance | Release implication |
| --- | --- | --- | --- |
| Screen reader | NVDA/Chromium and physical mobile assistive technology require an interactive reviewer | Read landmarks, navigation, tables, code, diagrams and dialogs; no blocked tasks or critical announcements | No complete accessibility/conformance claim |
| Literal zoom/reflow | Viewport tests do not operate browser zoom | Actual 200%/400% zoom, keyboard/focus and task completion; no lost content or page overflow beyond allowed regions | Manual conformance gate remains |
| Linux CI | Isolated local Ubuntu checks have fresh evidence; remote workflow remains unexecuted for this candidate | Fresh remote Ubuntu jobs with pinned installs, all jobs green and skips explained | Local Linux results do not establish remote CI |
| Real Redis / managed service | Isolated Redis Lua, quota, expiry and process-recovery checks pass locally | Separately approved managed-service/REST and hosted control checks with no production-data exposure | Local Redis execution does not certify the hosted service |
| Load testing | Bounded local ASGI workload with synthetic provider work and isolated Redis passes control invariants | Agree separate hosted/provider workload, limits and numerical targets before execution | Local latency is descriptive; no Production capacity claim |
| Live providers | External inference and changing models/availability not authorised here | Separately approved synthetic cases, fixed model/prompt versions and bounded calls/cost; record errors and rubric agreement | No current quality/free-availability claim |
| Hosted release | No deployment or cloud mutation authorised | New reviewed source-bound release then bounded docs/app/header checks; match accepted artefact | No claim this portal is deployed |
| Server-only JS comparison | Earlier equivalent 65-page paired comparison passed locally | Preserve its cohort: 6,044-byte initial-JS gzip increment against an 81,920-byte proposal | Historical result; not a new 75-page comparison |

## Locally achievable scope

Source/schema/score examples, static publication, lint/types/build, mocked browser,
axe and responsive viewport checks can run without external resources. Those are
appropriate advanced documentation checks. Source files and installed prerequisites
are checked before attempting infrastructure work. A confirmed unavailable
environment is recorded; it is not repeatedly retried or silently waived.

Real Redis can be local when a suitable executable/container and explicitly isolated
fixture configuration exist. The advanced record states actual availability and
outcomes; it must not imply a mock tested Lua. Network-isolated tests continue to
reject external services. No production datastore is used for this work.

## Reading recorded results

The historical expansion record on 5 December 2026 used an uncommitted working tree
based on `1b4bde7`, Windows/Python 3.12.7 and Node 24.18.0. It reports 637 backend
passes, 30 skips, three deselections; 41 frontend units; 34 full browser cases.
Focused reruns overlap those suites. The internal expansion acceptance/verification
and advanced acceptance records retain command, environment, counts and limitations.
No public raw-log or confidential-receipt download is provided.

New failures or missing prerequisites remain open until resolved with suitable
evidence. Neither a source-review date nor a successful local build is a substitute
for release approval, independent review or actual hosted verification.
