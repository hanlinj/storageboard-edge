# Storage KanBan — Claude Code Instructions

## Project Overview

Chrome Extension (Manifest V3) — a full-featured Kanban board for shift-worker team task communication. Users open it as a full Chrome tab from the popup. All data is stored locally; no backend.

---

## File Structure

```
manifest.json          MV3 manifest — permissions: storage, alarms, notifications
popup.html             Small 240px popup — single button that opens kanban.html in a new tab
background.js          Service worker — handles chrome.alarms + chrome.notifications
kanban.html            Full-page app shell — loads css/styles.css, js/icons.js, and js/app.js
css/styles.css         All styles — CSS variables for light/dark, no external CSS dependencies
js/app.js              Complete application logic (~3600+ lines, single file, no build step)
js/icons.js            Bundled Lucide SVG icon library — ~120 icons as JS string constants
js/xlsx.min.js         SheetJS library (~882KB) — parses .xlsx files in-browser, no CDN dependency
icons/                 icon-16.png, icon-48.png, icon-128.png — blue kanban icon
```

### Store / dev-only files (do not include in extension zip)
```
screenshots/           HTML mockups for generating store screenshots
store-assets/          Generated PNGs: 4 screenshots (1280x800), promo tiles (440x280, 1400x560)
make-icons.ps1         PowerShell script that generated the icon PNGs
make-store-assets.ps1  PowerShell script that generated store assets via headless Chrome + System.Drawing
fix-assets.ps1         Patch script for store asset fixes
generate-icons.html    Browser-based icon generator (canvas)
privacy-policy.html    Privacy policy — must be hosted externally, not bundled
test-standalone.html   Dev testing file
storage-kanban-plugin-description.txt  Original design brief
```

---

## Architecture

- **No build step, no dependencies.** Pure vanilla JS + HTML + CSS. Do not introduce npm, bundlers, or frameworks.
- **Single JS file.** All app logic lives in `js/app.js`. Do not split into modules.
- **State object `S`** is the single source of truth, loaded from `chrome.storage.local` on init and saved after every mutation via `saveData()`.
- **`localStorage`** holds two ephemeral keys only:
  - `kb_currentUserId` — active user selection
  - `kb_notesViewed` — map of `{ taskId: timestamp }` for unread note tracking
- **`background.js`** is a service worker — it only handles alarms and notifications. It has no direct DOM access. Communication from `app.js` is via `chrome.runtime.sendMessage`.

---

## Data Model

```js
S = {
  settings: {
    companyName: string,
    logo: string | null,          // base64 data URL — company logo in header
    background: string | null,    // base64 data URL — board background image (compressed JPEG)
    timezone: string,             // IANA timezone
    theme: 'light' | 'dark',
    taskIcons: string[],          // icon-name array (e.g. 'wrench', 'home') — NOT emoji
    colIcons:  string[],          // icon-name array
    tags:  [{ id, name, color }],
    users: [{ id, name, color }],
  },
  boards: [{
    id: string,
    name: string,
    columns: [{
      id: string,
      name: string,
      icon: string,               // icon-name string (e.g. 'home') — NOT emoji
      tasks: [Task]
    }]
  }],
  currentBoardId: string,
  nextTaskNum: number,
  log: [LogEntry],
}

Task = {
  id: string,
  icon: string,                   // icon-name string (e.g. 'wrench') — NOT emoji
  title: string,
  priority: 'urgent'|'high'|'med'|'low'|'whenever',
  unitNumber: string,             // e.g. "#0506"
  tagId: string | null,
  dueDate: string | null,         // ISO date "YYYY-MM-DD"
  alarm: boolean,
  description: {
    html: string,                 // rich text from contenteditable
    checklist: [{ id, text, checked }]
  },
  userId: string,
  notes: [{ id, text, timestamp, userId }],
  createdAt: string,              // ISO datetime
}

LogEntry = {
  id: string,
  action: 'completed' | 'deleted',
  task: Task,                     // deep snapshot of task at time of action
  boardName: string,
  colName: string,
  completedAt: string | null,     // ISO datetime
  deletedAt: string | null,       // ISO datetime
}
```

---

## Key Functions in app.js

