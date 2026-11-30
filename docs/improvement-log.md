# Improvement record — 2026-11-30 IST

## December 1 follow-up: restore the existing preview

Repository: neo-fi-assignment. Problem: the November 30 Netlify initialization log confirms Node 16.20.2 rejects @playwright/test 1.56.1 (requires >=18). Proposed improvement: repository-owned Netlify configuration selecting Node 22 and Yarn 1.22.22, with explicit build command and dist output. Reason: align hosting with the already validated CI runtime. Expected impact: unblock the existing free deploy preview. Complexity: small. Risk: low; no application or infrastructure architecture change. Recommendation: implement and verify the served preview. Deployment requirement: existing Netlify integration only. Project #24 tracks the fix separately from the remaining toolchain migration. No approval request, deadline, or auto-approval. Deployment outcome is recorded in the PR and Project after the push; configuration alone is not proof of publication.

Repository: `atishayjain005/neo-fi-assignment`, inactive since May 2023. Reviewed recent commits, source, README, dependency lock, existing hosting URL, and empty issue/PR history. Motif-Frontend-Assignment was also inspected but contains only a README. Original design and fixed prices retained.

Dedicated project: https://github.com/users/atishayjain005/projects/24
States: Backlog, Ready, In Progress, Review / Testing, Done.

All following implementation ideas are recommended, implemented on `codex/daily-converter-reliability`, and moving to Review / Testing. Each needs the existing Netlify static deployment to reach users; no new infrastructure is required.

| Problem | Proposed improvement | Reason / expected impact | Complexity | Risk |
| --- | --- | --- | --- | --- |
| Five token formulas multiply prices; selection uses stale output | Derive every estimate from entered INR and selected unit rate | Correct the central demo flow and preserve input | Small | Low; regression tests for all six currencies |
| Negative/unbounded inputs and misleading current-price/purchase UI | Reject invalid amounts and disclose fixed demo rates/unavailable purchases | Prevent invalid estimates and false product expectations | Small | Low; no live trading integration |
| Mobile menu uses clickable images/divs; resize listener leaks | Semantic keyboard controls, Escape/focus behavior, listener cleanup | Make navigation usable by keyboard and avoid leaked listeners | Small | Low; preserve original menu labels |
| Narrow prices and controls clip; focus is hidden | Wrap unit price, bound widths, label fields, expose focus styles | Usable layout at 320/768/1280px | Small | Low; visual review required |
| Lockfile retains vulnerable dependencies and implicit imports | Refresh within existing semver ranges and declare required peers | Remove critical findings while retaining framework majors | Medium | Moderate; full regression suite/build required |
| No regression gate; duplicate runtime CDN scripts and starter metadata | CI on production build, remove redundant scripts, meaningful metadata and setup docs | Repeatable validation and self-contained runtime | Small | Low; check browser runtime exceptions |

## Backlog idea

Problem: 13 legacy Vite/esbuild audit findings remain, including two high. Proposal: scope migration to a maintained toolchain and verify the existing free Netlify production release. Reason/impact: improve maintainability and release confidence. Complexity: medium. Risk: plugin/build compatibility. Recommendation: backlog until separately scoped and tested. Deployment: existing Netlify; no paid services. Current PR is a demo reliability improvement, not a claim of production readiness.

## Decisions and verification

No major redesign, new API, wallet integration, feature removal, architecture change, or paid provisioning proposed. No approval requests, deadlines, rejections, or auto-approvals this run.

Before each commit: relevant unit/browser tests, lint, production build, and diff checks. Final coverage includes eight unit cases and seven browser cases, token switching, invalid input recovery, keyboard menu/focus, responsive sizes, and runtime exceptions. Screenshot review found and corrected the 320px price/icon overlap. No live quote or trading claims are made.

Production merge/deployment is separate from branch push, PR, CI, or preview. Final remote verification is recorded in the PR and project. Release follow-up remains Backlog.
