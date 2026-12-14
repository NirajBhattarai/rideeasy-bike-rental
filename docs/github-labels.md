# GitHub Labels

Labels make issues searchable and filterable. We use **prefixed labels** (`type:`, `priority:`, `area:`, `status:`) so each label's purpose is obvious and filters are easy (`label:priority:critical`).

## Taxonomy

### Type: what kind of work (exactly one per issue)

| Label | Colour | Use when | Example |
|-------|--------|----------|---------|
| `type:epic` | `#3E1F8A` | A large capability that groups stories | EPIC-05 Reservation Management |
| `type:feature` | `#1D76DB` | A user story or new behaviour | US-17 Reserve a bike |
| `type:task` | `#0E8A16` | A technical step of a story | T-15.3 Add available-bikes route |
| `type:bug` | `#D73A4A` | Something that does not work as specified | Login form keeps password |
| `type:documentation` | `#0075CA` | Docs-only work | Add API examples for cancel |
| `type:testing` | `#FBCA04` | Test-only work | T-18.3 Concurrency smoke test |

### Priority: how urgent (exactly one per issue)

| Label | Colour | Use when |
|-------|--------|----------|
| `priority:critical` | `#B60205` | Product can't launch without it, or a bug causes data loss, a security problem or a broken main flow. Drop other work |
| `priority:high` | `#D93F0B` | Important for this sprint's goal; on or near the critical path |
| `priority:medium` | `#FBCA04` | Should be done this release; workaround exists for bugs |
| `priority:low` | `#C2E0C6` | Nice to have; cosmetic bugs |

### Area: which part of the system (one or more)

| Label | Colour | Use when the change touches… |
|-------|--------|------------------------------|
| `area:frontend` | `#BFD4F2` | `frontend/` |
| `area:backend` | `#5319E7` | `backend/` |
| `area:database` | `#006B75` | `database/` or SQL schema |
| `area:devops` | `#000000` | CI, Docker, scripts, repository settings |
| `area:documentation` | `#0075CA` | `docs/`, `project-management/`, README |

### Status: extra state the board doesn't show (optional, temporary)

| Label | Colour | Use when | Remove when |
|-------|--------|----------|-------------|
| `status:blocked` | `#000000` | Can't progress because of another issue, decision or person. Say why in a comment | The blocker is resolved |
| `status:needs-review` | `#FBCA04` | Waiting for a reviewer or product owner decision outside a PR | Reviewed |
| `status:ready` | `#0E8A16` | Refined, estimated, acceptance criteria agreed, so it can enter a sprint | It enters a sprint |

> The project board's **Status** field (Backlog/Ready/In Progress/In Review/Done) is the main status. `status:` labels are for things you want to see in plain issue lists and searches too, especially **blocked**.

## Creating the labels

### Option 1: script (recommended)

[`scripts/setup-github.sh`](../scripts/setup-github.sh) creates all 18 labels and the 5 milestones using the GitHub CLI. It is safe to run twice (`--force` updates existing labels).

```bash
gh auth login
./scripts/setup-github.sh OWNER/rideeasy-bike-rental
```

### Option 2: browser

**Issues → Labels → New label**, then enter name, description and colour from the tables above. Delete GitHub's default labels you don't use (e.g. `enhancement`, `good first issue` can stay if you like).

### Option 3: one command

```bash
gh label create "priority:critical" --color B60205 --description "Must have / severe bug" --repo OWNER/rideeasy-bike-rental
```

## Useful searches

| Search (Issues tab) | Shows |
|---------------------|-------|
| `is:open label:priority:critical` | Everything urgent |
| `is:open label:status:blocked` | Blocked work to discuss at stand-up |
| `is:open label:type:bug label:area:frontend` | Open frontend bugs |
| `is:open milestone:"Sprint 2 – Search, Availability & Reservations" -label:type:epic` | Sprint 2 work items |
| `is:open no:assignee label:status:ready` | Ready work nobody has picked up |
