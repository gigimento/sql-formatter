# SQL Formatter

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Chrome Web Store](https://img.shields.io/badge/Chrome-≥%20112-4285F4?logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/)
[![Edge Add-ons](https://img.shields.io/badge/Edge-≥%20112-0078D7?logo=microsoftedge&logoColor=white)](https://microsoftedge.microsoft.com/addons/)
[![Firefox AMO](https://img.shields.io/badge/Firefox-≥%20140-FF7139?logo=firefoxbrowser&logoColor=white)](https://addons.mozilla.org/)
[![Manifest V3](https://img.shields.io/badge/Manifest-V3-8A2BE2)](/sql-formatter-extension/manifest.json)

**Beautify SQL instantly** — paste, right-click, done. 11 dialects, 100% local, zero data sent.

![screenshot](https://via.placeholder.com/800x400/1e1f26/6ea8fe?text=SQL+Formatter+Preview)

---

## Features

- **Popup formatter** — paste any SQL, pick your dialect, format, copy
- **Right-click anywhere** — select SQL text on any page → right-click → "Format SQL"
- **Smart in-place replacement** — replaces text in editable fields; clipboard fallback everywhere else
- **11 SQL dialects** — T-SQL, MySQL, PostgreSQL, SQLite, BigQuery, Snowflake, and more
- **Customizable** — indent size (2/4 spaces or tabs), keyword casing (UPPERCASE / preserve)
- **100% local** — nothing leaves your browser. No tracking, no telemetry, no servers

---

## Quick Start

| Store | Status |
|---|---|
| Chrome Web Store | Pending |
| Edge Add-ons | Pending |
| Firefox AMO | Pending |

### Load locally for testing

```bash
# Clone the repo
git clone https://github.com/gigimento/sql-formatter.git

# Chrome/Edge: chrome://extensions → Developer mode → Load unpacked
# Firefox: about:debugging → This Firefox → Load Temporary Add-on
```

---

## Supported Dialects

| Dialect | Identifier |
|---|---|
| Transact-SQL (SQL Server) | `tsql` |
| MySQL | `mysql` |
| MariaDB | `mariadb` |
| PostgreSQL | `postgresql` |
| SQLite | `sqlite` |
| PL/SQL (Oracle) | `plsql` |
| BigQuery | `bigquery` |
| Snowflake | `snowflake` |
| Redshift | `redshift` |
| Spark | `spark` |
| Standard SQL | `sql` |

---

## Privacy

This extension does **not** collect, transmit, or store any personal data.

- The `sql-formatter` library runs entirely in your browser
- No network requests are made during formatting
- Preferences are stored locally via `chrome.storage.local`
- Right-click formatting only reads text you explicitly select

---

## Project Structure

```
SQLFormatter_Extension/
├── dist/                          # Store-ready builds
│   ├── chrome-edge/
│   └── firefox/
├── sql-formatter-extension/       # Extension source
│   ├── manifest.json              # MV3 manifest
│   ├── popup.html / popup.css     # Popup UI
│   ├── popup.js                   # Popup logic
│   ├── background.js              # Context menu (service worker)
│   ├── content.js                 # In-page formatting
│   └── lib/sql-formatter.min.js   # Formatting engine (MIT)
├── LICENSE
├── .gitignore
└── README.md
```

---

## Build

```bash
# Package for Chrome/Edge
tar -caf dist/chrome-edge/sql-formatter.zip -C sql-formatter-extension \
  --exclude="README.md" --exclude="STORE_LISTING.md" background.js content.js manifest.json \
  popup.css popup.html popup.js icons/icon128.png icons/icon16.png icons/icon48.png \
  lib/sql-formatter.min.js

# Package for Firefox (same files, manifest already includes gecko.id)
cp dist/chrome-edge/sql-formatter.zip dist/firefox/sql-formatter.zip
```

---

## License

MIT — see [LICENSE](LICENSE).

Built with [sql-formatter](https://github.com/sql-formatter-org/sql-formatter) (MIT).
