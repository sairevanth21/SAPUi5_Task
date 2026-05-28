sap.ui.define([
    "sap/ui/core/mvc/Controller",
  
], (Controller) => {
    "use strict";

    return Controller.extend("anteric.proj.projectodata.controller.View1", {
        onInit: function () {
    
            

        
        },
        onRadioSelect: function (oEvent) {
    // selected index from event
      var iSelectedIndex = oEvent.getParameter("selectedIndex");

    // RadioButtonGroup instance
    var oGroup = oEvent.getSource();

    // selected RadioButton
    var sText = oGroup.getButtons()[iSelectedIndex].getText();

   

    console.log("Index:", iSelectedIndex);
    console.log("Selected Text:", sText);

    sap.m.MessageToast.show("Selected: " + sText);
}

   
         });
          });

