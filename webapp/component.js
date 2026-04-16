sap.ui.define([
    "sap/ui/core/UIComponent", 
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/resource/ResourceModel",
    "./controller/HelloDialog"
], function (UIComponent, JSONModel, ResourceModel, HelloDialog) {
    "use strict";
    return UIComponent.extend("sap.ui.demo.walkthrough.Component", {    
        metadata: {
            manifest: "json"            
        },
        init: function() {
            // init펑션의 부모를 부름
            UIComponent.prototype.init.apply(this, arguments);
            // data 세팅
            var oData = {
                recipient: {
                    name: "UI5입니당~~~~~~~~~~~~~!!!"
                }
            };
            var oModel = new JSONModel(oData);
            this.setModel(oModel);

            // i18n 세팅
            /* manifest.json으로 옮겼기 때문에 삭제되는 것
            var i18nModel = new ResourceModel({
                bundleName: "sap.ui.demo.walkthrough.i18n.i18n",
                supportedLocales: [""],
                fallbackLocale: ""
            });
            this.setModel(i18nModel, "i18n")
            */

            // 다이어로그 세팅
            this._helloDialog = new HelloDialog(this.getRootControl());
            
            this.getRouter().initialize();
        },
        exit: function () {
            this._helloDialog.destroy();
            delete this._helloDialog;
        },
        openHelloDialog : function () {
            this._helloDialog.open();
        } 
    });
});