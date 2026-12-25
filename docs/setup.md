# Setup and access

Most code work needs only step 1. Do later steps only when the task requires them.

## 1. Run locally (no Google access)

Needs Node.js 20.9+ and Git.

```
git clone https://github.com/seldas/lricbc-web.git
cd lricbc-web
npm ci
```

Copy `.env.example` to `.env`. Have the user choose any local values for `ADMIN_POST_KEY` and `GALLERY_ACCESS_PASSWORD`. Then `npm run dev`.

Expected gaps: recent weekly updates are missing, and the gallery shows sample entries without photos. Neither is a bug.

## 2. Google Cloud access

| Item | Value |
|---|---|
| Project | `lricbc-web` |
| Region | `us-central1` |
| Cloud Run service | `lricbc-web` |
| Bucket | `lricbc-web-storage` |

Each developer uses **their own Google account**. Do not share the owner account's password. The project owner grants access in the Cloud Console (IAM):

| Need | Role |
|---|---|
| Read and publish content | Storage Object Admin, on the bucket only |
| Deploy from source | Cloud Run Source Developer, Service Usage Consumer, and Service Account User on the service account the service runs as |
| Read logs | Logs Viewer |

These are Google's documented roles for source deploys; they have not yet been tried with a second account on this project. If a command returns `PERMISSION_DENIED`, report the exact permission named in the error to the owner instead of requesting Owner or Editor.

Install the [Google Cloud CLI](https://cloud.google.com/sdk/docs/install). The user signs in, in their own terminal:

```
gcloud auth login
gcloud config set project lricbc-web
```

Check access:

```
gcloud run services describe lricbc-web --region us-central1 --format="value(status.url)"
gcloud storage ls gs://lricbc-web-storage/
```

On Windows, if `gcloud` is not on PATH, it is usually at `%LOCALAPPDATA%\Google\Cloud SDK\google-cloud-sdk\bin\gcloud.cmd`.

## 3. Pull production content

Do this on a new machine, and again before every editing session. It overwrites local copies of the same files, so publish or set aside local edits first.

```
gcloud storage rsync gs://lricbc-web-storage/content ./content --recursive
gcloud storage rsync gs://lricbc-web-storage/public/announcements ./public/announcements --recursive
gcloud storage cp gs://lricbc-web-storage/public/gallery/metadata.json ./public/gallery/metadata.json
```

`metadata.json` holds real album links and is gitignored. Keep it that way.

Only for importing emails, also create `fetch_raw/processed` and pull it, so old emails are not imported again:

```
gcloud storage rsync gs://lricbc-web-storage/fetch_raw/processed ./fetch_raw/processed --recursive
```

Do not pull `fetch_raw/pending`: the sync never deletes, so the bucket copy keeps emails that were already processed. `fetch_raw/` contains raw church email. Never commit it.

## 4. Gmail access (weekly import only)

The import reads `church@lricbc.org` with read-only access. It needs three values in `.env`: `GMAIL_CLIENT_ID`, `GMAIL_CLIENT_SECRET`, `GMAIL_REFRESH_TOKEN`.

- Usual way: the maintainer shares them through a password manager and the user pastes them into `.env`.
- To create a new refresh token, someone who can sign in as `church@lricbc.org` runs `npm run gmail-auth` **in their own terminal**, not through Claude, because it prints the token. They paste it into `.env`.
- The OAuth client must be type "Web application" with redirect URI `http://localhost:3001/oauth2callback`, and the Gmail API must be enabled.

`invalid_grant` means the refresh token was revoked or expired: run `gmail-auth` again.

## 5. Publishing credentials

With step 2 done, `sync-content.ps1` and `sync-content.sh` use the developer's own `gcloud` sign-in and need no secret. Prefer them.

`npm run sync-content` does the same job without `gcloud`, using `GCS_REFRESH_TOKEN` from `npm run gcs-auth`. That token belongs to the project owner account and also prints to the terminal. Only the maintainer should use it.

## 6. Optional features locally

- **Contact form:** `EMAIL_SMTP_*`. Set `CONTACT_EMAIL_RECIPIENTS` and `CONTACT_EMAIL_CC` to the developer's own address. If those two lines are removed, mail goes to the church and the pastor. Messages are emailed, never stored.
- **Check-in:** set `CHECKIN_SHEET_ID` to a test sheet the developer owns, then:

  ```
  gcloud auth application-default login --scopes=https://www.googleapis.com/auth/spreadsheets,https://www.googleapis.com/auth/cloud-platform
  ```

  The app creates the tabs and headers. Do not use the production sheet: it holds members' names and phone numbers.
