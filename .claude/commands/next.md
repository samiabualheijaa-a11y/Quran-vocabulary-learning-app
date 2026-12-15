---
description: Run the agent loop (plan → build → review + check → approve → commit) on the next task, or on the task id given.
argument-hint: "[task-id] [--until <task-id>]"
---
Run the CLAUDE.md §11 agent loop for: $ARGUMENTS (empty = "pick next").

1. Call the `planner` agent with the task id (or "pick next"). If `Status: BLOCKED`, stop and show Sami the questions.
2. Call `coder` to build the plan.
3. Call `reviewer` and `checker` in parallel.
4. If either fails: call `coder` with the findings, then repeat step 3. Max 3 rounds; after that set `Status: NEEDS SAMI` and stop.
5. Call `approver`.
   - `APPROVED`: commit (message `<task-id>: <title>`, with the session's attribution lines) and push to the working branch.
   - `REJECTED`: back to step 2 with its findings (counts toward the 3 rounds).
   - `NEEDS SAMI`: commit the work file, push, stop and tell Sami exactly what to do.
6. If `--until` was given and not yet reached, go back to step 1 with "pick next".
7. Report to Sami: the 3-line summary per task (produced / open questions / next task).
