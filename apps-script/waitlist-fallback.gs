/**
 * DoggyJogi waitlist fallback: stores a sign-up in this Google Sheet when Omnisend does not answer.
 * Called only by the Pages Function functions/api/waitlist.ts (server to server), never by the browser.
 *
 * Setup:
 * 1. Create a Google Sheet "DoggyJogi - rezerva čakalne liste". Extensions > Apps Script, paste this file.
 * 2. Project Settings > Script properties > Add: TOKEN = a long random string.
 * 3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone. Deploy, copy the /exec URL.
 * 4. Cloudflare Pages secrets (project doggyjogi):
 *      npx wrangler pages secret put SHEETS_FALLBACK_URL --project-name doggyjogi    (the /exec URL)
 *      npx wrangler pages secret put SHEETS_FALLBACK_TOKEN --project-name doggyjogi  (the same TOKEN)
 * After a code change here: Deploy > Manage deployments > edit > New version (the URL stays the same).
 */
var COLUMNS = [
  'at', 'email', 'name', 'lang', 'size', 'model', 'dogName', 'breed', 'weightKg', 'age', 'sleep', 'joints', 'urine', 'budget',
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'tags', 'eventId', 'ip', 'synced_to_omnisend',
]

function doPost(e) {
  var data
  try {
    data = JSON.parse(e.postData.contents)
  } catch (err) {
    return reply({ ok: false, error: 'bad_json' })
  }
  var token = PropertiesService.getScriptProperties().getProperty('TOKEN') || ''
  if (token && data.token !== token) return reply({ ok: false, error: 'unauthorized' })

  var lock = LockService.getScriptLock()
  lock.waitLock(10000)
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
    if (sheet.getLastRow() === 0) sheet.appendRow(COLUMNS)
    sheet.appendRow(
      COLUMNS.map(function (c) {
        var v = data[c]
        if (c === 'synced_to_omnisend') return 'ne'
        // Prevent formula injection: a value starting with = + - @ is stored as text.
        if (typeof v === 'string' && /^[=+\-@]/.test(v)) return "'" + v
        return v === undefined || v === null ? '' : v
      }),
    )
  } finally {
    lock.releaseLock()
  }
  return reply({ ok: true })
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON)
}
