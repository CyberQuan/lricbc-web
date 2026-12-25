# LRICBC 網站：協作者上手指南

這是小石城以馬內利華人浸信會網站 [lricbc.org](https://lricbc.org) 的程式碼。
網站使用 Next.js 16、React 19 和 Tailwind CSS 4，部署在 Google Cloud Run。

> 本倉庫是公開的。請勿提交密碼、密鑰、會友個人資料或不宜公開的照片。

## 1. 開始之前

- 安裝 [Node.js](https://nodejs.org/) 20.9 或以上版本，以及 [Git](https://git-scm.com/)
- 註冊 GitHub 帳號，把帳號名稱發給維護者，並接受協作邀請
- 安裝 Claude Code，用教會 Claude organization 的帳號登入

加入 Claude organization 不會自動獲得 GitHub 倉庫權限，兩者需要分別設定。

## 2. 在本機運行

```powershell
git clone https://github.com/seldas/lricbc-web.git
```

```powershell
cd lricbc-web
```

```powershell
npm ci
```

```powershell
Copy-Item .env.example .env
```

```powershell
npm run dev
```

然後打開 http://localhost:3000 。

修改頁面、樣式或翻譯，通常不需要任何正式環境的密鑰。
在 `.env` 裡自己編一個 `ADMIN_POST_KEY` 和 `GALLERY_ACCESS_PASSWORD` 即可。

以下功能需要額外設定，沒有設定時不能完整使用：

| 功能 | 需要什麼 |
|---|---|
| 聯絡表單發郵件 | SMTP 設定；測試時收件人請填自己的郵箱 |
| 主日簽到 | 測試用的 Google Sheet，以及 Google 本機登入（見 `src/lib/checkin/sheets.ts` 開頭） |
| 完整相冊和最新週報 | Google Cloud 權限；這些內容存在雲端，不全在 Git 裡（見 `docs/setup.md`） |

## 3. 專案結構

| 位置 | 內容 |
|---|---|
| `src/app/` | 頁面和 API |
| `src/components/` | 共用元件 |
| `src/lib/` | 資料讀取、簽到、相冊等邏輯 |
| `src/locales/` | 英文和中文翻譯 |
| `content/` | 週報、牧者的話、見證、特別活動 |
| `public/` | 圖片和公告 |
| `scripts/` | 郵件抓取和內容同步 |

- 新增介面文字時，`src/locales/en/` 和 `src/locales/zh-CN/` 都要更新。
- 內容檔案命名為 `YYYY-MM-DD-slug.md`，以 UTF-8 儲存。
- `content/` 被 Git 忽略，但部分舊檔案已在版本控制中。新增檔案若確實要提交，需用 `git add -f`。

## 4. 協作流程

每項工作使用自己的分支，不要直接推送到 `master`：

```powershell
git switch master
```

```powershell
git pull
```

```powershell
git switch -c your-name/short-description
```

提交前先檢查：

```powershell
npm run lint
```

```powershell
npm run build
```

推送分支後，在 GitHub 建立 Pull Request，請另一位同工看過再合併。

## 5. 使用 Claude Code

在 `lricbc-web` 資料夾打開 Claude Code。開始時可以說：

> 幫我在本機運行這個網站，然後修改……

- 每個人在自己的電腦上有各自的副本和對話，修改透過 GitHub 同步。
- Claude 會自動讀取 `CLAUDE.md`，並按需要查閱 `docs/` 裡的說明，不需要您另外指定。
- `.claude/` 裡只有 `skills/`（例如相冊同步）會共享，個人設定不會。
- 請勿把密碼或密鑰貼到對話裡，直接填在 `.env`。

## 6. 只由維護者執行

以下操作會影響正式網站，請先與維護者確認：

- `deploy.ps1`、`deploy.sh`：部署網站，並會用本機 `.env` 覆蓋正式網站的密鑰
- `sync-content.ps1`、`sync-content.sh`、`npm run sync-content`：發布內容
- `npm run fetch-updates`：讀取教會郵箱

需要正式環境的密鑰時，請透過密碼管理器傳遞，不要用郵件、聊天或 Git。

帳號與權限見 [docs/setup.md](./docs/setup.md)，部署見 [docs/deployment.md](./docs/deployment.md)，郵件更新見 [docs/weekly-update.md](./docs/weekly-update.md)。

有問題請聯絡 church@lricbc.org。
