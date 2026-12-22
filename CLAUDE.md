# ServiceNow builds workspace

This folder holds ServiceNow scoped apps built with the ServiceNow SDK (Fluent).
Each app lives in its own folder under `apps/`. Feature specs live in `specs/`.

## Instance
- Target only the `pdi-dev` alias (Personal Developer Instance). Never touch any other alias.
- Never run `now-sdk auth` with `--add`, `--use`, `--print` or `--delete`. Credentials are managed by me.
- Never run `npm run deploy` or other deploy scripts; they hide which instance is used.
- Run one now-sdk command per shell call, and always pass `--auth pdi-dev`.

## Scope and naming
- Work only in the current app's scope. No global-scope records without my approval.
- Scope names: 18 characters max, matching `x_<vendorprefix>_<name>`.
- Table names: 30 characters max and must start with the scope prefix.
- Never use the `sys_` prefix for custom fields.
- Never add columns to tables the scope does not own; extend or ask instead.

## How to build
- Run `npx now-sdk explain <topic>` before writing any record type you haven't used in this session.
- Put business-rule and script logic in typed modules under `src/server/`.
- Script Include classes use `Class.create()`.
- Every table needs a role, ACLs and a default form view (`explain form-layout-guide`).
- Every feature needs at least one passing-path and one failing-path ATF test.
- Never remove a Table, BusinessRule, Record or other definition without asking.

## Build and install
- `npm run build` must pass with no errors before any install.
- Ask me before every install. Install only with `npx now-sdk install --auth pdi-dev`.
- After installing, confirm with `npx now-sdk install --auth pdi-dev --info`.
- Ask before running any script on the instance (`now-sdk exec`); reverting code does not undo data changes.

## Workflow for each feature
1. Read the spec in `specs/`. If none exists, help me write one first.
2. Propose a plan (records, files, tests) and wait for my approval.
3. Write code and tests, then build and fix errors.
4. Ask me to approve the install.
5. Run tests, summarise what changed, and remind me to commit.

## Data
- Demo data only. No client data, client code or client instance details in this workspace.
