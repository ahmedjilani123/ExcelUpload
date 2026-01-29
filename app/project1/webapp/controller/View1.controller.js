sap.ui.define([
	"sap/ui/core/mvc/Controller"
], (Controller) => {
	"use strict";

	return Controller.extend("project1.controller.View1", {
		onInit() {
		},
		async changeMeHandler(oEvent) {
			// var oFileUploader = this.getView().byId("fileUploader");
			// const oAttachBinding = this.getOwnerComponent().getModel().bindList("/files");
			// const oAttachContext = oAttachBinding.create();

			// await oAttachContext.created();

			// const oAttachment = oAttachContext.getObject();
			// oFileUploader.setUploadUrl(`/odata/v4/excel/files(ID=${oAttachment.ID})/content`);
		},
		async SaveUploadPress() {
			 const oModel = this.getOwnerComponent().getModel();
  const oUploader = this.byId("fileUploader");

  const oListBinding = oModel.bindList("/files");
  const oContext = oListBinding.create({
    fileName: "Book1.xlsx",
    fileType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  });
  await oContext.created();
  const sPath = oContext.getPath(); 
  oUploader.addHeaderParameter(
    new sap.ui.unified.FileUploaderParameter({
      name: "Content-Type",
      value: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    })
  );
  oUploader.setUploadUrl(`/odata/v4/excel${sPath}/content`);
  oUploader.upload();
		}
	});
});