| Function | Purpose |
|---|---|
| `init()` | Entry point — loads data, applies theme + background, renders |
| `renderBoard()` | Renders all columns for the current board |
| `renderColumn(col)` | Builds a column element including drag-drop listeners |
| `renderTaskCard(task, colId)` | Builds a task card element including drag listeners |
| `buildExpandedContent(task, colId)` | Returns HTML string for the expanded task view |
| `saveData()` | Persists `S` to chrome.storage.local — call after every mutation |
| `moveTask(taskId, toColId, toIndex?)` | Moves a task between columns at an optional position |
| `reorderTask(taskId, colId, toIndex)` | Reorders a task within the same column |
| `openTaskModal(colId, task?)` | Opens create/edit modal |
| `saveTask(colId, task?)` | Reads modal form, creates or updates task, calls saveData() |
| `scheduleAlarm(task)` | Sends SCHEDULE_ALARM message to background.js |
| `countUnreadNotes(task)` | Returns count of notes newer than last-viewed timestamp |
| `currentBoard()` | Returns the active board object from S |
| `uid()` | Generates a random unique ID |
| `logTask(task, colId, action)` | Snapshots a task into `S.log` before removal |
| `completeTask(taskId)` | Logs task as 'completed' and removes from board |
| `exportData()` | Downloads `S` as a dated JSON file |
| `importData(file)` | Reads a JSON backup, replaces `S`, re-renders |
| `applyBackground(dataUrl)` | Sets/clears the board background image on `#board-area` |
| `compressImage(file, maxPx, quality, cb)` | Resizes + JPEG-compresses an image via canvas before storing |
| `openLog()` / `closeLog()` / `renderLog()` | Task log panel — shows completed/deleted history |
| `initReportDropZone()` | Wires drag-and-drop on `#report-drop-zone` and `#audit-drop-zone` — called in `init()` |
| `detectReportType(filename)` | Returns `'available'` or `'audit'` based on filename, else `null` |
| `processAvailableReport(workbook, filename)` | Parses Spaces sheet — filters by Status="Available", extracts date from filename; returns `{ rows, date, totalCount, logo, companyName }` |
| `generateAvailableReportHtml(data)` | Returns print-ready HTML — header with logo + company name + "Available Units" + date, size chips (horizontal flex, sorted by sq ft), detail table |
| `processAuditReport(workbook, filename)` | Parses audit sheet — extracts all unit rows, counts per status, extracts date from filename; returns `{ cols, statusCounts, date, logo, companyName }` |
| `generateAuditReportHtml(data)` | Returns portrait print-ready HTML — header with logo + company name + "Daily Audit Report" + date, status chips row, 3-column unit grid |
| `openPrintView(html)` | Opens a Blob URL in a new tab (avoids extension CSP); auto-triggers print dialog |
| `openFindBusinessModal()` / `closeFindBusinessModal()` | Opens/closes the Find Business modal |
| `renderFindBizBody()` | Renders search form inside the Find Business modal |
| `runFindBusinessSearch()` | Reads form inputs, calls RapidAPI search endpoint, renders results |
| `renderFindBizResults(container, businesses)` | Renders business result cards; Select saves `business_id` and closes modal |
| `makeFindBizPlaceholder()` | Returns a 🏢 placeholder div when a business has no photo |
| `renderIcon(name, size?)` | Returns an SVG string for the named Lucide icon; falls back to text span if icon not found |
| `migrateIconValue(val)` | Converts emoji or unknown string to an icon-name; used during data migration |
| `migrateIconsInData(data)` | Runs on every `init()` load — converts all emoji icon fields in settings, columns, tasks, and log to icon names |
| `openIconPicker(currentIcon, onSelect)` | Searchable, categorized icon picker modal; calls `onSelect(iconName)` on selection |

---

## Design System

**Fonts:** Poppins (primary UI), Roboto (monospace/unit numbers) — loaded from Google Fonts CDN.

**CSS variables** (defined in `:root` and `[data-theme="dark"]`):

| Var | Light | Dark |
|---|---|---|
| `--bg` | `#F0F2F5` | `#0D1117` |
| `--surface` | `#FFFFFF` | `#161B22` |
| `--surface-2` | `#F8F9FA` | `#1C2331` |
| `--col-bg` | `#E8EAED` | `#1A2233` |
| `--headline` | `#111827` | `#F0F6FC` |
| `--text` | `#374151` | `#C9D1D9` |
| `--subtext` | `#6B7280` | `#8B949E` |
| `--border` | `#D1D5DB` | `#30363D` |
| `--accent` | `#3B82F6` | `#58A6FF` |

