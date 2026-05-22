sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast"
], (BaseController,MessageToast) => {
  "use strict";

  return BaseController.extend("demo.assign.assignment.controller.App", {
      // onInit() {
      // var oModel = this.getView().getModel("inputtext");
      // var result = oModel.getProperty("/username");
      // },
     
      onLoginPress(){
        var username=this.byId("username").getValue();
        var password=this.byId("password").getValue();
        if(username=== password){
          MessageToast.show("Login successful"+username);
        }else{
          MessageToast.show("Invalid credentials");
        }
      }
  });
});