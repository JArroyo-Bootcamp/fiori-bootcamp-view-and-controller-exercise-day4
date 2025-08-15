sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller,MessageToast) => {
    "use strict";

    return Controller.extend("com.training.exer1arroyo.controller.MainView", {
        onInit() {
        },

        onAddItem: function () {
            var oTextBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
            var sMsg = oTextBundle.getText("addButtonMsg");
            this.fnDisplayMsg(sMsg);
        },
        
        onChangeMOP: function (oEvent){
            var sSelectedKey = oEvent.getParameter("selectedItem").getProperty("key");
            var oMobileLabel = this.getView().byId("idLblPhone");
            var oMobileInput = this.getView().byId("idInputPhone");
            var oCreditCardLabel = this.getView().byId("idLblCreditCard");
            var oCreditCardInput = this.getView().byId("idInputCreditCard");

            if (sSelectedKey === "GCASH"){
                var oTextBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
                var sMsg = oTextBundle.getText("gCashLbl");
                this.fnDisplayMsg(sMsg);

                // show the mobile field
                oMobileLabel.setVisible(true);
                oMobileInput.setVisible(true);
                oCreditCardLabel.setVisible(false);
                oCreditCardInput.setVisible(false);
            } 
            else if (sSelectedKey === "CC"){
                var oTextBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
                var sMsg = oTextBundle.getText("creditCardLbl");
                this.fnDisplayMsg(sMsg);

                oMobileLabel.setVisible(false);
                oMobileInput.setVisible(false);
                oCreditCardLabel.setVisible(true);
                oCreditCardInput.setVisible(true);
            }
             else {
                var oTextBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
                var sMsg = oTextBundle.getText("cashOnDeliveryLbl");
                this.fnDisplayMsg(sMsg);

                oMobileLabel.setVisible(false);
                oMobileInput.setVisible(false);
                oCreditCardLabel.setVisible(false);
                oCreditCardInput.setVisible(false);

                MessageToast.show("You selected " + sSelectedKey);
            }
        },

        onCheckOut: function(){
            var oInputFNameValue=this.getView().byId("idInptFName").getValue();
            var oInputLNameValue=this.getView().byId("idInptLName").getValue();

            if (oInputFNameValue === "" && oInputLNameValue === ""){
                var oTextBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
                var sMsg = oTextBundle.getText("requiredFieldLbl");
                this.fnDisplayMsg(sMsg);
            }
        },

        fnDisplayMsg:function(sMsg){
            MessageToast.show(sMsg);
        }
    });
});