**Priority colors** (theme-independent, set as `--pri` on `.task-card`):

| Priority | Color |
|---|---|
| urgent | `#EF4444` |
| high | `#F97316` |
| med | `#EAB308` |
| low | `#22C55E` |
| whenever | `#94A3B8` |

Priority renders as a 4px left border on task cards via `border-left: 4px solid var(--pri)`.

---

## Drag and Drop

Implemented with the HTML5 Drag and Drop API.

- `draggable="true"` is set on `.task-main` (not the whole card, so expanded content stays interactive)
- `dragstart` encodes `{ taskId, fromColId }` into `dataTransfer`
- Column elements listen for `dragover` / `dragleave` / `drop`
- **Same-column drop** calls `reorderTask(taskId, col.id, index)` — inserts at cursor position
- **Cross-column drop** calls `moveTask(taskId, col.id, index)` — inserts at cursor position
- A `.drop-indicator` line shows the insertion point during drag
- CSS classes: `.dragging` on the card being dragged, `.drag-over` on the target column
- **Settings column reorder:** each column row in Settings has a `⠿` drag handle; dropping reorders `board.columns` and re-renders the board immediately

---

## Task Log

- Every task deletion and completion is recorded as a `LogEntry` in `S.log`
- `logTask(task, colId, action)` deep-clones the task before it is removed — call it before any splice
- The **✅ Complete** button in the expanded task view calls `completeTask()` — confirms, logs, removes
- **🗑 Delete** always logs before removing
- The log panel (🗂 header button) supports filter by All / Completed / Deleted, per-entry removal, and Clear All
- Log panel is 520px wide (overrides the base `.panel` 420px)

---

## Export / Import

- **Export** serializes `S` to a dated JSON file via `Blob` + `URL.createObjectURL` — no new permissions
- **Import** reads a JSON file via `FileReader`, validates `settings` and `boards` keys exist, confirms before overwriting, then calls `applyTheme`, `applyBackground`, `renderBoard`, `renderSettingsBody`
- Both available in Settings → Import / Export section

---

## Board Background Image

- Stored as `S.settings.background` (base64 JPEG data URL)
- `compressImage()` resizes to max 1920px and compresses at 82% JPEG quality before storing (~200–400KB typical)
- `applyBackground()` sets `background-image`, `background-size: cover`, `background-position: center`, `background-attachment: fixed` on `#board-area`
- When a background is set, columns get `rgba` backgrounds + `backdrop-filter: blur(2px)` for readability
- Managed in Settings → Display → Board Background (upload, preview thumbnail, remove)

---

## Alarm Flow

1. User sets a due date and enables the alarm toggle in the task modal
2. `saveTask()` calls `scheduleAlarm(task)` after saving
3. `scheduleAlarm()` sends `{ type: 'SCHEDULE_ALARM', taskId, dueDate, alarmOn }` to `background.js`
4. `background.js` calls `chrome.alarms.create('kb-task-{id}', { when: dueMs })` where `dueMs` is the due date at **9:00 AM**
5. When the alarm fires, `background.js` reads the task from storage and calls `chrome.notifications.create()`
6. The 🔔 icon on the task card is a visual indicator only — it reflects `task.alarm === true && task.dueDate !== null`

---

## Constraints and Gotchas

