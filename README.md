# AI harness

Skills for AI agents following the [skills.sh](https://skills.sh) format, together with the scripts that configure the machines those agents run on.

## Contents

- `skills/` - The skill catalog, grouped by the category of project each skill applies to.
- `claude-code.sh` - Provisions a fresh machine for Claude Code: system packages, language toolchains, GitHub CLI, this repo's skills, Claude Code plugins, and the supporting tooling.
- `pi-agent.sh` - The same provisioning for the pi coding agent, plus the pi extensions used day to day.
- `sync-config.js` - The upstream repository each skill comes from, with its target category.
- `sync-skills.js` - Downloads every skill declared in `sync-config.js` into `skills/<category>/<name>`.
- `AGENTS.md`, `CLAUDE.md` - The house rules agents must follow when changing code in any repository.

Skills are grouped by the category of project they apply to:

- `core/` - Universal skills reused across every project (git, GitHub, security, dev tooling). These stay in the root `.claude` folder.
- `plan/` - Skills for planning, designing, and stress-testing written material (READMEs, specs, ADRs, implementation plans, design interviews).
- `development/` - Skills for executing planned work in code — language-agnostic implementation workflows.
- `web-development/` - Skills specific to web frontends (React, UI/UX, design).
- `nodejs-development/` - Skills specific to Node.js backends (Fastify, npm).
- `mobile-development/` - Skills specific to React Native mobile apps.
- `presentation-creation/` - Skills specific to building slides and presentations.
- `paseo/` - Skills for operating Paseo and orchestrating agents through it.

Each skill is a directory containing a `SKILL.md` file with YAML frontmatter:
- `name`: Unique identifier (lowercase, hyphens)
- `description`: Brief explanation

## Available Skills

### `core/`

From [github/awesome-copilot](https://github.com/github/awesome-copilot):

- `codeql/` - Comprehensive guide for GitHub CodeQL including alert management, CLI commands, compiled languages, SARIF output, troubleshooting, and workflow configuration
- `commit-message-storyteller/` - Generate meaningful commit messages using story-telling principles
- `conventional-commit/` - Execute conventional commit format with smart commit message generation
- `dependabot/` - Comprehensive guide for configuring and managing GitHub Dependabot
- `git-commit/` - Execute git commit with conventional commit message analysis, intelligent staging, and message generation
- `git-flow-branch-creator/` - Intelligent Git Flow branch creator that analyzes git status/diff and creates appropriate branches following the nvie Git Flow branching model
- `github-issues/` - Create, update, and manage GitHub issues using MCP tools
- `github-release/` - Guides through releasing a new version of a GitHub library end-to-end with SemVer versioning and Keep a Changelog formatting

From [github/gh-stack](https://github.com/github/gh-stack):

- `gh-stack/` - Manage stacked branches and pull requests with the `gh-stack` GitHub CLI extension. Use when the user wants to create, push, rebase, sync, navigate, or view stacks of dependent PRs. Triggers on tasks involving stacked diffs, dependent pull requests, branch chains, or incremental code review workflows.

Manually added:

- `localhost-run/` - Expose local HTTP, HTTPS, and TLS applications to the public internet via [localhost.run](https://localhost.run) SSH tunnels. Covers the basic `ssh -R` command, HTTP tunnel mode with auto-HTTPS and proxy headers, TLS passthrough for non-HTTP protocols, Custom Domain setup with DNS records, the Forever Free Tier restrictions, tunneling WordPress / web frameworks / SSH, and troubleshooting connection issues.
- `repo-init/` - Configure a GitHub owner's repositories with Dependabot, Dependabot auto-merge, and branch auto-deletion.

### `plan/`

From [github/awesome-copilot](https://github.com/github/awesome-copilot):

- `create-agentsmd/` - Create agent model definitions for AI coding agents
- `create-implementation-plan/` - Create implementation plans for features and changes
- `create-llms/` - Create LLMS full text documentation files
- `create-readme/` - Generate README documentation files
- `create-specification/` - Create technical specifications and design documents
- `create-technical-spike/` - Research and document technical spikes
- `create-tldr-page/` - Create TLDR-style documentation pages

From [mattpocock/skills](https://github.com/mattpocock/skills):

- `domain-modeling/` - Build and sharpen a project's domain model. Use when discussing codebase terminology, writing or editing a CONTEXT.md, or recording or editing an ADR.
- `grill-me/` - A relentless interview to sharpen a plan or design. User-invoked wrapper around the `grilling` skill.
- `grill-with-docs/` - A relentless interview that also produces ADRs and a glossary as the design tree is resolved.
- `grilling/` - Interview the user relentlessly about a plan, decision, or idea until every branch of the design tree is resolved. Use when the user wants to stress-test their thinking or uses any 'grill' trigger phrase.
- `wayfinder/` - Plan a huge chunk of work (more than one agent session can hold) as a shared map of decision tickets on your issue tracker, and resolve them one at a time until the way to the destination is clear.
- `prototype/` - Build a throwaway prototype to answer a design question. Use when the user wants to sanity-check whether a state model or logic feels right, or explore what a UI should look like.
- `research/` - Investigate a question against high-trust primary sources and capture the findings as a Markdown file in the repo. Use when the user wants a topic researched, docs or API facts gathered, or reading legwork delegated to a background agent.
- `to-spec/` - Turn the current conversation into a spec and publish it to the project issue tracker: no interview, just synthesis of what you've already discussed.
- `to-tickets/` - Break a plan, spec, or the current conversation into a set of tracer-bullet tickets, each declaring its blocking edges, published to the configured tracker (edges as text in one file per ticket locally, or native blocking links on a real tracker).
- `writing-for-agents/` - Reference for writing any document an agent consumes: a skill, an `AGENTS.md` / `CLAUDE.md`, or a doc reached by a pointer. Use when creating or editing skills or modifying `AGENTS.md` or `CLAUDE.md`.

### `development/`

From [mattpocock/skills](https://github.com/mattpocock/skills):

- `implement/` - Implement a piece of work based on a spec or set of tickets.
- `implement-spec/` - Implement the result of /to-spec and /to-tickets in code.

### `web-development/`

From [anthropics/skills](https://github.com/anthropics/skills):

- `frontend-design/` - Guidance for distinctive, intentional visual design when building new UI or reshaping an existing one. Helps with aesthetic direction, typography, and making choices that don't read as templated defaults.

From [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills):

- `web-design-guidelines/` - Review UI code for Web Interface Guidelines compliance. Use when asked to "review my UI", "check accessibility", "audit design", "review UX", or "check my site against best practices".

Manually added:

- `react-frontend-development/` - Domain-specific best practices for building React Single Page Applications with TypeScript. Covers feature-based architecture, component and hook placement, TypeScript type safety, functional component patterns, performance optimisation, CSS Modules styling, routing with centralised route constants, data fetching with TanStack React Query, internationalization, accessibility, environment variable validation, unit testing with Vitest + React Testing Library, and the pre-commit quality workflow (lint, typecheck, test, snapshots, conventional commits).

### `nodejs-development/`

From [mcollina/skills](https://github.com/mcollina/skills):

- `node/` - Provides domain-specific best practices for Node.js development with TypeScript, covering type stripping, async patterns, error handling, streams, modules, testing, performance, caching, logging, and more.
- `fastify/` - Guides development of Fastify Node.js backend servers and REST APIs using TypeScript or JavaScript. Use when building, configuring, or debugging a Fastify application — including defining routes, implementing plugins, setting up JSON Schema validation, handling errors, optimising performance, managing authentication, configuring CORS and security headers, integrating databases, working with WebSockets, and deploying to production.

From [raineorshine/npm-check-updates](https://github.com/raineorshine/npm-check-updates):

- `npm-check-updates/` - Upgrade `package.json` dependencies to the latest versions with [npm-check-updates](https://github.com/raineorshine/npm-check-updates). Use when checking for outdated dependencies, upgrading packages with filters/rejections, targeting specific version ranges, scanning monorepos, running interactive selection, detecting breaking upgrades with `--doctor`, or using the programmatic API.

### `mobile-development/`

From [callstackincubator/agent-skills](https://github.com/callstackincubator/agent-skills):

- `create-react-native-library/` - Scaffolds React Native libraries with `create-react-native-library` for standalone libraries or local native modules and views. Use when creating or working on React Native libraries or adding native functionality in an existing app.
- `react-native-best-practices/` - Provides React Native performance optimization guidelines for FPS, TTI, bundle size, memory leaks, re-renders, and animations. Applies to tasks involving Hermes optimization, JS thread blocking, bridge overhead, FlashList, native modules, or debugging jank and frame drops.
- `react-native-brownfield-migration/` - Provides an incremental adoption strategy to migrate native iOS or Android apps to React Native or Expo using `@callstack/react-native-brownfield` for initial setup. Use when planning migration steps, packaging XCFramework/AAR artifacts, and integrating them into host apps.
- `react-navigation/` - Provides React Navigation UI patterns for stacks, tabs, drawers etc. Use when building navigation UIs with React Navigation, configuring headers, bottom sheets or handling safe areas and insets.
- `upgrading-react-native/` - Upgrades React Native apps to newer versions by applying `rn-diff-purge` template diffs, updating `package.json` dependencies, migrating native iOS and Android configuration, resolving CocoaPods and Gradle changes, and handling breaking API updates. Use when upgrading React Native, bumping RN version, updating from RN 0.x to 0.y, or migrating Expo SDK alongside a React Native upgrade.

Manually added:

- `react-native-development/` - Core engineering conventions for building React Native applications with TypeScript. Covers project structure, component/hook placement, TypeScript standards, performance patterns, centralized locators and screen names, API hook patterns, i18n key formatting, unit testing with coverage gates, and the pre-commit quality workflow (lint, typecheck, test, snapshots, conventional commits).

### `presentation-creation/`

From [github/awesome-copilot](https://github.com/github/awesome-copilot):

- `drawio/` - Create draw.io diagrams and export them to PNG

From [slidevjs/slidev](https://github.com/slidevjs/slidev):

- `slidev/` - Create and present web-based slidedecks for developers using Slidev with Markdown, Vue components, code highlighting, animations, and interactive features. Use when building technical presentations, conference talks, code walkthroughs, teaching materials, or developer decks.

### `paseo/`

From [getpaseo/paseo](https://github.com/getpaseo/paseo):

- `paseo/` - Paseo reference for managing hosts, projects, workspaces, workspace scripts, agents, schedules, and heartbeats.
- `paseo-advisor/` - Spin up a single agent as an advisor — second opinion on the current task. Use when the user says "advisor", "second opinion", "what does X think", or wants an outside take without delegating the work itself.
- `paseo-committee/` - Form a committee of two high-reasoning agents to step back, do root cause analysis, and produce a plan. Use when stuck, looping, tunnel-visioning, or facing a hard planning problem.
- `paseo-handoff/` - Hand off the current task to another agent with full context. Use when the user says "handoff", "hand off", "hand this to", or wants to pass work to another agent.
- `paseo-help/` - Answer questions about the Paseo product and app, including setup, configuration, connectivity, providers, workspaces, updates, logs, and troubleshooting. Use when a user inside Paseo asks how Paseo works, how to configure it, or why something is broken; use the paseo skill instead to operate agents and workspaces through MCP or the CLI.
- `paseo-plugin/` - Build and manage trusted Paseo plugins. Use when the user asks to create, edit, install, reload, enable, disable, remove, publish, or troubleshoot a Paseo plugin, or to add a plugin contribution such as a screen, sidebar item, sidebar view, workspace row badge, workspace, agent, or file panel, Command Center item, slash command, header button, composer pill, composer control, attachment source, New workspace field, settings screen, theme, timeline item, lifecycle hook, system prompt instructions, agent tools, MCP servers, agent provider, usage source, worktree manager, plugin RPC or subscription, or Paseo SDK calls from plugin code.

## Harness Configuration

### `claude-code.sh`

Provisions a Debian/Ubuntu machine from scratch:

- System packages, Rust, Go, Bun, and Node.js 24.
- The GitHub CLI with the `gh-stack` extension.
- Global npm tools (`skills`, `pnpm`, `lighthouse`).
- This repository's skills, installed globally for `claude-code` through `skills add`.
- Claude Code plugins (WakaTime, TypeScript and Rust LSPs, ponytail, claude-mem, impeccable), Context7, and tokensave with its git hook.
- The git identity and the paseo daemon.

### `pi-agent.sh`

Provisions the same baseline for `pi`, then installs the pi extensions used day to day: `skills add` targets `pi`, and the npm/git extensions cover context7, MCP adapter, memory, lens, plan mode, todo, workflows, web access, intercom, goals, ponytail, hashline editing, and context compression. It also registers the thermos agents, installs impeccable globally, and adds the paseo plugins before starting the daemon.

### Syncing skills

`node sync-skills.js` reads `sync-config.js`, authenticates through the `gh` CLI, and writes every declared skill into `skills/<category>/<name>`, preserving the upstream file layout. To add an upstream skill, declare its repository, branch, and category in `sync-config.js` instead of copying files by hand. Skills listed under "Manually added" in the catalog below are not part of that mapping and are edited in place.

## Usage

Run `claude-code.sh` or `pi-agent.sh` on a fresh machine to get the agent and every skill in this repository installed globally. To install the skills alone, without the rest of the provisioning:

```bash
skills add https://github.com/ilteoood/harness -g -a claude-code -y
```

Core skills should be installed at the root `.claude` folder so they are available across every project. Skills scoped to a category should only be installed in the `.claude` folder of the projects they apply to.
