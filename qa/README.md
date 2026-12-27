# ELLIS QA portfolio reports

Open index.html through the portfolio's static server. Each report is a static
entry point with shared report.js, data.js and report.css. The TypeScript
declarations document the report schema. Evidence is redacted and is for
interface inspection; historical visual regression has not been established.

## Read-only Playwright suite

From this directory install dependencies with npm install, then run
`npx playwright install chromium firefox webkit` and `npm test`.
The explicit targets.json allowlist contains product URLs only. Requests that
mutate state, media, WebSockets and external resources are blocked. Browser
versions and network restrictions can affect results. The source mirrors the
interaction assertions used in the audit; this portable runner uses a stricter
network policy than the ELLIS audit and can produce different outcomes.
Test outputs may contain sensitive information. Keep test-results outside
version control and review evidence before sharing.

For the local concept builds, run
`node tools/local-concept-audit.mjs` from the qa directory after installing
dependencies. The runner serves only the listed project directories and
blocks external requests. Pass project IDs to run a subset.

Report data originates from ELLIS QA 2.0 runs and separate Playwright and
Lighthouse executions. Accessibility findings are automated observations pending
manual review. Form submissions, authentication, payments and live data changes
are excluded. See each report for measured coverage and limitations.

## Interpreting the results

The ELLIS run status is an aggregate of automated checks. Coverage counts every
individual ELLIS check, including skipped checks and accessibility rules.
Interaction scenarios, distinct accessibility rules, affected elements and
reviewed defects are separate units. Repeated axe detection alone does not
establish a confirmed defect.

The ON/OFF report includes ONOFF-RESP-001, reproduced in three Chromium runs at
360 × 800 with a 374 px document width. The linked responsive test is marked
as an expected failure until the issue is fixed. An unexpected pass signals
that the expectation should be reviewed. The colour interaction source is in
tests/portfolio.spec.cjs. Network observations are limited by the read-only
audit policy, which blocked a Cloudflare challenge XHR during the retest.

Portfolio cards show when the case file or case identifier first entered the
portfolio repository, based on the Git commit date. Each report links to that
commit. QA run dates remain the recorded execution dates in the report summary.
