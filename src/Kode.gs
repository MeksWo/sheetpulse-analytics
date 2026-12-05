function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
      .setTitle('SheetPulse Analytics • Excel Order & Kit Recap')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
      .addMetaTag('viewport', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
}