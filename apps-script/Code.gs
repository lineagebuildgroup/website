// Lineage Build Group: website lead handler.
// Bound to the "Lineage Leads Tracker" Google Sheet (team@lineagebuildgroup.com).
// Deployed as a web app; the website's quote form posts here.

const NOTIFY = 'kellybuergel@gmail.com,team@nickspouches.com,team@lineagebuildgroup.com';
const HEADERS = ['Date', 'Name', 'Phone', 'Email', 'City', 'Project Type', 'Timing', 'Details', 'Source', 'Status', 'Notes'];

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p._honey) return ok_(); // spam bot filled the hidden field

  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getRange(1, 1).getValue() !== 'Date') {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }

  const row = [new Date(), p.name || '', p.phone || '', p.email || '', p.city || '',
    p.project_type || '', p.timing || '', p.details || '', p.source || 'Website', 'New', ''];
  sheet.appendRow(row);

  const subject = 'New lead: ' + (p.name || 'Unknown') + ' | ' + (p.project_type || 'Project') + (p.city ? ' (' + p.city + ')' : '');
  const lines = [
    'Name: ' + (p.name || ''),
    'Phone: ' + (p.phone || ''),
    'Email: ' + (p.email || ''),
    'City: ' + (p.city || ''),
    'Project: ' + (p.project_type || ''),
    'Timing: ' + (p.timing || ''),
    'Details: ' + (p.details || ''),
    '',
    'Call them within 5 minutes if you can.',
    'Lead tracker: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl()
  ];
  MailApp.sendEmail({ to: NOTIFY, subject: subject, body: lines.join('\n'), replyTo: p.email || '' });

  if (p.email) {
    MailApp.sendEmail({
      to: p.email,
      subject: 'We got your request | Lineage Build Group',
      name: 'Lineage Build Group',
      replyTo: 'team@lineagebuildgroup.com',
      body: 'Hi ' + (p.name ? p.name.split(' ')[0] : 'there') + ',\n\n' +
        'Thanks for reaching out to Lineage Build Group! We got your estimate request and will call you shortly to set up a time to look at your yard.\n\n' +
        'Need us sooner? Call or text (425) 931-4286.\n\n' +
        'Lineage Build Group LLC\nLandscaping & Hardscaping | Seattle, the Eastside & Snohomish County\nWA Contractor Lic. #LINEABG744NM'
    });
  }
  return ok_();
}

function doGet() { return ok_(); }

function ok_() {
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
