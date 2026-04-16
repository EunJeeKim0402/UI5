sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/core/Fragment"
], function (Controller, MessageToast, Fragment) {
    "use strict";

    return Controller.extend("sap.ui.demo.walkthrough.controller.HelloPanel", {             
        onShowHello: function() {
            // read msg from i18n model
            var oBundle = this.getView().getModel("i18n").getResourceBundle();
            var sRecipient = this.getView().getModel().getProperty("/recipient/name"); // 위 oData의 데이터            
            var sMsg = oBundle.getText("helloMsg", [sRecipient]); // i18n.properties의 데이터

            // 메시지 보임
            MessageToast.show(sMsg);
        },
        onOpenDialog: function() {
           this.getOwnerComponent().openHelloDialog();
        }
    });
});