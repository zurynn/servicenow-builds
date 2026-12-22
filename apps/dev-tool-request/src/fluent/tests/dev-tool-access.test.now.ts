import { Test } from '@servicenow/sdk/core'

// Catalog ATF steps need raw sys_ids: they can't take the CatalogItem object, and
// template strings in tests may only interpolate earlier step outputs. These are the
// sys_ids the SDK generates for src/fluent/catalog/dev-tool-access.now.ts (read from
// dist/app/update after `npm run build`). They come from the $ids, so they stay stable
// unless the item's $id or a variable key changes. If you change those, rebuild and
// update these values.
//   b8960591c764476f8f7d2d2a76babbce  sc_cat_item      Developer Tool Access
//   9009234bcee64929b18c3cb0a88a6de3  item_option_new  tool
//   00a9728bd1d54b4e8a15935a5b991718  item_option_new  other_tool
//   82c9a961d73e465a908f689e03232371  item_option_new  justification
//
// The "Open a Catalog Item (SP)" steps set page and portal explicitly. SDK 4.15.0
// defaults page to the name 'sc_cat_item', but the step needs the sp_page sys_id,
// and the name fails with "Cannot read properties of undefined (reading 'id')".
// These existing global records were looked up read-only on the PDI on 2026-12-22,
// and match the out-of-box SP ATF tests there:
//   9f12251147132100ba13a5554ee490f4  sp_page    sc_cat_item (Catalog Item)
//   81b75d3147032100ba13a5554ee4902b  sp_portal  Service Portal (/sp)

// Passing path: Tool = VS Code keeps "Tool name" hidden, and ordering creates a REQ + RITM.
export const orderPassingPath = Test(
    {
        $id: Now.ID['test_dev_tool_order_vs_code'],
        name: 'Dev Tool Access: order VS Code creates a RITM',
        description:
            'Passing path. Orders Developer Tool Access in the Service Portal with Tool = VS Code and checks a RITM exists for the request.',
        active: true,
        failOnServerError: true,
    },
    (atf) => {
        // No app role exists: the spec lets any logged-in user order, so the test user gets no roles.
        // Requested for defaults to the current (impersonated) user.
        const requester = atf.server.createUser({
            $id: Now.ID['pass_create_user'],
            firstName: 'ATF',
            lastName: 'Dev Tool Requester',
        })

        atf.catalog_SP.openCatalogItem({
            $id: Now.ID['pass_open_item'],
            catalogItem: 'b8960591c764476f8f7d2d2a76babbce',
            portal: '81b75d3147032100ba13a5554ee4902b',
            page: '9f12251147132100ba13a5554ee490f4',
        })

        atf.catalog_SP.setVariableValue({
            $id: Now.ID['pass_set_values'],
            catalogItem: 'b8960591c764476f8f7d2d2a76babbce',
            variableValues:
                'IO:9009234bcee64929b18c3cb0a88a6de3=vs_code^IO:82c9a961d73e465a908f689e03232371=ATF passing-path test^EQ',
        })

        // other_tool stays hidden and optional when Tool is not Other.
        atf.catalog_SP.variableStateValidation({
            $id: Now.ID['pass_tool_name_hidden'],
            catalogItem: 'b8960591c764476f8f7d2d2a76babbce',
            notVisible: ['00a9728bd1d54b4e8a15935a5b991718'],
            notMandatory: ['00a9728bd1d54b4e8a15935a5b991718'],
        })

        const order = atf.catalog_SP.orderCatalogItem({
            $id: Now.ID['pass_order'],
            assert: 'form_submitted_to_server',
        })

        atf.server.recordQuery({
            $id: Now.ID['pass_ritm_exists'],
            table: 'sc_req_item',
            fieldValues: `request=${order.record_id}^cat_item=b8960591c764476f8f7d2d2a76babbce^requested_for=${requester.user}`,
            assert: 'records_match_query',
            enforceSecurity: true,
        })
    }
)

// Failing path: Tool = Other makes "Tool name" visible and mandatory; leaving it empty blocks the order.
export const orderFailingPath = Test(
    {
        $id: Now.ID['test_dev_tool_other_requires_name'],
        name: 'Dev Tool Access: Other without Tool name cannot be submitted',
        description:
            'Failing path. Sets Tool = Other with Tool name empty in the Service Portal and checks the order is blocked in the browser.',
        active: true,
        failOnServerError: true,
    },
    (atf) => {
        atf.server.createUser({
            $id: Now.ID['fail_create_user'],
            firstName: 'ATF',
            lastName: 'Dev Tool Requester',
        })

        atf.catalog_SP.openCatalogItem({
            $id: Now.ID['fail_open_item'],
            catalogItem: 'b8960591c764476f8f7d2d2a76babbce',
            portal: '81b75d3147032100ba13a5554ee4902b',
            page: '9f12251147132100ba13a5554ee490f4',
        })

        atf.catalog_SP.setVariableValue({
            $id: Now.ID['fail_set_values'],
            catalogItem: 'b8960591c764476f8f7d2d2a76babbce',
            variableValues:
                'IO:9009234bcee64929b18c3cb0a88a6de3=other^IO:82c9a961d73e465a908f689e03232371=ATF failing-path test^EQ',
        })

        // other_tool (Tool name) is now shown and required, and is left empty.
        atf.catalog_SP.variableStateValidation({
            $id: Now.ID['fail_tool_name_required'],
            catalogItem: 'b8960591c764476f8f7d2d2a76babbce',
            visible: ['00a9728bd1d54b4e8a15935a5b991718'],
            mandatory: ['00a9728bd1d54b4e8a15935a5b991718'],
        })

        atf.catalog_SP.orderCatalogItem({
            $id: Now.ID['fail_order_blocked'],
            assert: 'form_submission_cancelled_in_browser',
        })
    }
)
