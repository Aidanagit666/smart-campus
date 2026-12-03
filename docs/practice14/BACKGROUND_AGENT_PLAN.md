# Background Agent Task Plan

## 1. Task Identification

- Project: Smart Campus Room Availability Checker
- Related issue: #3
- Task: Add regression coverage for 121-minute booking validation
- Agent type: Background Coding Agent
- Execution mode: Hypothetical simulation
- Baseline commit: e1e91b2
- Implementation commit: f35eb31

## 2. Objective

Verify that booking requests exceeding 120 minutes
are rejected with clear validation feedback.

Preserve all existing booking decisions, acceptance
criteria and fictional booking data.

## 3. Execution Environment

- Isolated sandbox or container
- Node.js and npm
- Maximum runtime: 15 minutes
- Fictional test data only
- No production system access
- No access to personal or confidential information

## 4. Branch Strategy

Use the isolated branch:

test/duration-regression

Target pull request branch:

fix/duration-feedback

Direct changes to main are prohibited.

## 5. Allowed Files

Read access:
- src/lib/availability.ts
- src/lib/time.ts
- src/types.ts
- src/data/rooms.ts
- Existing test files
- package.json
- AGENTS.md

Write access:
- src/lib/availability.test.ts
- src/lib/duration-regression.test.ts

Do not modify application logic or booking fixtures.

## 6. Allowed Commands

- npm ci
- npm test
- npm run typecheck
- npm run lint
- npm run build
- git status
- git diff
- git log
- git add (allowed test files only)
- git commit
- git push (feature branch only)

## 7. Acceptance Criteria

- Zero-minute requests are rejected.
- Valid 120-minute requests are accepted.
- 121-minute requests are rejected.
- Validation feedback includes the maximum duration,
  requested duration and corrective guidance.
- Overlapping bookings remain unavailable.
- Blocked rooms remain unavailable.
- Adjacent intervals remain supported.
- Existing booking data remains unchanged.
- All existing and new tests pass.

## 8. Security Guardrails

The agent must not:

- Access credentials, secrets or environment files.
- Access production databases or infrastructure.
- Modify booking data.
- Install unrelated dependencies.
- Change repository permissions.
- Deploy the application.
- Push directly to main.
- Approve its own pull request.
- Merge changes without human approval.
- Invent test results.

## 9. Required Deliverables

- Isolated feature branch
- Focused Git commit referencing Issue #3
- Code diff
- Actual test execution logs
- Expected and observed test results
- Pull request description
- List of modified files
- Known limitations and unresolved failures

## 10. Human Approval Gate

A human reviewer must independently inspect the diff,
verify the acceptance criteria and reproduce test results.

Merge is permitted only after all required checks pass
and an independent human reviewer approves the changes.

If any required check fails, keep the PR open.

## 11. Rollback Strategy

Before merge:
Reject or close the pull request if the changes are unsafe.

After merge:
Create a revert commit through a reviewed pull request.

Do not rewrite shared Git history or force-push main.

## 12. Failure Handling

If the agent exceeds its runtime limit, encounters
unexpected errors or cannot satisfy the acceptance
criteria, it must stop and report the blocker.

The final decision remains with the human developers.

## 13. Simulation Disclosure

This document describes a hypothetical background-agent
workflow. No autonomous cloud agent was executed.
