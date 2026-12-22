import {
    CatalogItem,
    DateVariable,
    MultiLineTextVariable,
    RequestedForVariable,
    SelectBoxVariable,
    SingleLineTextVariable,
} from '@servicenow/sdk/core'

// Existing global records on the PDI, looked up read-only on 2026-12-22
// (sc_catalog title = 'Service Catalog', sc_category title = 'Software').
const SERVICE_CATALOG = 'e0d08b13c3330100c8b837659bba8fb4'
const SOFTWARE_CATEGORY = '2809952237b1300054b6a3549dbe5dd4'

export const developerToolAccess = CatalogItem({
    $id: Now.ID['developer_tool_access'],
    name: 'Developer Tool Access',
    shortDescription: 'Request access to an approved developer tool',
    description: 'Request access to an approved developer tool. Submitting creates a request (REQ) and a requested item (RITM).',
    catalogs: [SERVICE_CATALOG],
    categories: [SOFTWARE_CATEGORY],
    availability: 'desktopOnly',
    hideSP: false,
    requestMethod: 'request',
    hideQuantitySelector: true,
    variables: {
        requested_for: RequestedForVariable({
            question: 'Requested for',
            order: 100,
            mandatory: true,
            defaultValue: 'javascript:gs.getUserID()',
            referenceQualCondition: 'active=true',
        }),
        tool: SelectBoxVariable({
            question: 'Tool',
            order: 200,
            mandatory: true,
            includeNone: true,
            choices: {
                claude_code: { label: 'Claude Code', sequence: 1 },
                vs_code: { label: 'VS Code', sequence: 2 },
                postman: { label: 'Postman', sequence: 3 },
                other: { label: 'Other', sequence: 4 },
            },
        }),
        // Shown and made mandatory only when Tool = Other, by the catalog UI policy
        // in tool-other-policy.now.ts (it runs on load, so it starts hidden).
        other_tool: SingleLineTextVariable({
            question: 'Tool name',
            order: 300,
        }),
        needed_by: DateVariable({
            question: 'Needed by',
            order: 400,
        }),
        justification: MultiLineTextVariable({
            question: 'Business justification',
            order: 500,
            mandatory: true,
        }),
    },
})
