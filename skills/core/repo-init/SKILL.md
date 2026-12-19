---
name: repo-init
description: >-
  Initialize GitHub repositories with Dependabot, Dependabot auto-merge, branch auto-delete,
  and an OSS status report. Use when asked to configure Dependabot across all repositories,
  set up auto-merge for Dependabot pull requests, enable automatic branch deletion, audit
  open source repositories, or generate OSS_STATUS.md.
---

# Repo Init

Initialize a GitHub owner's repositories with dependency automation and repository hygiene. The defaults below match the harness workflow; confirm policy when the request spans an unfamiliar owner or leaves a decision open.

## When to Use

- Bulk onboarding or auditing every non-fork, non-archived repository under a GitHub owner.
- Setting up Dependabot, Dependabot auto-merge, or automatic branch deletion for one repository.
- Producing an `OSS_STATUS.md` report of configuration changes and pull requests to approve.
- Not for reviewing or merging existing Dependabot pull requests; use the `dependabot` skill for that.

## Procedure

### 1. Lock the policy gate

Ask the user with the question tool only for decisions the request does not settle:

- Owner or repository scope. Default to every non-fork, non-archived repository the token can access; exclude forks and archived repositories unless asked.
- Token source and secret name. Default secret name `AUTO_MERGE_TOKEN`, but get the token file path from the user. Never guess or print the token value.
- Auto-merge policy for repositories without a pull-request CI test workflow. Default: skip them and list them in the report.
- Auto-merge level and merge method. Default `target: minor` and `merge-method: merge`.
- Report path. Default `OSS_STATUS.md` in the current working directory.

**Done when:** every policy choice is recorded and no secret has been echoed.

### 2. Inventory repositories

Use the GitHub CLI and API instead of cloning every repository:

1. List repositories with `gh repo list OWNER --limit 1000 --json name,isFork,isArchived,isPrivate,defaultBranchRef`.
2. For each selected repository, fetch the recursive git tree, repository settings (`allow_auto_merge`, `delete_branch_on_merge`), secret names (`gh secret list`), and existing `.github/dependabot.yml` and `.github/workflows/*` contents.
3. Exclude ignored trees (`node_modules/`, `target/`, `vendor/`, `.venv/`, `dist/`, `build/`, `out/`, `ios/Pods/`).

**Done when:** every repository has a record of its default branch, manifests, workflows, existing Dependabot file, settings, and whether `AUTO_MERGE_TOKEN` exists.

### 3. Apply repository settings and secret

Enable both settings on every selected repository that lacks them:

```json
{
  "allow_auto_merge": true,
  "delete_branch_on_merge": true
}
```

Patch with `gh api -X PATCH /repos/OWNER/REPO --input -`. For every repository missing `AUTO_MERGE_TOKEN`, run:

```bash
gh secret set AUTO_MERGE_TOKEN --repo OWNER/REPO --body "$(cat TOKEN_FILE)"
```

If token write access is uncertain, prove it once by creating and deleting a temporary ref on one repository before the bulk run. Verify with `gh secret list` and the repository settings endpoint; never print the token.

**Done when:** settings read back as enabled and the secret is listed on every selected repository.

### 4. Generate Dependabot configuration

Detect every supported ecosystem from the repository tree, including nested directories. Create `.github/dependabot.yml` only when it does not already exist.

| Ecosystem | Manifest signal |
|---|---|
| `npm` | `package.json` |
| `bun` | `bun.lock` or `bun.lockb` |
| `cargo` | `Cargo.toml` |
| `gomod` | `go.mod` |
| `pub` | `pubspec.yaml` |
| `composer` | `composer.json` |
| `maven` | `pom.xml` |
| `gradle` | `build.gradle` or `build.gradle.kts` |
| `bundler` | `Gemfile` |
| `nuget` | `*.csproj` or `*.sln` |
| `docker` | each directory containing a `Dockerfile` |
| `pip` | `requirements.txt`, `pyproject.toml`, or `Pipfile` |
| `github-actions` | `.github/workflows/*` at `/` |

Write one update entry per ecosystem and directory:

```yaml
version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "weekly"
    labels:
      - "dependencies"
```

Skip repositories with no supported manifest or workflow and record the reason. Load the `dependabot` skill for edge-case ecosystem or monorepo syntax.

