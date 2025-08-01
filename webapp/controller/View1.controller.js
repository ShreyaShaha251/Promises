sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("promisesproject.controller.View1", {
        onInit() {
            this.onpromise()
                .then(function (data) {
                    console.log(data);
                })
                .catch(function (error) {
                    console.log(error)
                })
        },
        
        onpromise: function () {
            return new Promise(function (resolve, reject) {
                fetch("https://services.odata.org/northwind/northwind.svc/Products/")
                    .then(function (data) {
                        resolve(data);
                    })
                    .catch(function (error) {
                        reject(error);
                    })
            });
        }
    })
})