- **Max 5 columns per board** — enforced in the settings UI. Do not remove this limit without updating the layout (columns are 290px wide, centered flex).
- **No `chrome.*` APIs in `kanban.html` script tags or inline JS** — only in `app.js` and `background.js`.
- **`saveData()` must be called after every mutation** — forgetting it causes data loss on reload.
- **Rich text description** uses `contenteditable` + `document.execCommand` (deprecated but works in Chrome extensions). Do not replace with a library.
- **Checklist items** are stored as a separate structured array (`task.description.checklist`) — they are NOT embedded in the HTML string. The HTML and checklist are rendered separately.
- **Theme is applied** by setting `data-theme` on `<html>` — never toggle classes.
- **`expandedTasks`** is an in-memory `Set` of task IDs. It is intentionally not persisted — expanded state resets on reload.
- **Columns grow with content** — `.col-tasks` has no `max-height`; the page scrolls, not individual columns. Do not re-add `overflow-y: auto` or `max-height` to `.col-tasks`.
- **`logTask()` must be called before splicing** the task out of `board.columns` — it needs the task object and `colId` to still be valid.
- **Background image compression** — always pass uploads through `compressImage()` before storing. Raw images can exceed the 10MB `chrome.storage.local` quota.
- **Inline scripts in print views** — do NOT use `document.write()` into a blank `window.open('')` tab; the extension CSP blocks inline scripts. Always use `Blob` + `URL.createObjectURL` so the page has its own origin and CSP doesn't apply.
- **Report row filtering** — `processAvailableReport` includes only rows where `Space Status Live` contains "available" (case-insensitive). This naturally excludes header, empty, and summary/totals rows without fragile numeric heuristics. Do not revert to column-pattern detection.
- **Icon names, not emoji** — all icon fields in `S` (task.icon, col.icon, taskIcons, colIcons) store Lucide icon-name strings like `'wrench'`, never emoji. `migrateIconsInData()` runs on every load to convert legacy emoji. Do not store emoji strings in icon fields.
- **`js/icons.js` must load before `app.js`** — `renderIcon()` depends on `ICONS`, `ICON_CATEGORIES`, and `EMOJI_TO_ICON` from that file.
- **`openIconPicker` reuses `#find-biz-modal`** — it temporarily replaces the modal title and body to show the icon grid, then restores it on close. Do not remove the `#find-biz-modal` element from the HTML.

---

## Packaging

The extension zip must include exactly:
```
manifest.json  popup.html  kanban.html  background.js  css/  js/  icons/
```

The `js/` folder must contain: `app.js`, `icons.js`, `xlsx.min.js`.

To rebuild the zip (PowerShell) — update version number as needed:
```powershell
Compress-Archive -Force -Path manifest.json,popup.html,kanban.html,background.js,css,js,icons -DestinationPath storage-kanban-2.5.zip
```

Exclude: `screenshots/`, `store-assets/`, `privacy-policy.html`, `*.ps1`, `test-standalone.html`, `generate-icons.html`, `*.txt`, `*.zip`

Current version: **2.5**

---

## Report Drop Zones (v2.3+)

Two pill-shaped drop zones sit in the header between the user selector and log button. Both accept `.xlsx` files and open a print-ready HTML report in a new tab via Blob URL (avoids extension CSP).

**Drop zone IDs:** `#report-drop-zone` (Available) · `#audit-drop-zone` (Audit)

**UI states (both zones):** idle (dashed border), `.drag-over` (accent highlight), `.processing` (spinner), `.page-drag-active` (pulse when any file hovers the window).

**Supported reports:**
| Report | Drop Zone | Detection | Sheet |
|---|---|---|---|
| Daily Available Report | `#report-drop-zone` | filename contains "Daily Available Report" | `Spaces` |
| Daily Audit Report | `#audit-drop-zone` | filename contains "Daily Audit Report" | first/only sheet |

**Shared data flow:**
1. File dropped → `FileReader.readAsArrayBuffer()` → `XLSX.read()` (SheetJS)
2. `detectReportType(filename)` returns `'available'` or `'audit'`
3. Report-specific processor runs (see below)
4. `openPrintView(html)` opens as a Blob URL in a new tab → `window.print()` fires automatically

---

### Daily Available Report

**Processor:** `processAvailableReport(workbook, filename)`
- Parses `Spaces` sheet; includes only rows where `Space Status Live` contains "available" (case-insensitive)
- Date extracted from filename (`YYYY-MM-DD` pattern); falls back to today's date
- Returns `{ rows, date, totalCount, logo, companyName }` — logo and companyName pulled from `S.settings`

**Generator:** `generateAvailableReportHtml(data)`

**Print HTML structure:**
- Header: logo (left) + company name + `Available Units — MM/DD/YYYY`
- Size chips (horizontal flex, wrapping) — each chip shows count (large, bold) + size label; sorted smallest → largest sq ft by W×H
- Horizontal rule
- Detail table: Unit | Size | Price | Status | Type (bold `3px solid #111` column dividers between all `<td>` cells)
- Footer: `Total Available: N`
- `@page size: landscape` for print

---

### Daily Audit Report

**Processor:** `processAuditReport(workbook, filename)`
- Parses first sheet; extracts all unit rows
- Counts units per status into `statusCounts`
- Date extracted from filename (`YYYY-MM-DD` pattern); falls back to today's date
- Returns `{ cols, statusCounts, date, logo, companyName }` — logo and companyName pulled from `S.settings`

**Generator:** `generateAuditReportHtml(data)`

