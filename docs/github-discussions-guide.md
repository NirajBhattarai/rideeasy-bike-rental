# GitHub Discussions Guide

**Discussions** are a forum inside the repository for conversations that are not (yet) work items: questions, ideas, design debates, announcements, retrospectives. They are **off by default** and must be enabled.

> The ten sample discussions in [`project-discussions.md`](project-discussions.md) **are not on GitHub** until you publish them. Follow section 3 below.

## 1. Enable Discussions

1. Repository → **Settings** → **General** → scroll to **Features**.
2. Tick **Discussions** → **Set up discussions**.
3. GitHub creates default categories (Announcements, General, Ideas, Polls, Q&A, Show and tell) and a welcome post. Edit or delete the welcome post.

## 2. Create the categories

Go to the **Discussions** tab → ✏️ (pencil next to *Categories*) → **New category**.

| Category | Format | Purpose | Who posts |
|----------|--------|---------|-----------|
| 📣 **Announcements** | Announcement (only maintainers can start) | Sprint start/end, release, deadlines | Instructor, Scrum master |
| 💬 **General** | Open-ended discussion | Anything that doesn't fit elsewhere | Everyone |
| 🙏 **Q&A** | Question / Answer (an answer can be marked ✅) | "How do I run the tests on Windows?" | Everyone |
| 💡 **Ideas** | Open-ended discussion | Feature ideas before they become issues | Everyone |
| 📋 **Requirements Discussion** | Open-ended discussion | Agreeing *what* the system should do (D-01, D-03, D-05, D-06, D-08) | Product owner, team |
| 🏗️ **Technical Design** | Open-ended discussion | Agreeing *how* to build it (D-02, D-04, D-07, D-10) | Tech lead, team |
| 🔁 **Sprint Retrospective** | Open-ended discussion | Async retro input before the meeting | Team |

**Category forms.** This repository includes forms in `.github/DISCUSSION_TEMPLATE/`: `requirements-discussion.yml`, `technical-design.yml`, `sprint-retrospective.yml`, `ideas.yml`. GitHub matches a form to a category by the category's **slug** (the name in lower case with dashes). The forms only appear **after** you create categories with exactly these names: *Requirements Discussion*, *Technical Design*, *Sprint Retrospective*, *Ideas*. (GitHub does not use a `config.yml` for discussion templates, so there isn't one.)

## 3. Publish the sample discussions

For each of D-01 … D-10 in [`project-discussions.md`](project-discussions.md):

1. **Discussions → New discussion** → choose the category listed for it.
2. **Title:** the question, e.g. `Should rental pricing be hourly or daily?`
3. **Body:** copy the *Context*, *Problem* and *Options considered* sections, and add at the top:
   > *Teaching example from `docs/project-discussions.md` (D-05). Re-created to demonstrate the decision process.*
4. Post it. Then add **comments** in the voice of different roles (e.g. product owner prefers option C, tech lead argues for D) to show the debate.
5. Post the **final decision** as a comment. In Q&A categories mark it as the answer; otherwise edit the original post to add a "✅ Decision" section at the top.
6. Create or link the **follow-up issue** (e.g. "Implements decision in #<discussion number>") and mention it in the discussion.
7. **Lock** the discussion (⋯ → *Lock conversation*) or **close** it as resolved once decided, so the record isn't changed accidentally.

Tip: discussions also get numbers from the **same sequence as issues and PRs**, so D-05 might become `#42`.

## 4. Discussions vs. Issues

| Use a **Discussion** when… | Use an **Issue** when… |
|---|---|
| You're asking a question | You know what needs to be done |
| Several options exist and the team must choose | There are acceptance criteria |
| You want broad input (e.g. retro ideas) | Someone will be assigned and it'll be closed by a PR |
| The outcome might be "we won't do anything" | It belongs on the sprint board |

They connect: a discussion ends in a decision → the decision creates/updates issues. On GitHub you can also **convert an issue into a discussion** (issue sidebar → *Convert to discussion*) when an "issue" turns out to be a debate, and **create an issue from a discussion** comment (⋯ → *Create issue from comment*).

## 5. Good discussion habits

- One question per discussion; a clear title ending in "?".
- Present options **with** pros and cons; don't argue for one before listing alternatives.
- Set a decision deadline ("we decide at Thursday's stand-up").
- Summarise the decision at the top when done. Nobody reads 40 comments.
- Link every decision from the relevant user story and, for technical ones, from an ADR in [`technical-decisions.md`](technical-decisions.md).
