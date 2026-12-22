# UmeHealthTech website

Next.js site for surgery information and patient enquiries.

```
npm install
npm run dev
```

## Where to change things

| What | File |
| --- | --- |
| Phone, WhatsApp, address, hospitals, results, reviews | `src/lib/site.ts` |
| Surgeries and their text | `src/lib/procedures.ts` |
| Guides | `src/lib/posts.ts` |

## Receiving callback requests in Google Sheets

1. Create a Google Sheet. Open Extensions > Apps Script and paste the script below.
2. Replace `CHANGE_ME` with a long random password.
3. Choose Deploy > New deployment > Web app. Run as yourself, with access for anyone.
4. Create `.env.local` in this folder with the two lines below, then restart the site. Add the same two values in your hosting settings.

```
ENQUIRY_WEBHOOK_URL=https://script.google.com/macros/s/.../exec
ENQUIRY_WEBHOOK_SECRET=the same password
```

```js
const SECRET = "CHANGE_ME";

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (d.secret !== SECRET) return reply({ ok: false });
  // The leading apostrophe stops a cell from being read as a formula.
  const safe = (v) => (/^[=+\-@]/.test(v) ? "'" + v : v);
  SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].appendRow(
    [new Date(), d.name, d.phone, d.surgery, d.city, d.hospital, d.date].map((v) =>
      typeof v === "string" ? safe(v) : v));
  return reply({ ok: true });
}

function reply(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
```

Any other service works too, as long as it accepts a JSON POST and replies `{"ok": true}`.

The sheet holds patient health details, so share it only with people who handle enquiries.