**Print HTML structure:**
- Header: logo (left) + company name + `Daily Audit Report — MM/DD/YYYY`; padding below header above chips
- Status chips row (horizontal flex, wrapping) — each chip shows count (large, bold) + status label in uppercase; order: Available, Overlocked, Deactivated, To Clean, Reserved, To Overlock, Inactive, then any unknowns
- 3-column unit grid — each column is a `<table>` with bold `3px solid #111` left border dividers
- Column headers: Unit | Size | Status; status text is color-coded
- `@page size: portrait` for print; tighter spacing throughout

**Packaging note:** `js/xlsx.min.js` must be included in the extension zip.

---

## Freemium Model (v1.7+)

The extension uses a freemium model. Free users get limited features; paying customers unlock Pro by entering a Payhip license key in Settings → License.

### Free vs Pro Feature Matrix

| Feature | Free | Pro |
|---|---|---|
| Boards | 1 | Unlimited |
| Users | 2 max | Unlimited |
| Task icon picker | First 5 only (rest greyed) | All icons |
| Alarms | Locked | ✅ |
| Company logo upload | Locked | ✅ |
| Board background image | Locked | ✅ |
| Google Business Profile — Find Business | Locked | ✅ |
| UI Themes (Material, Flat, Fluent, Soft UI, Vaporwave) | Default only | All 6 themes |

### Key Implementation Details

- `isPro()` — returns `true` when `S.settings.license.status === 'active'`
- `PAYHIP_SECRET` — embed Payhip product secret key before shipping
- `PRO_ICON_LIMIT = 5` — icons at index ≥ 5 get `.icon-opt.locked` (greyed, non-interactive) for free users
- `activateLicense(key)` — calls Payhip API, updates `S.settings.license`, persists via `saveData()`
- License state is stored in `S.settings.license: { key, status, email, activatedAt }`
- Migration in `init()` ensures `license` field exists on pre-1.7 installs
- `applyUiTheme(themeId)` — sets `data-ui-theme` attribute on `<html>`; called in `init()` alongside `applyTheme()`

---

## UI Theme System (v2.4+)

Themes are complete skins: CSS variable overrides + a bundled icon pack applied together. Pro-only except Default.

### Theme IDs and bundles

| ID | Name | Shape | Shadow | Accent | Icon Pack flavour |
|---|---|---|---|---|---|
| `default` | Default | `10px` | Soft | `#3B82F6` | Storage / self-storage |
| `material` | Material | `4px` | Deep layered | `#1976D2` | Office / admin |
| `flat` | Flat | `2px` | None | `#0EA5E9` | Productivity / general |
| `fluent` | Fluent | `8px` | Diffuse | `#0078D4` | Enterprise / corporate |
| `neumorphic` | Soft UI | `14px` | Inset/outset dual | `#4A90D9` | Nature / lifestyle |
| `brutalist` | Vaporwave | `0px` | Offset solid | `#01CDFE` | Tech / gaming / retro |

### Key implementation details

- `UI_THEMES` — array of theme objects, each with `{ id, name, desc, swatches, taskIcons, colIcons }`
- `S.settings.uiTheme` — stored theme ID; migrated to `'default'` on pre-2.4 installs
- Selecting a theme writes `uiTheme`, replaces `taskIcons` + `colIcons`, saves, calls `applyUiTheme()`
- Existing tasks keep their stored emoji — icon pack only affects the picker for new tasks
- `data-ui-theme` on `<html>` controls all CSS overrides; cascades on top of `data-theme` (light/dark)
- Vaporwave overrides `--headline`, `--text`, `--subtext`, `--bg`, `--surface` — light/dark toggle has no visible effect in this theme
- Neumorphic requires matching `--bg === --surface` and uses `--neu-dark` / `--neu-light` CSS custom properties for shadow color calculation
- Fluent applies `backdrop-filter: blur(28px) saturate(180%)` to `#app-header`, `.panel`, and `.modal`
- Flat sets `--shadow: none` and suppresses hover `transform` on task cards

### Settings UI

- Located in Settings → Display, between the light/dark toggle and Timezone
- A 3×2 CSS grid of `.ui-theme-card` elements
- Free users: non-Default cards show `.locked-card` (dimmed) and trigger `showProGate()` on click
- Active card gets `.active` class (accent border + glow ring)
- `color-mix()` used for the glow ring — Chrome 111+ (fine for a Chrome Extension)

---

## SVG Icon System (v2.5+)

