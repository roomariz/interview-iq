export const assets = [
  {
    "url": "/docs-assets/request-boundaries.svg",
    "hash": "e00eba4de24da0aaef983e3b630aa14d99d332407364a19144c79a45663c44d9",
    "alt": "Browser to Next.js proxy to FastAPI to provider, with Redis resource controls below FastAPI.",
    "width": 760,
    "height": 220
  },
  {
    "url": "/docs-assets/session-lifecycle.svg",
    "hash": "52443f76e91c56aac1aa3a2772abbdb816c9f1106b4884191b4dd277f59ad960",
    "alt": "Session lifecycle: Start prepares context; submit evaluates the question; next generates another question; end opens the summary. Refresh and reset clear tab state.",
    "width": 760,
    "height": 220
  },
  {
    "url": "/docs-assets/question-workflow.svg",
    "hash": "0d2825823a688404493f53ec0585a3f08ecdc649dc14241fe9214e7cb7ee5ee0",
    "alt": "Question workflow: Role, CV/JD and recent-question hints form prompt context; an existing provider returns output; schema, count and quality controls precede the response.",
    "width": 760,
    "height": 220
  },
  {
    "url": "/docs-assets/evaluation-workflow.svg",
    "hash": "d5df55bcc0848743625b024adbab0a092b99aba02ce1f88cf4565f6d8f39e989",
    "alt": "Evaluation workflow: Question and answer enter relevance assessment. Off-topic responses exit early; otherwise evaluation and grounding produce scores and separate uncertainty information.",
    "width": 760,
    "height": 220
  },
  {
    "url": "/docs-assets/component-ownership.svg",
    "hash": "97ec277580e58d72bbf470c915712d088b2d50f69010a114969e2e7b9b0c5273",
    "alt": "Component ownership: InterviewApp delegates transitions and requests to useInterview; session helpers derive state and payloads; the server proxy owns protected FastAPI forwarding.",
    "width": 760,
    "height": 220
  },
  {
    "url": "/docs-assets/deployment-topology.svg",
    "hash": "363a9dc4f6ff72745d11710fc4a317a8e5c4fef097050eeca43be36c572e23a6",
    "alt": "Deployment topology: Source-configured topology: independently deployable frontend and backend projects with external Redis controls and provider integration. This is not a claim about a newly deployed release.",
    "width": 760,
    "height": 220
  },
  {
    "url": "/docs-assets/practice-setup.png",
    "hash": "ff2a56fbe68225256d0d4c610f738572caf80a9670a684188945881fdb1041ef",
    "alt": "Actual local setup with synthetic CV and job description; configured mocked service and demonstration disclosure.",
    "width": 1440,
    "height": 1251
  },
  {
    "url": "/docs-assets/practice-question.png",
    "hash": "d90a8c1505bc9ba4c4ba9790f1b86aa5bfb09faa9cb82eb9fc3fd43204d419f5",
    "alt": "Actual local question screen with a synthetic answer; mocked scenario one, not a live generated question.",
    "width": 1440,
    "height": 1129
  },
  {
    "url": "/docs-assets/practice-feedback.png",
    "hash": "c456a599e1c294c4f06dca06eb20a09b53bfc61850fe4bb23c8a85805fb4659f",
    "alt": "Actual local feedback with five synthetic scores and separate reliability information; mocked assessment.",
    "width": 1440,
    "height": 1744
  },
  {
    "url": "/docs-assets/practice-summary.png",
    "hash": "40c912ddd34e4de0391c1133fb569ad3451f3c7cce2d3873d48c82dd71fed2b9",
    "alt": "Actual local summary for one synthetic evaluated answer, with JSON download and browser Print / Save as PDF actions.",
    "width": 1440,
    "height": 1685
  },
  {
    "url": "/docs-assets/provider-adapters.svg",
    "hash": "2de4b55ec9fe81c8771a33f49c2df132bce6e610316258d36daca833a96ad13c",
    "alt": "Provider flow: Request-local selection or service configuration chooses an existing adapter; task-labelled calls return text to local parsers and validators.",
    "width": 760,
    "height": 280
  },
  {
    "url": "/docs-assets/generation-branches.svg",
    "hash": "cad842be3372c49cebfc6d1b348ad8b6f840002400e1b0befefadf58e16e2836",
    "alt": "Generation branches: Validated setup and recent history build a plan; a client invokes generation and validates the bundle, while unavailable clients use validated templates; failure returns an error.",
    "width": 760,
    "height": 280
  },
  {
    "url": "/docs-assets/evaluation-branches.svg",
    "hash": "5d84474b3a10180e8fdf91b0c4c29c03778d5f3c1eefc0b7a292b213ce9f27fd",
    "alt": "Evaluation branches: Semantic relevance can exit as off-topic; otherwise free mode skips reference and similarity, evidence and scoring are validated, feedback may be repaired, and grounding and finalisation construct the result.",
    "width": 760,
    "height": 280
  },
  {
    "url": "/docs-assets/trust-boundaries.svg",
    "hash": "6bff50a29b70513e094c85f4cc73fed3164d726fa133a137ed887efdd8851cb9",
    "alt": "Trust boundaries: Untrusted browser reaches the same-origin proxy; server credentials and signed visitor identity cross to protected FastAPI, which coordinates Redis admission and external provider calls.",
    "width": 760,
    "height": 280
  },
  {
    "url": "/docs-assets/lease-lifecycle.svg",
    "hash": "d0ae67801a29fe7b4fe026c2aca0bf3034000edf91d801cea7b79f2f96032c34",
    "alt": "Lease lifecycle: Atomic admission acquires an owned lease, periodic renewal retains it, completion waits for tracked transports before release, and abandoned leases expire.",
    "width": 760,
    "height": 280
  }
];
