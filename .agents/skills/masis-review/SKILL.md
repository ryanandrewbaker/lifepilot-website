---
name: masis-review
description: Independent review of a MASIS design before Ready, or of a MASIS change at an exact commit. Use when asked to review a MASIS design or PR, when refinement finds that a design needs review, or after developer verification when a MASIS issue is in Review and Test.
---

# Review MASIS work independently

Apply "MASIS delivery rules" from `AGENTS.md`. If they are not in your context, read them first.

There are two kinds of review. A **code review** checks an exact commit in Review and Test. A **design review** checks a design in Refinement, before any code is written. Work out which one you need first.

## If you wrote or helped plan the work

You cannot review it. Start a new instance instead:

- In Claude Code, use the `masis-reviewer` agent. Do not fork this conversation.
- In other tools, open a new session with no shared history.
- If the change edits these rules, the skills or the reviewer, start the review from a folder outside that branch. Otherwise the branch supplies its own reviewer.

For a code review, give it only this brief:

```
Review MASIS-<number>.
Repository and PR: <link>
Exact commit: <full SHA>
Base commit: <full SHA>
Local worktree: <path>
Evidence: <link to the Jira comment>
Follow the masis-review skill.
```

For a design review, give it only this brief:

```
Design review for MASIS-<number>.
Design: <link to the Jira comment>
Standards: docs/architecture-standards.md in lifepilot at <full SHA>
Code to compare with: <repository, full SHA and local path, for each affected repository>
Follow the masis-review skill.
```

Do not add your opinion, a summary of why the work is right, or the verdict you hope for. Use one brief for each PR. If you are not sure whether you helped with a change, treat it as your own.

If you disagree with a finding, do not argue with the reviewer or ask for a new verdict. Record your evidence on the issue and ask Ryan to decide. You may answer a reviewer's factual question with a file, command or link.

## If you are the code reviewer

1. Confirm you have not worked on the change. If you have, or the brief argues for a verdict, stop and say so.
2. Read the issue, its approved acceptance criteria and decisions, and the current Definition of Done.
3. Confirm the issue is in Review and Test and the commit is still the head of the PR. If not, stop.
4. Read the whole diff and enough surrounding code to judge it. Do not edit files, commit, push or merge.
5. Check:
   - each acceptance criterion is met, with nothing unapproved added
   - errors, edge cases, data integrity, privacy, security and separation between users
   - tests prove the behaviour, and the evidence matches this exact commit
   - effects on the other repositories
   - the build matches the agreed design, and the recorded architecture result was right
   - `docs/architecture-standards.md` is updated if the work changes a rule, a pattern or an exception
   - settings, flags, migrations, Hermes changes and rollback are complete
   - documents are accurate
6. Treat the author's evidence as claims. Run the checks that matter most yourself, where that is safe.

### Code review verdict

Post one comment on the issue:

```
## Independent review: MASIS-<number>

Reviewer: <tool and model>, new instance, did not work on this change
PR and commit: <link>, <full SHA>
Verdict: Approve / Changes needed / Blocked
Blocking findings: <file and line, problem, how it fails>
Other findings: <list, or none>
Checks I ran: <commands and results>
Not checked: <list, or none>
```

An approving verdict is not merge approval. If there are blocking findings, the delivery agent asks Ryan to approve moving the issue back to In Progress. After any new commit, a new reviewer reviews the new head.

## If you are the design reviewer

1. Confirm you did not write or help plan the design. If you did, or the brief argues for a verdict, stop and say so.
2. Read the issue, its approved acceptance criteria and decisions, the design, the standards at the commit you were given, and "Architecture review" in the current Definition of Ready.
3. Confirm the issue is in Refinement, or is In Progress with a changed design. If not, stop.
4. Check the design's claims about today's code. Do not edit files.
5. Check:
   - the architecture result is right, and no trigger was missed
   - every rule the design breaks or changes is named
   - each fact still has one source of truth, and people's data stays separate
   - failures, retries, offline use, older app versions, release order and rollback
   - whether a simpler design, or an approved pattern, would meet the same criteria
6. Judge the design, not the product decision. Report scope concerns as questions for Ryan.

### Design review verdict

Post one comment on the issue:

```
## Independent design review: MASIS-<number>

Reviewer: <tool and model>, new instance, did not work on this design
Design and standards: <link>, <full SHA>
Architecture result: Follows the standards / Needs review / Sensitive
Verdict: Approve / Changes needed / Blocked
Blocking findings: <problem, rule or trigger, how it fails>
Rules broken or changed: <rule numbers, or none>
Decision needed from Ryan: <the exact question, or none>
Other findings: <list, or none>
Not checked: <list, or none>
```

An approving verdict is not Ryan's decision, and it does not approve Ready. If the design changes materially, it needs a new review.

## If you cannot post a verdict

Return it in full, marked "not yet recorded".
