---
name: masis-refine
description: Technical refinement of a MASIS Jira issue. Use when asked to refine, discover, investigate, estimate or prepare a MASIS story for Ready. Read-only for code.
---

# Refine a MASIS issue

Apply "MASIS delivery rules" from `AGENTS.md`. If they are not in your context, read them first. Do not edit code, configuration or active policies.

## 1. Check you may start

1. Read the issue, its comments, latest Session Handover, Epic and links. Read the current Definition of Ready.
2. Confirm the issue is in Refinement and in an active sprint, and that a Story has an Epic.
3. For a Story, find the comment recording Ryan's product confirmation. If there is none, stop and ask for it.

General code reading that is not refinement of a particular issue does not need these checks.

## 2. Investigate

1. Inspect the latest delivery branch of each repository in the shared rules. Record each as affected, unaffected with a reason, or not checked.
2. Find the current behaviour, contracts, tests, risks, migrations, settings, feature flags and device needs.
3. Test claims against code and running tools where that is safe. Say what you did not check.
4. Look for approved, compatible work that could share a PR. Record candidates and your recommendation.
5. Name the requirements in the [NFR baseline](https://masis-app.atlassian.net/wiki/spaces/MASIS/pages/2064385) that apply, by ID.

Challenge the approach when a simpler one meets the outcome. Do not change agreed scope or acceptance criteria. Ask Ryan.

## 3. Compare the design with the standards

Read `docs/architecture-standards.md` on `lifepilot` `main`, and "Architecture review" in the Definition of Ready. Check every trigger there, then record one result. If more than one applies, use the strictest. If you are unsure, choose the stricter result.

- **Follows the standards:** write one line in the Readiness Assessment: the result, and why the nearest trigger does not apply. Start no reviewer and ask for no extra approval.
- **Needs review:** post the design on the issue, then start a design review as `masis-review` describes. Ask Ryan to decide only if the design breaks or changes a rule.
- **Sensitive:** do the same, then ask Ryan to decide. Show Ryan the reviewer's verdict first. Record who decided, what they reviewed, and their exact words. If the decision is vague, ask them to confirm it.

The posted design says what changes, which triggers apply, which rules it follows or breaks, the alternatives considered, and how it is released and undone. Keep it short.

If the reviewer asks for changes, fix the design and get a new review. If you disagree with a finding, record your evidence and ask Ryan. Do not ask for Ready with a blocking finding open.

## 4. Record

If you were asked only for discovery, report the findings and stop here, apart from the handover.

If Ryan asked you to complete refinement, post a Readiness Assessment using the Definition of Ready template. Include:

- the repository table
- approach, risks and verification plan
- release impact: settings, flags, migrations, Hermes changes, and checks after deployment
- Story Points and confidence. Prefer 1 to 3, consider splitting at 5, and split or investigate at 8 or more.
- the architecture result, with links to the design, verdict and decision where there are any
- the NFRs that apply
- each readiness criterion as Verified, Not applicable with a reason, or Outstanding
- the decisions Ryan needs to make

Set the Story Points field. A recommendation is not approval.

## 5. Finish

Ask Ryan for the Ready decision. Move the issue to Ready only after Ryan approves that move, the approval is recorded and you have read it back. Then stop. Implementation needs its own approval.

Post a Session Handover.
