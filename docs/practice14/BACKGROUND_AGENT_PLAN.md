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

## 14. Technical Enforcement of Security Controls

Following human and AI-assisted code review, the
following technical safeguards are proposed.

### Sandbox Isolation

- Run the agent in an isolated, non-root container.
- Mount only the required repository workspace.
- Do not mount host credentials or personal directories.
- Enforce a 15-minute execution timeout.

### File Access Controls

- Provide read-only access to application source files.
- Allow writes only to approved regression test files.
- Validate the changed-file list before accepting output.
- Reject changes outside the approved file allowlist.

### Network and Credential Controls

- Disable unrestricted outbound network access.
- Permit dependency installation only through an approved registry.
- Disable network access during test execution where possible.
- Do not expose production credentials or environment secrets.
- Use short-lived, least-privilege credentials when necessary.

### GitHub Permissions

- Protect the main branch.
- Prohibit force pushes and direct pushes to main.
- Restrict agent write access to an isolated feature branch.
- Require successful checks and independent human approval.
- Do not grant deployment or automatic merge permissions.

### Audit and Monitoring

- Record executed commands and modified files.
- Preserve actual test logs and commit references.
- Stop execution on unauthorized file access or policy violations.

### Enforcement Status

These controls describe the proposed execution
architecture. They were not deployed or tested
because this practice uses a hypothetical agent simulation.

## 15. Residual Dependency Security Risks

The AI-assisted review reported:

- Total vulnerable development-related package entries: 20
- Critical: 3
- High: 2
- Moderate: 13
- Low: 2
- Production dependency audit: 0 reported vulnerabilities

These results require a separate dependency remediation task.

Forced dependency upgrades are outside the current
feature scope. Development and CI risks must be reviewed
and explicitly accepted before the final merge.

