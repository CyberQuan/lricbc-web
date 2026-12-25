# Import bulletin emails and publish

Turns the "Sunday bulletin" email in `church@lricbc.org` into two posts on `/updates`: the pastor's message and the worship program.

The bulletin is weekly, usually sent a few days before Sunday, with occasional corrections. Running this daily is safe because downloaded emails are skipped. Nothing is scheduled: someone starts it, for example by asking Claude to "process the pending emails".

Setup needed: `setup.md` steps 2 to 4.

## 1. Pull, then fetch

Pull production content first (`setup.md` step 3). Then:

```
npm run fetch-updates
```

It searches the last **7 days**. Use `npm run fetch-updates -- --days 30` for longer, or `-- --all` for everything. New emails are saved to `fetch_raw/pending/<gmail-id>.json`. IDs already in `pending/` or `processed/` are skipped.

The script exits 0 even on failure. Success ends with `Fetch complete.` or `No matching emails found.`; anything containing `Error in script` is a failure.

## 2. Read each pending email

Each file is a full Gmail API message. Bodies and attachments are base64url in nested `payload.parts[].body.data`. The bulletin is normally in `.docx` attachments; the `.pptx` is slides. To print the text, save this as a temporary `.mjs` file in the gitignored `fetch_raw/` folder and run it from the repo root with `node fetch_raw/read.mjs fetch_raw/pending/<id>.json`:

```js
import fs from 'node:fs';
import mammoth from 'mammoth';

const msg = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
for (const h of msg.payload.headers) {
  if (/^(date|from|subject)$/i.test(h.name)) console.log(`${h.name}: ${h.value}`);
}
async function walk(part) {
  const data = part.body?.data && Buffer.from(part.body.data, 'base64url');
  if (data && part.filename?.endsWith('.docx')) {
    console.log(`\n=== ${part.filename}\n${(await mammoth.extractRawText({ buffer: data })).value}`);
  } else if (data && part.mimeType === 'text/plain') {
    console.log(`\n=== body\n${data.toString('utf8')}`);
  } else if (part.filename) {
    console.log(`\n=== skipped: ${part.filename}`);
  }
  for (const child of part.parts ?? []) await walk(child);
}
await walk(msg.payload);
```

Delete the temporary script before publishing: the sync uploads everything in `fetch_raw/`.

## 3. Write the posts

Create in `content/updates/`:

- `YYYY-MM-DD-pastor-message-<gmail-id>.md`, only if the bulletin has a pastor's message
- `YYYY-MM-DD-worship-program-<gmail-id>.md`

The date is the **Sunday of the service**, taken from the bulletin, not the day the email was sent.

If files for that Sunday already exist, the new email is probably a correction or reply. Update the existing file; do not create a second post for the same Sunday.

Front matter, all fields required:

```yaml
---
publishedAt: "2026-12-13"
category: "pastor"            # "sermon" for a worship program
title_en: "..."
title_zh: "..."
subtitle_en: "Pastor's Message - December 13, 2026"   # or "Worship Program - ..."
subtitle_zh: "牧者之言 - 2026年12月13日"                # or "主日崇拜程序 - ..."
excerpt_en: "One or two sentences."
excerpt_zh: "一两句话。"
---
```

Quote every value. Escape double quotes inside values, or YAML parsing breaks the updates page.

Body:

- **Pastor's message:** full English, then a line with only `---zh---`, then full Chinese. Translate whichever language is missing.
- **Worship program:** one bilingual body with no `---zh---`. Use the latest existing worship program as the template for section order, headings and formatting.
- Chinese is Simplified. Keep the source's meaning and names. Do not invent missing details, names or verses; ask the user.
- Posts are public. Personal email addresses are masked by the site, but phone numbers are not. Leave out private details such as health or family matters in prayer requests, and ask the user when unsure.

## 4. Review

Run `npm run dev`, then check `/updates` and each new post in both languages. Show the user the titles, dates and anything uncertain, and get approval to publish.

Then move the finished JSON files from `fetch_raw/pending/` to `fetch_raw/processed/`.

## 5. Publish

```
./sync-content.ps1     # Windows
./sync-content.sh      # macOS, Linux
```

This uploads `content/`, `fetch_raw/`, and `public/announcements`, `public/gallery`, `public/logo`. No deploy is needed. Check the output for errors, since later steps continue after one fails, then open the new post on https://www.lricbc.org/updates.

To publish a single file without touching anything else:

```
gcloud storage cp content/updates/FILE.md gs://lricbc-web-storage/content/updates/FILE.md
```

To remove or rename a published post, also delete the old object with `gcloud storage rm`, after the user approves. The sync never deletes.

## Troubleshooting

| Symptom | Cause |
|---|---|
| `Missing required env vars` | Gmail values not in `.env` |
| `invalid_grant` | Refresh token revoked: `setup.md` step 4 |
| `No matching emails found` | Try `--days 30`. The subject must contain "bulletin", "newsletter" or "主日崇拜" |
| Email found but not downloaded | Its ID is already in `pending/` or `processed/` |
| Post shows its filename as the title | Front matter missing or invalid |
