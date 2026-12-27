# Contributing to the Student Assignment Platform

This guide covers changes to [Pushkar021/college-management](https://github.com/Pushkar021/college-management). For local setup, follow the [README](README.md#run-locally).

## Prepare a change

1. Check existing pull requests for similar work.
2. Fork the repository and create a branch from the latest `main`. Use a short name such as `docs/local-setup`.
3. Keep the change focused. Use test accounts and sample PDFs. Never commit credentials, verification codes or real student records.

## Check the affected workflow

| Area | What to check |
| --- | --- |
| Courses | Create a course as faculty and confirm a student can enroll. |
| Assignments | Publish a deadline and attachment. Confirm the student sees the correct date and can open the file. |
| Submissions | Upload a sample PDF, review it as faculty and check the status from the student account. |
| Documentation | Preview the Markdown and open any new relative links. |

For frontend changes, run `npm run lint` and `npm run build` inside `frontend/`. Record failures and any checks you could not run.

## Open a pull request

GitHub may select the upstream repository by default. To contribute to this fork, choose **Pushkar021/college-management** as the base repository and **main** as the base branch.

Explain what changed, how to reproduce the original problem and which checks passed. For visual changes, include screenshots with personal data removed. Review the diff for unrelated files before submitting.