**Done when:** every eligible repository has a new configuration, or is recorded as already configured or having no supported ecosystem.

### 5. Add the auto-merge job only behind a safe PR CI gate

A safe PR CI gate is an existing workflow triggered by `pull_request` that runs test, lint, or build jobs on pull requests. Skip deploy-only, publish-only, and security-scan-only workflows.

Choose the primary pull-request test workflow, collect every required test job name, and append this job without rewriting the rest of the file:

```yaml
  automerge:
    needs:
      - test
    if: >-
      github.event_name == 'pull_request' &&
      github.event.pull_request.user.login == 'dependabot[bot]'
    runs-on: ubuntu-latest
    permissions:
      pull-requests: write
      contents: write
    steps:
      - name: Merge Dependabot pull request
        uses: fastify/github-action-merge-dependabot@v3
        with:
          github-token: ${{ secrets.AUTO_MERGE_TOKEN }}
          target: minor
          merge-method: merge
```

Replace the `needs` list with the actual test jobs from that workflow. Skip repositories that already have an `automerge` job or have no safe PR CI gate, and list skipped repositories in the report.

**Done when:** every eligible workflow contains one valid `automerge` job whose `needs` reference existing jobs, or the repository is recorded as skipped.

### 6. Deliver changes as pull requests

For each repository with changes, create a branch from the latest default branch, commit the changed files, and open a pull request. With many repositories, use the GitHub API directly: create blobs, create a tree with `base_tree`, create a commit, create the branch ref, then open the pull request.

Use branch name `chore/dependabot-automerge-setup`. Choose the title from the changes:

- Both: `chore: configure Dependabot and auto-merge`
- Dependabot only: `chore: configure Dependabot`
- Auto-merge only: `chore: add Dependabot auto-merge workflow`

Include `## Summary`, `## Changes`, `## Why`, and `## Test Plan` in the pull-request body, listing the touched files and noting that `AUTO_MERGE_TOKEN` must be configured. Do not merge setup pull requests unless the user explicitly asks.

**Done when:** every repository with changes has one pull request and its URL is recorded.

### 7. Validate and write the report

1. Fetch every changed file from its branch and parse it as YAML.
2. Assert Dependabot files have `updates`, auto-merge jobs exist, and every `needs` target is a real job in the same workflow.
3. Re-check repository settings, secret presence, and open pull-request URLs against the GitHub API.
4. Confirm the token value does not appear in the report, commits, or logs.
5. Write `OSS_STATUS.md` with the date, a summary table (settings, secret, Dependabot additions, auto-merge additions, open pull requests), a table of pull requests with repository/link/change kind, skipped auto-merge repositories with the reason, repositories with no supported ecosystem, and already-configured repositories.
6. If the report is refreshed after pull requests are merged or repositories archived, update the open pull-request count and table and add an archived-repositories section.

**Done when:** YAML validation passes, the report counts match the API checks, and the report contains no secrets.

## Pitfalls

- Repositories without a safe PR CI test workflow must not receive auto-merge; merging before tests finish is the main risk.
- Do not use a deploy or publish job as `needs`; wait on the test jobs that gate it.
- Existing `.github/dependabot.yml` files and existing `automerge` jobs are user configuration: skip and report them, never overwrite.
- A `pull_request` workflow with path filters may not run on a setup pull request that only touches `.github`; future Dependabot pull requests touch manifests and should trigger it.
- `AUTO_MERGE_TOKEN` needs Contents write and Pull requests write access across the target repositories. Lack of that permission makes auto-merge fail silently from the setup perspective.
- `target: minor` never auto-merges major updates. Confirm if the user expects a different policy.
- Nested monorepos need one Dependabot entry per ecosystem and package directory; a missing nested directory leaves its dependencies unmanaged.
- Do not create pull requests for repositories with no supported ecosystem just to satisfy a count.

## Verification

- Every modified workflow and Dependabot file parses as YAML and passes the assertions from step 7.
- `gh api /repos/OWNER/REPO --jq '{allow_auto_merge,delete_branch_on_merge}'` returns both as `true`.
- `gh secret list --repo OWNER/REPO` shows `AUTO_MERGE_TOKEN`.
- Every opened setup pull request appears in `OSS_STATUS.md` with its repository and change kind.
- The report lists every skipped repository with its reason and contains no token value.
