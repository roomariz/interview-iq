## Practice with a clear purpose

InterviewIQ is an applied AI interview-practice project for technical candidates, students, career changers and experienced professionals. It was developed to provide a structured space to rehearse answers and reflect on reasoning and communication. These are intended benefits, not measured learning outcomes.

Choose a role, difficulty and interviewer persona, optionally paste CV and job-description context, then work through one question at a time. Review feedback before continuing, and download a JSON recap of completed answers.

## The implemented practice loop

1. Configure a practice session and an existing provider/model selection.
2. Receive one adaptive question per request while retaining the session length.
3. Submit an answer and inspect five rubric scores, supported coaching and evaluator uncertainty.
4. Continue, end early or export the session as JSON.

> [!NOTE]
> Candidate performance and evaluator confidence are separate signals. A structured score is not a validated prediction of employment readiness.

## Engineering behind the experience

A Next.js frontend owns temporary interview state. Its same-origin server proxy validates requests before forwarding them to FastAPI. The backend applies authentication, input validation, resource admission and output validation around existing provider integrations. Redis holds expiring quota and lease records rather than recoverable interviews.

Read the [system architecture](/docs/architecture) or inspect the [API boundaries](/docs/api). Documentation reading and search do not require a provider key or an interview request.

## Know the limits

The current interface accepts pasted text, exports JSON and offers browser printing of the summary. PDF uploads, generated PDF report endpoints, cross-session history and an answerable follow-up loop remain planned. Refreshing or closing the application loses its temporary interview state. Providers process submitted text; their retention has not been audited here.

No adoption, fairness, uptime, throughput or learning-effectiveness result is claimed by this documentation foundation. Automated fixtures demonstrate specific software behaviours with synthetic data.

## Find your starting point

Candidates can begin with [getting started](/docs/introduction) and the [practice quickstart](/docs/introduction/quickstart). Developers and reviewers can begin with the [request lifecycle](/docs/architecture/request-lifecycle). The category directory below links the reviewed documentation and engineering portfolio.
