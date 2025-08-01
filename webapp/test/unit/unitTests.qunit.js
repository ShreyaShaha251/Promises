/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"promisesproject/test/unit/AllTests"
	], function () {
		QUnit.start();
	});
});
