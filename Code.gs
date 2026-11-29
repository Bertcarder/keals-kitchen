/**
 * Keal's Kitchen order receiver (Google Apps Script).
 * Each order from the website is added as a row in this spreadsheet's
 * "Orders" tab and emailed to the Google account that deploys the script.
 * Setup steps are in SETUP.md.
 */

// Leave blank to email the account that owns this script,
// or put in another parent's address, e.g. "parent@example.com".
const NOTIFY_EMAIL = "";

const HEADERS = [
  "Received", "Status", "Parent name", "Parent email", "Parent phone", "Type", "Flavors",
  "Quantity", "Occasion", "People", "Allergies", "Needed by", "Method",
  "Address", "Notes", "Price quoted"
];

function doPost(e) {
  const p = (e && e.parameter) || {};
  const clean = v => String(v || "").slice(0, 500).replace(/^[=+\-@]/, "'$&");

  if (!p.email || !p.name || !p.type) {
    return ContentService.createTextOutput("missing fields");
  }

  const phone = String(p.phone || "").slice(0, 40);
  const sheet = getOrdersSheet_();
  sheet.appendRow([
    new Date(), "New", clean(p.name), clean(p.email), phone ? "'" + phone : "", clean(p.type), clean(p.flavors),
    clean(p.quantity), clean(p.occasion), clean(p.people), clean(p.allergies),
    clean(p.neededBy), clean(p.method), clean(p.address), clean(p.notes), ""
  ]);

  const to = NOTIFY_EMAIL || Session.getEffectiveUser().getEmail();
  const subject = "New Keal's Kitchen order: " + p.type + " for " + (p.occasion || "an order") +
    " (needed " + (p.neededBy || "?") + ")";
  const body =
    "New order request from " + p.name + " <" + p.email + ">" +
    (phone ? "\nPhone: " + phone : "") + "\n\n" +
    (p.summary || "") +
    "\n\nReply to this email to send them the price and confirm the date." +
    "\nAll orders: " + SpreadsheetApp.getActiveSpreadsheet().getUrl();
  MailApp.sendEmail({ to: to, subject: subject, body: body, replyTo: p.email, name: "Keal's Kitchen" });

  return ContentService.createTextOutput("ok");
}

function getOrdersSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName("Orders");
  if (!sheet) {
    sheet = ss.insertSheet("Orders");
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }
  // Sheets made before the phone field existed: add the column next to Parent email.
  const header = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  const emailCol = header.indexOf("Parent email") + 1;
  if (header.indexOf("Parent phone") === -1 && emailCol > 0) {
    sheet.insertColumnAfter(emailCol);
    sheet.getRange(1, emailCol + 1).setValue("Parent phone").setFontWeight("bold");
  }
  return sheet;
}

// Run this once from the editor to approve permissions and send yourself a test email.
function testOrder() {
  doPost({ parameter: {
    name: "Test Parent", email: Session.getEffectiveUser().getEmail(), phone: "(555) 123-4567", type: "Cookies",
    flavors: "Chocolate", quantity: "2 dozens", occasion: "Birthday", people: "20",
    allergies: "None", neededBy: "2026-12-01", method: "Pickup", address: "", notes: "Test order",
    summary: "1) Type: Cookies (Chocolate)\n2) Quantity: 2 dozens\n(test order)"
  }});
}
