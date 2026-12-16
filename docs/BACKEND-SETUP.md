# Backend setup (one-time)

How it works: form → `POST /api/apply` (Vercel) → CV saved in **Cloudflare R2** (private) →
row added to the **Google Sheet** via Apps Script, with an **"Åbn CV"** link →
`/api/cv?k=…&s=…` checks the signature and opens the CV (5-minute download link).

## 1. Cloudflare R2
1. Cloudflare dashboard → **R2 Object Storage** → enable R2 (asks for a payment card; free tier: 10 GB).
2. **Create bucket** → name `powermatch-cvs`. Location: choose **EU jurisdiction** if you want CVs
   guaranteed in the EU (then also set `R2_ENDPOINT`, see `.env.example`). Keep public access **off**.
3. R2 overview → **Account ID** (right side) → this is `R2_ACCOUNT_ID`.
4. R2 → **Manage API tokens** → **Create API token** → permission **Object Read & Write**,
   apply to **this bucket only** → copy **Access Key ID** and **Secret Access Key** (shown once).

## 2. Google Sheet + Apps Script
1. In the Google account that should own the data (company account preferred): upload
   `backend/sheet-template/PowerMatch-Ansoegninger-template.xlsx` to Google Drive → right-click →
   **Open with → Google Sheets** → **File → Save as Google Sheets**. (Same 7 tabs/colours as the old
   workbook. Any blank sheet also works: the script creates missing inbox tabs itself.)
2. **Extensions → Apps Script**. Delete the sample code, paste all of `backend/apps-script/Code.gs`, save.
3. **Project Settings** (gear) → **Script properties** → **Add** → property `SECRET`, value = a long
   random string (`openssl rand -base64 32`). Keep it: it's also `APPS_SCRIPT_SECRET`.
4. **Deploy → New deployment** → type **Web app** → Execute as **Me**, Who has access **Anyone** →
   **Deploy** → authorize → copy the **Web app URL** (`https://script.google.com/macros/s/…/exec`)
   → this is `APPS_SCRIPT_URL`. ("Anyone" is required for the server to call it; the SECRET blocks others.)
5. Open the URL in a browser: it should show `{"ok":true,"service":"powermatch-applications"}`.
6. Share the sheet with the HR people who should see applications.
   Routing: site `sales` → tab "Ansøgninger", `remote-sales` → "Remote Salg", `remote-screening` →
   "Remote Screening" (created with the old styling if missing).
   Rows are written by header name: HR may reorder columns or add their own (Status, notes), but
   must not rename these headers: Tidspunkt, Navn, Email, Telefon, Alder, Erfaring salg (år),
   CV (Supabase path), LinkedIn, Kilde.
   If you later change the script: **Deploy → Manage deployments → edit → New version** (URL stays the same).

## 3. Vercel environment variables
Team project → **Settings → Environment Variables** → add (Production + Preview):
`R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET`, (`R2_ENDPOINT` if EU),
`CV_LINK_SECRET` (`openssl rand -base64 48`), `APPS_SCRIPT_URL`, `APPS_SCRIPT_SECRET`,
`SITE_URL` (`https://external.powermatch.dk` once the domain is live). Then **redeploy**.
For local dev put the same values in `.env.local` (git-ignored) and restart `npm run dev`.

## 4. Test
Submit the form with a small PDF → a row appears in the sheet → click **Åbn CV** → the PDF opens.

## Notes
- Rotating `CV_LINK_SECRET` invalidates every existing "Åbn CV" link (use only if links leaked).
- Anyone who has an "Åbn CV" link can open that CV (by design: secret signed links). Share the
  sheet only with HR.
- GDPR: decide a retention period; delete old CVs in R2 (an R2 lifecycle rule can auto-delete
  after N days) and the matching sheet rows.
