# Sensitive data removal (GitHub process)

This repo is **public** (`jeuint/ma-whats-dinner`). Do not commit passwords, API keys, street addresses, income/debt details, or other PII in tracked files.

## If something sensitive was pushed

1. **Secrets (tokens, passwords):** Revoke/rotate the credential first; then remove it from the codebase. Rotation is often enough — history rewrite is optional for revocable secrets ([GitHub docs](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)).
2. **Non-revocable personal data:** Remove it from current files, then **rewrite history** with [`git-filter-repo`](https://github.com/newren/git-filter-repo) (`--sensitive-data-removal`), verify with `git log -S "<string>"`, and **force-push** `main`.
3. **After force-push:** Old commit SHAs may still be cached on GitHub briefly. For personal data that cannot be rotated, open a [GitHub Support](https://support.github.com/) request and include:
   - Repository: `jeuint/ma-whats-dinner`
   - First changed commit(s) from `git-filter-repo` output (`NOTE: First Changed Commit(s)`)
   - Type of data (e.g. personal addresses/finance) — **do not paste the actual values** in the ticket
4. **Local clones:** After a rewrite, discard old clones or follow [git-filter-repo cleanup for colleagues](https://htmlpreview.github.io/?https://github.com/newren/git-filter-repo/blob/docs/html/git-filter-repo.html#_make_sure_other_copies_are_cleaned_up_clones_of_colleagues).
5. **GitHub still has old SHAs:** After a force-push, `api.github.com/repos/OWNER/REPO/commits/<old-sha>` may still return **200** until GitHub Support purges unreachable objects ([docs](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository#fully-removing-the-data-from-github)). Open a ticket via [GitHub Support](https://support.github.com/) with repo name, **first changed commit** from `git-filter-repo`, count of affected PRs (often 0), and data **type** only — not the secret/PII values. A ready-to-paste request (includes superseded SHAs) is kept **locally** as `github-support-sensitive-data-request.txt` (gitignored).
6. **Nuclear option (no Support wait):** Delete the GitHub repo and recreate it from the cleaned clone, then push `main` again. Requires `gh auth refresh -s delete_repo` (device login). **Do not** commit the support request file — old SHAs can still point at cached blobs.

## 2026-12-30 — PII scrub

Personal/finance notes and local username paths were removed from `DOMINIC-RULES.md` and script history via `git-filter-repo --replace-text`, then `main` was force-pushed. Ongoing preferences live only in the current `DOMINIC-RULES.md` (no PII). **Next:** GitHub server-side purge (Support ticket or delete/recreate repo) — old commit URLs may still resolve until then.