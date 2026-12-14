<!--
PR title must follow Conventional Commits, e.g. "feat(bikes): implement available bikes API".
We squash-merge, so the PR title becomes the commit message on main.
-->

## Summary

<!-- One or two sentences: what does this PR do? -->

## Related issue

Closes #<!-- issue number -->
<!-- "Closes #N" closes the issue automatically when this PR is merged into main. Use "Refs #N" if the issue should stay open. -->

## What changed?

<!-- Bullet list of the changes. -->
-

## Why was it changed?

<!-- The problem or user story this solves. Link the acceptance criteria. -->

## Implementation details

<!-- Design choices a reviewer should know about: queries, edge cases, trade-offs, anything you were unsure about. -->

## Screenshots

<!-- For UI changes: before / after. Delete this section for backend-only changes. -->

## Testing performed

<!-- Paste the commands you ran and the result, plus any manual checks (curl, browser). -->
```text
cd backend && npm test
```

## Checklist

- [ ] Issue linked above (`Closes #N`)
- [ ] Branch name follows `type/<issue-number>-short-description`
- [ ] Code follows project conventions (`npm run lint` passes)
- [ ] Tests added or updated for the change
- [ ] All tests pass locally (`npm test`)
- [ ] Documentation updated (README, Swagger `openapi.json`, docs/) if behaviour changed
- [ ] No unrelated changes (formatting, other features, debug code)
- [ ] No secrets, `.env` files or credentials committed
