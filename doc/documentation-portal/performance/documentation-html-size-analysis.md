# Documentation HTML size inventory

7 December 2026, Europe/Berlin. Local working tree `frontend-update`; source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`.

Same production `.next/server/app/docs.html` plus all 64 nested `.html` files;
no route exclusion. Baseline 4,172,440; final 1,858,695 bytes (55.45% reduction).

Content = UTF-8 bytes of canonical extracted searchable text. Article = rendered
`article` markup. Layout = HTML minus article and script elements (includes header,
rails, metadata, footer and route-specific non-article markup). Serial = all script
elements, including RSC. Code/diagram are article subsets; columns overlap.
Baseline shared shell varied per route, not a constant deduction.

| Route | Before HTML | After HTML | Content | Article | Layout | Serial | Code | Diagram |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| /docs | 65643 | 29547 | 2400 | 3629 | 10046 | 15872 | 0 | 0 |
| /docs/ai | 63795 | 29463 | 2571 | 4704 | 9070 | 15689 | 0 | 402 |
| /docs/ai/contextual-and-adaptive-questions | 67967 | 33280 | 4014 | 5697 | 9702 | 17881 | 0 | 414 |
| /docs/ai/evaluation-and-scoring | 72976 | 35823 | 4289 | 7066 | 9743 | 19014 | 0 | 443 |
| /docs/ai/failures-and-limitations | 64803 | 30080 | 3680 | 4952 | 8904 | 16224 | 0 | 0 |
| /docs/ai/grounding-confidence-and-integrity | 74977 | 38623 | 5711 | 7732 | 10294 | 20597 | 0 | 0 |
| /docs/ai/prompts | 67607 | 32273 | 3679 | 5606 | 9274 | 17393 | 588 | 0 |
| /docs/ai/providers | 69320 | 33793 | 4571 | 6527 | 9131 | 18135 | 0 | 369 |
| /docs/ai/relevance | 63083 | 29068 | 3044 | 4339 | 8882 | 15847 | 0 | 0 |
| /docs/api | 61468 | 27119 | 2679 | 4231 | 8131 | 14757 | 0 | 0 |
| /docs/api/context | 89825 | 39091 | 4097 | 12812 | 8936 | 17343 | 6110 | 0 |
| /docs/api/errors-and-authentication | 71203 | 31982 | 3535 | 6954 | 8518 | 16510 | 1457 | 0 |
| /docs/api/evaluate | 87590 | 38371 | 4226 | 12289 | 8956 | 17126 | 6148 | 0 |
| /docs/api/example-answer | 71004 | 31103 | 3263 | 6894 | 8944 | 15265 | 1610 | 0 |
| /docs/api/health | 57891 | 23743 | 1138 | 2924 | 7828 | 12991 | 611 | 0 |
| /docs/api/providers | 76318 | 33188 | 3491 | 8512 | 8942 | 15734 | 2743 | 0 |
| /docs/api/question | 88981 | 39338 | 4429 | 12527 | 8902 | 17909 | 4978 | 0 |
| /docs/api/types-and-validation | 71576 | 34244 | 5279 | 7660 | 8427 | 18157 | 0 | 0 |
| /docs/architecture | 64625 | 28369 | 2291 | 5021 | 8171 | 15177 | 844 | 729 |
| /docs/architecture/backend | 60759 | 26233 | 2045 | 3348 | 8583 | 14302 | 0 | 0 |
| /docs/architecture/contracts | 58120 | 24477 | 1739 | 2738 | 8190 | 13549 | 0 | 0 |
| /docs/architecture/decisions-and-trade-offs | 62009 | 27223 | 2621 | 3880 | 8538 | 14805 | 0 | 0 |
| /docs/architecture/frontend | 61979 | 28250 | 2494 | 4189 | 8642 | 15419 | 0 | 394 |
| /docs/architecture/request-lifecycle | 59080 | 26296 | 1952 | 3059 | 8615 | 14622 | 0 | 0 |
| /docs/development | 55497 | 23233 | 1416 | 2301 | 7750 | 13182 | 0 | 0 |
| /docs/development/conventions-and-contributing | 55896 | 24009 | 1638 | 2396 | 7878 | 13735 | 0 | 0 |
| /docs/development/environment | 57561 | 24396 | 1830 | 2795 | 8044 | 13557 | 0 | 0 |
| /docs/development/frontend-and-backend | 61062 | 25322 | 1486 | 4011 | 8001 | 13310 | 2007 | 0 |
| /docs/development/installation | 67256 | 27950 | 1581 | 6031 | 7962 | 13957 | 4120 | 0 |
| /docs/development/repository | 58860 | 24694 | 1766 | 2987 | 8082 | 13625 | 0 | 0 |
| /docs/development/testing | 67050 | 27649 | 1710 | 6123 | 7884 | 13642 | 4029 | 0 |
| /docs/engineering | 60042 | 25916 | 2377 | 3544 | 7855 | 14517 | 0 | 0 |
| /docs/guides | 55623 | 23262 | 1546 | 2555 | 7620 | 13087 | 0 | 0 |
| /docs/guides/configuration | 59908 | 26817 | 2167 | 3533 | 8585 | 14699 | 0 | 0 |
| /docs/guides/cv-and-job-description | 61257 | 27664 | 2104 | 3816 | 8617 | 15231 | 497 | 0 |
| /docs/guides/evaluation-and-feedback | 61939 | 28304 | 2316 | 4141 | 8740 | 15423 | 0 | 0 |
| /docs/guides/interview-workflow | 58787 | 25905 | 2227 | 3470 | 8162 | 14273 | 0 | 376 |
| /docs/guides/questions | 63478 | 29673 | 2648 | 4636 | 9147 | 15890 | 0 | 383 |
| /docs/guides/summaries-and-exports | 59841 | 27020 | 2237 | 3698 | 8426 | 14896 | 0 | 0 |
| /docs/guides/troubleshooting | 59652 | 25675 | 2103 | 3367 | 8159 | 14149 | 0 | 0 |
| /docs/introduction | 55072 | 22575 | 1343 | 2233 | 7408 | 12934 | 0 | 0 |
| /docs/introduction/capabilities | 62526 | 26703 | 2458 | 3875 | 8209 | 14619 | 0 | 0 |
| /docs/introduction/problem-and-purpose | 59350 | 25739 | 2251 | 3497 | 7828 | 14414 | 0 | 0 |
| /docs/introduction/quickstart | 58061 | 25065 | 2081 | 3060 | 7887 | 14118 | 0 | 0 |
| /docs/operations | 62133 | 26571 | 1783 | 3433 | 8998 | 14140 | 0 | 424 |
| /docs/operations/configuration-and-environments | 65150 | 28939 | 3039 | 4403 | 9151 | 15385 | 0 | 0 |
| /docs/operations/releases-and-drift | 64943 | 29519 | 3003 | 4352 | 9433 | 15734 | 0 | 0 |
| /docs/operations/safeguards-and-recovery | 61865 | 27734 | 2706 | 3505 | 9218 | 15011 | 0 | 0 |
| /docs/operations/troubleshooting | 62620 | 26996 | 2458 | 3555 | 8989 | 14452 | 0 | 0 |
| /docs/resources | 53994 | 21719 | 1278 | 2070 | 6970 | 12679 | 0 | 0 |
| /docs/resources/changelog | 56479 | 24421 | 2326 | 2996 | 7306 | 14119 | 0 | 0 |
| /docs/resources/revisions | 56765 | 23633 | 1852 | 2868 | 7189 | 13576 | 0 | 0 |
| /docs/security | 62763 | 28243 | 2578 | 4350 | 8694 | 15199 | 0 | 0 |
| /docs/security/authentication-and-identities | 65562 | 30734 | 3405 | 5211 | 9012 | 16511 | 0 | 415 |
| /docs/security/errors-and-operational-limits | 64537 | 29296 | 3036 | 4579 | 8854 | 15863 | 0 | 0 |
| /docs/security/privacy-and-data-lifecycle | 64308 | 29944 | 3431 | 4902 | 8867 | 16175 | 0 | 0 |
| /docs/security/redis-and-concurrency | 67456 | 31339 | 3504 | 5791 | 8688 | 16860 | 913 | 382 |
| /docs/security/resource-protection | 65662 | 29795 | 3574 | 5383 | 8461 | 15951 | 0 | 0 |
| /docs/security/validation-and-origins | 63580 | 29216 | 3520 | 4794 | 8622 | 15800 | 0 | 0 |
| /docs/testing | 65880 | 28669 | 3083 | 5014 | 8459 | 15196 | 0 | 0 |
| /docs/testing/browser-and-manual | 61011 | 27945 | 2976 | 3818 | 8806 | 15321 | 0 | 0 |
| /docs/testing/ci-and-acceptance | 61952 | 27662 | 2712 | 3867 | 8733 | 15062 | 0 | 0 |
| /docs/testing/evidence-and-gaps | 65033 | 29892 | 3782 | 5082 | 8690 | 16120 | 0 | 0 |
| /docs/testing/integration-and-contracts | 62826 | 28222 | 2722 | 4092 | 8841 | 15289 | 0 | 0 |
| /docs/testing/unit-and-regression | 66604 | 29658 | 3011 | 5268 | 8776 | 15614 | 856 | 0 |

## Interpretation and projected growth

All 65 articles retain identical 308,692 markup bytes and 178,302 extracted text
bytes. Identified duplication on each route is the repeated sidebar/route metadata
and article Flight tree; potential optimisation was shared metadata, one mounted
nav and tag interning, now implemented. Per-route contribution columns retain
actual technical code/diagram sizes, including zero on routes without examples.
`baseline-analysis-corrected.json` fixes Windows separators only in the derived
content lookup; the original snapshot and aggregate measured HTML are preserved.

141,305 HTML bytes remain (7.07%); this is below the preferred 15–20% target.
Using current aggregate mean, ten similar pages project 285,953 additional bytes:
75-page total about 2,144,648, exceeding the limit by 144,648. This is a linear
estimate, not measured future content or an approved capacity claim. Additional
sharing may alter marginal cost; remaining content has not been authored/published.
The current average permits about four further average-sized pages under the cap.
Per-route HTML minimum/median/maximum: 21,719 /28,222 /39,338 bytes.
Representative technical pages: question API 39,338, context API 39,091,
grounding/confidence 38,623 and evaluation/scoring 35,823 bytes.
Ten pages in that technical range add about 358,230–393,380 bytes; capacity is
three such pages, or about five median pages, rather than ten. Exact route
measurements are in `final-analysis.json`; short hubs are not technical-page proxies.
Further reduction to 1.6–1.7MB was not pursued through content or safeguard removal.

Raw evidence: `.verification-local/docs-performance/` (ignored, local only). Historical `.verification-local/docs-advanced/` evidence is preserved.