All icons in the app are Lucide SVG icons bundled in `js/icons.js` (MIT license, no CDN). Icon fields in `S` store icon-name strings, never emoji.

### js/icons.js exports (globals)

| Name | Purpose |
|---|---|
| `ICONS` | Object mapping icon-name → inner SVG path content for 24×24 viewBox |
| `ICON_CATEGORIES` | Array of `{ label, icons[] }` — 12 categories used by the icon picker UI |
| `EMOJI_TO_ICON` | Migration map — ~100 emoji → icon-name for converting legacy data |

### renderIcon(name, size = 18)

Returns a full `<svg>` string. If `name` is not found in `ICONS`, returns a `<span>` fallback. Always use `renderIcon()` — never embed `<svg>` directly into templates.

### Icon picker (`openIconPicker`)

- Reuses `#find-biz-modal` to display a searchable, categorized grid
- Search filters across all icons by name
- Categories from `ICON_CATEGORIES` are collapsible sections
- Calls `onSelect(iconName)` callback and closes; restores the modal for Find Business

### Settings — Icon Management

- **Task icons:** shows active icon grid (click to remove) + collapsible library browser by category
- **Column icons:** each column row has an icon button that opens the picker; changing saves immediately
- **Task modal:** icon picker shows `S.settings.taskIcons` — first 5 available to free users, rest greyed

### Data migration

`migrateIconsInData(data)` runs on every `init()` load:
1. Converts `settings.taskIcons` and `settings.colIcons` arrays
2. Converts all `col.icon` and `task.icon` fields in every board
3. Converts `task.icon` in all log entries
4. Falls back to `'circle'` for any unrecognized value

---

## Google Business Profile (v2.3+)

The GBP widget displays live ratings, hours, and review data in a side panel (⭐ header button). Business data is fetched from RapidAPI and cached in `chrome.storage.local` for 12 hours.

### Settings — Google Business Profile

- When `S.settings.gbpBusinessId` is **empty**: shows a description + **🔍 Find Business** button (Pro only — shows pro gate for free users)
- When `gbpBusinessId` is **set**: shows the raw ID in a monospace input with **Save** and **Clear** buttons

### Find Business Modal (v2.4+)

- **HTML element:** `#find-biz-modal` / `#find-biz-overlay` in `kanban.html`
- **Trigger:** Pro users only — free users see pro gate instead
- **Form fields:** Business Name (pre-filled from `S.settings.companyName`), City, State
- **API:** `GET https://local-business-data.p.rapidapi.com/search` — key stored in `GBP_API_KEY` constant
- **Results:** Up to 5 business cards showing photo, name, type, address, rating, opening status, phone
- **Select:** saves `biz.business_id` to `S.settings.gbpBusinessId`, wipes `gbpCache`, calls `initGbp()`, closes modal, re-renders settings

### API Key Note

`GBP_API_KEY` is embedded in `app.js` as a plain-text constant — it is visible to anyone who unpacks the extension zip. There is no way to fully hide it in a client-side-only extension. Mitigate by setting a monthly call cap in the RapidAPI dashboard. The 12-hour cache keeps real-world usage low (~60 calls/month per active user).

### Key Constants / State

| Name | Purpose |
|---|---|
| `GBP_API_KEY` | RapidAPI key for `local-business-data.p.rapidapi.com` |
| `GBP_CACHE_TTL` | 12 hours in ms — cache lifetime for fetched business data |
| `GBP_CACHE_VER` | Bump to invalidate stale cache across versions |
| `gbpHasNewReviews` | In-memory flag — true when review count increased since last open |
| `S.settings.gbpBusinessId` | Saved Google business ID (format: `0x…:0x…`) |

### Data Flow

1. `initGbp()` — called in `init()`; hides/shows ⭐ button based on whether ID is set; loads cache or fetches fresh
2. `fetchGbpData()` — calls the business-details endpoint with `GBP_API_KEY`
3. `saveGbpCache(data, knownReviewCount)` / `loadGbpCache()` — read/write `gbpCache` key in `chrome.storage.local`
4. `renderGbpPanel()` — builds the side panel UI from cached data; shows "No Business ID" state if unset
5. `refreshGbpData()` — manual refresh via ↻ button in the panel header; bumps `knownReviewCount` after opening
6. `updateGbpBadge()` — shows/hides the red dot badge on the ⭐ button when `gbpHasNewReviews` is true
