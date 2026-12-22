# ServiceNow builds

Scoped apps for the PDI, built with Claude Code and the ServiceNow SDK.

- `CLAUDE.md`: rules Claude follows in every app under this folder
- `specs/`: one spec per feature (copy `_template.md`)
- `apps/`: one folder per app, created with `npx @servicenow/sdk init`
- `docs/`: notes and decisions

New app:

    cd apps
    npx @servicenow/sdk init --app-name "<App Name>" --scope-name x_<prefix>_<name> --package-name <folder-name> --template base --auth pdi-dev
    cd <folder-name>
    npm install
    npm run build
