// 1. Serves your index.html page to the web browser
function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('Smart Home Dashboard');
}

// 2. Saves room data into your Google Sheet
function saveRoomToSheet(roomName) {
  const ss = SpreadsheetApp.openById("1pQ7gGvnLpxYcp9crFeJ09PowZwvTXcrAjjRhT7GhsGI");
  const sheet = ss.getActiveSheet();
  sheet.appendRow([roomName, 0, new Date()]);
  return "Success";
}

// 3. NEW: Deletes room data from your Google Sheet
function deleteRoomFromSheet(roomName) {
  const ss = SpreadsheetApp.openById("1pQ7gGvnLpxYcp9crFeJ09PowZwvTXcrAjjRhT7GhsGI");
  const sheet = ss.getActiveSheet();
  const data = sheet.getDataRange().getValues();

  // Loop through rows to find the matching room name
  for (let i = 0; i < data.length; i++) {
    if (data[i][0] === roomName) {
      sheet.deleteRow(i + 1); // Delete the row (1-based index)
      break;
    }
  }
  return "Deleted";
}