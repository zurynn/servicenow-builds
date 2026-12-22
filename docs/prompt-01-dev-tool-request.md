Paste into Claude Code, started in the servicenow folder:

Read CLAUDE.md and specs/01-dev-tool-request.md. My vendor prefix is <prefix>.
1. Create the app in apps/dev-tool-request with `npx @servicenow/sdk init` using the
   name, scope and package name from the spec, then npm install.
2. Use `npx now-sdk explain` for CatalogItem, catalog variables, CatalogUiPolicy and
   ATF tests before writing anything.
3. Propose the plan (files and records) and wait for my approval.
4. Write the code and the two ATF tests, then build and fix all errors.
5. Ask me before installing.
