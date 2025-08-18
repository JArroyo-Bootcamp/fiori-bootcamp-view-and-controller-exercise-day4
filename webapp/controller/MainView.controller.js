sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller,MessageToast) => {
    "use strict";

    return Controller.extend("com.training.exer1arroyo.controller.MainView", {
        onInit() {
        },

        onAddItem: function (){
                // Comment this code for now
                // var oTextBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
                // var sMsg = oTextBundle.getText("addButtonMsg");
                // this.fnDisplayMsg(sMsg);

                // Instantiate the fragment

                // create dialog lazily
                if (!this.oDialog) {
                    // By using loadFragment, we are adding the fragment as a dependent to the View
                    // By doing so, we can use the functions inside the view's controller
                    this.oDialog = this.loadFragment({
                        name: "com.training.exer1arroyo.fragment.ProductDialog"
                    });
                } 
                this.oDialog.then(function(oDialog) {
                    oDialog.open();
                });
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
                var oInputFName = this.getView().byId("idInptFName");
                var oInputLName = this.getView().byId("idInptLName");
                var oInputFNameValue = oInputFName.getValue();
                var oInputLNameValue = oInputLName.getValue();
                var oRouter = this.getOwnerComponent().getRouter();

                // Check if first name and last name is blank
                if (oInputFNameValue === "" || oInputLNameValue === ""){
                   
                // set value state to Error
                    oInputFName.setValueState("Error");
                    oInputLName.setValueState("Error");
                } else {
                    oInputFName.setValueState("None");
                    oInputLName.setValueState("None");

                    //Navigate to review page passing first
                    oRouter.navTo("RouteReviewPage", {
                        firstName: oInputFNameValue
                    });

                }
        },
        
        fnDisplayMsg:function(sMsg){
            MessageToast.show(sMsg);
        },

        onCloseDialog: function (){
                this.getView().byId("idProductDialog").close();
        },
    });
});


