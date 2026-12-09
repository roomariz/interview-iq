# Documentation UI wireframes

Proposal: 4 December 2026. Text wireframes describe original InterviewIQ composition.
Dimensions are CSS pixels; visual/accessibility testing remains future work.

## Desktop article, 1440 × 900

```text
┌─────────────────────────────────────────────────────────────────────────────┐
│ Skip to content (on focus)    Skip to navigation (on focus)                 │
│ [IQ] InterviewIQ   Documentation  Open application ↗   Search ⌘K  Theme ▾   │ 64
├───────────────────┬─────────────────────────────────────┬───────────────────┤
│ DOCUMENTATION     │ Docs / Security / Redis & concurrency│ ON THIS PAGE      │
│ ▾ Introduction    │                                     │ Overview          │
│   Overview        │ Redis and concurrency               │ Quota admission   │
│   Quickstart      │ Atomic quotas and owned leases      │ ● Lease lifecycle │
│ ▸ User guides     │ Reviewed: date · Source revision    │ Failure handling  │
│ ▸ Architecture    │ Status: implemented; mocked evidence│ Limitations       │
│ ▸ AI engineering  │                                     │                   │
│ ▾ Security        │ Overview                            │ Source references │
│   Threat model    │ Short explanation of the invariant. │                   │
│   Authentication  │ [Informational callout: key terms]  │                   │
│   Redis [active]  │                                     │                   │
│ ▸ API reference   │ Lease lifecycle                     │                   │
│ ▸ Developer guides│ [Static diagram + text equivalent]  │                   │
│ ▸ Testing         │                                     │                   │
│ ▸ Operations      │ python                      [Copy]  │                   │
│ ▸ Engineering     │ ┌─────────────────────────────────┐ │                   │
│ ▸ Resources       │ │ syntax-highlighted sample      │ │                   │
│                   │ └─────────────────────────────────┘ │                   │
│                   │ [Warning: limits / residual risks] │                   │
│                   │ [← Resource protection] [Privacy →]│                   │
│                   │ Reviewed sources · revision · repo  │                   │
└───────────────────┴─────────────────────────────────────┴───────────────────┘
     256px                 flexible article ≤76ch                208px
```

Header and rails may be sticky; article uses normal document scrolling.
Rails scroll independently only when taller than the viewport and remain keyboard reachable.
Anchor scroll-margin includes the header; focus rings and headings must not be obscured.
TOC highlights the last heading crossing below the header; final section remains active at page end.
With no IntersectionObserver/JS, ordinary heading links still work.

## Documentation landing

```text
Documentation
Understand InterviewIQ, practise with it, or inspect its engineering.
[Start practising]  [Set up locally]  [Explore architecture]

Current capabilities                     Engineering paths
Pasted CV/JD · adaptive questions         Evaluation integrity
Five scoring dimensions · JSON reports   Distributed admission
Temporary session state                  Frontend contract migration
[Capability status and limitations]      [Evidence-backed case studies]

User guides     Architecture     AI engineering     API reference
Security        Development      Testing            Operations
Engineering     Resources

Revision date · source commit · historical/current evidence legend
```

Use compact linked lists and restrained bordered entry panels. No charts, vanity counters,
uptime badges, adoption metrics or decorative dashboard widgets.

## Tablet and mobile

At 900–1199px retain left rail; show a closed inline “On this page” disclosure above prose.
Below 900px remove rails from layout and expose the menu drawer and inline TOC.

```text
320–899px article                         Menu drawer
┌────────────────────────────────┐       ┌──────────────────────────────┐
│ [Menu] [IQ] InterviewIQ [Search]│       │ Documentation       [Close]  │
│ Docs       Theme: System ▾     │       │ Search documentation         │
├────────────────────────────────┤       │ ▾ Introduction               │
│ Docs / Security / Redis        │       │   Project overview           │
│ Redis and concurrency          │       │   Quickstart                 │
│ Summary and revision metadata  │       │ ▸ User guides                │
│ [On this page ▾]               │       │ ▾ Security                   │
│                                │       │   Redis [current page]       │
│ Overview                       │       │ ...                          │
│ Reflowed article text          │       │ Open application ↗           │
│ [Diagram + text equivalent]    │       │ Source repository ↗          │
│ [Code: local horizontal scroll]│       └──────────────────────────────┘
│ [Table: local horizontal scroll]│
│ [Previous page]                │
│ [Next page]                    │
└────────────────────────────────┘
```

Drawer uses modal semantics, named heading, initial focus on close/current page,
focus trap, inert background, Escape to close and focus return to Menu.
Close after route selection. Resizing to desktop removes modal/inert state and restores sensible focus.
Touch targets ≥44px. Do not rely on hover for nested navigation.

## Search overlay and states

```text
┌────────────────────────────────────────────────────┐
│ Search documentation                       [Close] │
│ [ redis lease                                  ]   │
│ 5 results · Esc closes · arrows select · Enter opens│
│ Security › Redis and concurrency                   │
│   ...owned lease renewal...                        │
│ Engineering › Distributed admission                │
│   ...bounded resource lifecycle...                 │
└────────────────────────────────────────────────────┘
```

Ctrl+K / Cmd+K opens search when focus is outside editable controls; the visible trigger always works.
Do not bind `/` globally or override normal typing. Use a labelled search input and normal result links
with an announced count. Arrow/Enter support supplements Tab; Escape closes and restores trigger focus.
On mobile modal fills available width/height with a scrollable results region.
Empty query: suggested audience starting pages. Loading: text “Loading documentation search”.
No results: show query, offer shorter terms and category links. Fetch failure: safe message, Retry,
and sidebar navigation. Render snippets as text with escaped `<mark>` ranges, never HTML from index.
No queries in URLs, analytics, local storage or server logs.

## Theme, code, diagrams and API presentation

Theme is a labelled Light / Dark / System select; System is initial default.
Use `prefers-color-scheme` CSS under `.docs-root` as a no-JS fallback. Optional storage contains only
`interviewiq-docs-theme`, never session/key/content data; denied storage falls back safely.
Do not set a root-level dark class that changes the interview UI. Initial CSS avoids a blank page;
small theme transition/flash is preferable to new unsanitised inline scripts or blanket hydration suppression.

Code block: language label, accessible Copy button, scroll region with a name when needed.
Copy exact plain code, no line numbers/prompts or invisible credential substitution.
Success is announced politely; permission failure says “Select and copy the code manually”.
Static highlighting must meet contrast in both themes; unknown languages remain escaped plain code.
Diagrams are reviewed static local assets with short alt text plus adjacent full text flow/description.
No client Mermaid execution or remote rendering. Tables use captions, scoped headers and scroll wrappers.

API article header shows method, path and boundary badge (Browser-facing or Protected backend).
Fields table: name, type, required/default, constraints and description; nested schemas expand through
native disclosures. Examples show synthetic request/response plus source revision and fixture status.
Never offer a live “Try it” button or a browser input for internal credentials.

## Empty, loading and error behaviour

Static article does not require a spinner. During route transition keep navigation and avoid layout shifts.
Unknown slug: 404 with Docs home/search links; unpublished pages are absent from navigation.
Render error: short safe message and retry, no source path/stack/request content disclosure.
Callouts have text labels and icons if helpful; colour alone never conveys warning/status.
Reduced-motion disables animated scroll/transitions; print hides controls and keeps evidence labels/URLs.
