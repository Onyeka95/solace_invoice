function setup() {
  const ss = SpreadsheetApp.getActive();
  [['Users', ['Name', 'Email', 'Consent', 'Date']],
   ['Events', ['Time', 'Device ID', 'Document ID', 'Type', 'Action']]].forEach(([name, head]) => {
    if (!ss.getSheetByName(name)) ss.insertSheet(name).appendRow(head);
  });
}

// Stops typed text being read as a formula
const safe = (v) => (/^[=+\-@\t\r]/.test(String(v)) ? "'" + v : String(v));
const reply = (ok) => ContentService.createTextOutput(JSON.stringify({ ok })).setMimeType(ContentService.MimeType.JSON);

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  if (data.secret !== PropertiesService.getScriptProperties().getProperty('SECRET')) return reply(false);
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.getActive();
    if (data.kind === 'signup') {
      const users = ss.getSheetByName('Users');
      const email = safe(data.email.toLowerCase());
      const rows = users.getDataRange().getValues();
      const i = rows.findIndex((r) => r[1] === data.email.toLowerCase() || r[1] === email);
      if (i < 0) users.appendRow([safe(data.name), email, data.consent ? 'yes' : 'no', new Date()]);
      else if (data.consent) users.getRange(i + 1, 3).setValue('yes');
    } else {
      ss.getSheetByName('Events').appendRow([new Date(), safe(data.deviceId), safe(data.documentId), data.type, data.action]);
    }
    return reply(true);
  } finally {
    lock.releaseLock();
  }
}
