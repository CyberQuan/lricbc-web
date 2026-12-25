# Other content

All of this lives in the bucket and is published by the content sync (`weekly-update.md`, "Publish"). Pull before editing. Use a recent file of the same type as the template.

`content/` is gitignored. To also keep a file in Git: `git add -f <file>`.

## Special events: `content/special-events/YYYY-MM-DD-slug.md`

Shown at `/special-event`. `is_active: true` makes it the featured event. `stay-tuned.md` is the fallback when nothing is active; do not delete it.

An optional `homepage:` block replaces the homepage's first screen between two dates, inclusive, in church time. It switches back by itself, and the event stops being active after `end`. Both dates are required.

```yaml
homepage:
  start: "2026-12-24"
  end: "2026-12-31"
  poster: "/announcements/2026-12-31-new-years-eve-dumpling-night.jpg"
  title_en: "..."
  title_zh: "..."
  when_en: "Thursday, December 31, 5:00 PM"
  when_zh: "12月31日（周四）下午5:00"
  background: "#8E1C1C"
  text: "#FFF5E1"
  accent: "#F6D288"
```

Full example: `content/special-events/2026-12-31-new-years-eve-dumpling-night.md`.

## Announcements and images

Images go in `public/announcements/` and are used as `/announcements/<file>`. Browsers may cache them for a year, so give a changed image a new filename.

`/admin/post` creates and deletes announcements and `/admin/gallery` adds albums, using the admin key. They write **directly to the bucket**, so those changes are not on anyone's machine until pulled.

## Outreach and testimonies

`content/outreach/` and `content/testimonies/`. The testimony process is in `src/app/NOTES.md`. Testimony attachments in `public/cloud-storage/testimonies/` are not part of the content sync; they need a code deploy.

## Gallery

`public/gallery/metadata.json` lists the albums. The site loads preview photos from each shared Google Photos album and asks for the gallery password before revealing the album link.

- The file contains real links and is gitignored. `metadata.sample.json` is the public fallback and must never contain real links.
- An album showing only the church logo usually means its link is not shared publicly.
- To find and add new albums, use the `update-gallery` skill.

## Check-in

`/checkin` stores households, members and check-ins in one Google Sheet, which the Cloud Run service account edits. Admins may edit rows but must not rename or reorder the columns. Category ids in `src/lib/checkin/categories.ts` are stored in the sheet; change labels, not ids.

The sheet contains names and phone numbers. Do not copy its data or its ID into the repo, logs or chat.
