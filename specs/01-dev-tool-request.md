# Feature spec: Developer tool access request

## Purpose
First end-to-end test of the Claude Code + ServiceNow SDK toolchain. A user orders
access to a developer tool from the Service Portal; submitting creates a request (REQ)
and requested item (RITM). Small on purpose: it proves build, install, portal display,
UI policy and ATF all work.

## Scope
App folder: apps/dev-tool-request
App name: Dev Tool Request
Scope: x_<prefix>_devreq   (replace <prefix> with the PDI vendor prefix; 18 characters max)

## Catalog item
| Setting | Value |
| --- | --- |
| Name | Developer Tool Access |
| Catalog | Service Catalog (existing, global) |
| Category | Software (existing demo category; if missing, create one in this scope) |
| Short description | Request access to an approved developer tool |
| Visible in | Service Portal (/sp) and the classic catalog |
| Fulfilment | None for this test: submitting creates REQ and RITM only |

## Variables (in this order)
| Name | Label | Type | Mandatory | Notes |
| --- | --- | --- | --- | --- |
| requested_for | Requested for | Reference (sys_user) | Yes | Defaults to the current user |
| tool | Tool | Select box | Yes | Claude Code, VS Code, Postman, Other |
| other_tool | Tool name | Single line text | When shown | Hidden unless Tool = Other |
| needed_by | Needed by | Date | No | |
| justification | Business justification | Multi line text | Yes | |

## Logic
- Catalog UI policy: when Tool = Other, show Tool name and make it mandatory;
  otherwise hide it and clear it.
- No business rules or flows in this feature.

## Roles and access
- Any logged-in user can order the item (no role restriction).

## Acceptance tests
- [ ] Build passes and install completes (`--info` shows success).
- [ ] Item appears in the Service Portal under Software and opens without errors.
- [ ] Tool = Other shows Tool name as mandatory; any other choice hides it.
- [ ] Submitting with all mandatory fields creates a REQ and a RITM.
- [ ] ATF passing path: order with Tool = VS Code, assert RITM exists.
- [ ] ATF failing path: Tool = Other with Tool name empty cannot be submitted.

## Out of scope
Approvals, fulfilment flow, task assignment, notifications. Candidates for feature 02.
