import { CatalogUiPolicy } from '@servicenow/sdk/core'
import { developerToolAccess } from './dev-tool-access.now'

// Tool = Other: show "Tool name" and make it mandatory.
// Any other value (or none): reverseIfFalse hides it and drops mandatory,
// and executeIfFalse clears any value typed while it was shown.
export const toolOtherPolicy = CatalogUiPolicy({
    $id: Now.ID['tool_other_policy'],
    shortDescription: 'Show and require Tool name when Tool is Other',
    catalogItem: developerToolAccess,
    catalogCondition: `${developerToolAccess.variables.tool}=other^EQ`,
    onLoad: true,
    reverseIfFalse: true,
    appliesOnCatalogItemView: true,
    runScripts: true,
    runScriptsInUiType: 'all',
    executeIfFalse: Now.include('./scripts/clear-other-tool.client.js'),
    actions: [
        {
            variableName: developerToolAccess.variables.other_tool,
            visible: true,
            mandatory: true,
        },
    ],
})
