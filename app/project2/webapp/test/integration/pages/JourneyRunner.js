sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"project2/test/integration/pages/filesList",
	"project2/test/integration/pages/filesObjectPage"
], function (JourneyRunner, filesList, filesObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('project2') + '/test/flp.html#app-preview',
        pages: {
			onThefilesList: filesList,
			onThefilesObjectPage: filesObjectPage
        },
        async: true
    });

    return runner;
});

