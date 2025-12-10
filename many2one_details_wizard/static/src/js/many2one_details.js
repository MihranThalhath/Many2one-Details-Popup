/** @odoo-module **/

import {patch} from "@web/core/utils/patch";
import {Many2One} from "@web/views/fields/many2one/many2one";
import {useOpenMany2XRecord} from "@web/views/fields/relational_utils";
import {FormViewDialog} from "@web/views/view_dialogs/form_view_dialog";

class ReadOnlyFormViewDialog extends FormViewDialog {
    setup() {
        super.setup();
        this.viewProps.buttonTemplate = null;
    }
}

patch(Many2One.prototype, {
    setup() {
        super.setup();
        this.detailsDialog = {
            open: useOpenMany2XRecord({
                resModel: this.props.relation,
                activeActions: {
                    create: false,
                    createEdit: false,
                    write: false,
                },
                fieldString: this.props.string,
                isToMany: false,
                component: ReadOnlyFormViewDialog,
            }),
        };
    },

    /**
     * Opens the related record in a dialog (wizard).
     */
    openRelatedRecordWizard() {
        this.detailsDialog.open({
            resId: this.props.value.id,
            context: this.props.context,
        });
    },

    get input() {
        return super.input || {focus: () => {}};
    },
});
