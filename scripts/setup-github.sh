#!/usr/bin/env bash
# Creates the RideEasy labels and sprint milestones in a GitHub repository.
# Requires the GitHub CLI (https://cli.github.com) and `gh auth login`.
#
# Usage: ./scripts/setup-github.sh OWNER/rideeasy-bike-rental
#
# Safe to re-run: labels are updated with --force; existing milestones are skipped.
# It does NOT create issues, discussions or the project board; see docs/publishing-checklist.md.
set -euo pipefail

REPO="${1:?Usage: $0 OWNER/REPO}"

label() { gh label create "$1" --color "$2" --description "$3" --repo "$REPO" --force; }

echo "Creating labels in $REPO ..."
label "type:epic"           3E1F8A "Large capability grouping several user stories"
label "type:feature"        1D76DB "User story or new behaviour"
label "type:task"           0E8A16 "Technical step of a user story"
label "type:bug"            D73A4A "Something does not work as specified"
label "type:documentation"  0075CA "Documentation-only work"
label "type:testing"        FBCA04 "Test-only work"
label "priority:critical"   B60205 "Must have / severe bug: drop other work"
label "priority:high"       D93F0B "Important for the sprint goal"
label "priority:medium"     FBCA04 "Should be done this release"
label "priority:low"        C2E0C6 "Nice to have / cosmetic"
label "area:frontend"       BFD4F2 "frontend/ (React)"
label "area:backend"        5319E7 "backend/ (Express API)"
label "area:database"       006B75 "database/ and SQL"
label "area:devops"         000000 "CI, Docker, scripts, repository settings"
label "area:documentation"  0075CA "docs/, project-management/, README"
label "status:blocked"      000000 "Cannot progress: see comment for blocker"
label "status:needs-review" FBCA04 "Waiting for a reviewer or decision"
label "status:ready"        0E8A16 "Refined and estimated, ready for a sprint"

echo "Creating milestones in $REPO (sample dates) ..."
existing=$(gh api "repos/$REPO/milestones?state=all&per_page=100" --jq '.[].title')
milestone() {
  if grep -qxF "$1" <<<"$existing"; then echo "  exists: $1"; return; fi
  gh api "repos/$REPO/milestones" -f title="$1" -f due_on="$2T23:59:59Z" -f description="$3" --silent
  echo "  created: $1"
}
milestone "Sprint 0 – Kickoff & Planning"                    2027-01-08 "Requirements, user stories, architecture, GitHub setup."
milestone "Sprint 1 – Authentication & Bike Management"      2027-01-22 "EPIC-01, EPIC-02, EPIC-03: CI, schema, register/login, roles, admin bike management."
milestone "Sprint 2 – Search, Availability & Reservations"   2027-02-05 "EPIC-04, EPIC-05: browse, availability search, reserve, cancel, no double booking."
milestone "Sprint 3 – Rentals, Payments & Admin"             2027-02-19 "EPIC-06 to EPIC-09: rental lifecycle, simulated payments, dashboards, reports."
milestone "Sprint 4 – Testing & v1.0 Release"                2027-02-26 "EPIC-10: end-to-end tests, documentation, v1.0.0 release."

echo "Done. Next: create the GitHub Project and issues (docs/publishing-checklist.md)."
