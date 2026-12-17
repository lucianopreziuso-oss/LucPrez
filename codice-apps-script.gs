function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    data.nome,
    data.email,
    data.animali || "nessuno",
    data.alimentari || "nessuna",
    data.impegni || "nessuno",
    data.tabu || "nessuno",
    data.fobie || "nessuna"
  ]);
  return ContentService.createTextOutput(JSON.stringify({status: "ok"}))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  return ContentService.createTextOutput("Form attivo: le risposte arrivano in questo foglio.")
    .setMimeType(ContentService.MimeType.TEXT);
}
