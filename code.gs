// ใส่ ID ของ Google Sheet (เอามาจาก URL เช่น https://docs.google.com/spreadsheets/d/รหัส_ตรงนี้/edit)
const SPREADSHEET_ID = 'ใส่_ID_SHEET_ของคุณที่นี่'; 
const SHEET_NAME = 'Sheet1'; // ชื่อชีต เช่น Sheet1 หรือ ยอดเดือนนี้

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('ระบบเช็คฟิล์มนอกเวลา รพ.สีคิ้ว')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function getSheetData() {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
  const data = sheet.getDataRange().getValues();
  if (data.length <= 1) return [];
  const records = [];
  for (let i = 1; i < data.length; i++) {
    records.push({
      id: data[i][0], filmDate: data[i][1], isChecked: data[i][2] === true || data[i][2] === 'TRUE',
      checker: data[i][3], checkDate: data[i][4], remark: data[i][5], shift: data[i][6]
    });
  }
  return records;
}

function saveRecord(recordData) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
  const data = sheet.getDataRange().getValues();
  let rowIndex = -1;
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] == recordData.id) { rowIndex = i + 1; break; }
  }
  const rowData = [recordData.id, recordData.filmDate, recordData.isChecked, recordData.checker, recordData.checkDate, recordData.remark, recordData.shift];
  if (rowIndex > -1) sheet.getRange(rowIndex, 1, 1, rowData.length).setValues([rowData]);
  else sheet.appendRow(rowData);
  return getSheetData();
}

function deleteRecord(id) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] == id) { sheet.deleteRow(i + 1); break; }
  }
  return getSheetData();
}

หลังจาก Deploy เป็น Web App อย่าลืมอนุญาตสิทธิ์การเข้าถึง (Authorization) ด้วยนะครับ ถ้าติดขัดขั้นตอนการเอาขึ้น Google Sheets สามารถสอบถามต่อได้เลยครับ
