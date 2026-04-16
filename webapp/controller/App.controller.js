sap.ui.define([
    "sap/ui/core/mvc/Controller"
//], (Controller) => {
], function (Controller) {
    "use strict";
    return Controller.extend("ui5.walkthrough.controller.App", {             
        onOpenDialog: function () {
            this.getOwnerComponent().openHelloDialog();
        }
    });
});