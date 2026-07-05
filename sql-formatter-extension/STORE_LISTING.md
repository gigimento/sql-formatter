# Chrome Web Store Listing — Draft

## Name
SQL Formatter — T-SQL, MySQL, PostgreSQL & More

## Short description (132 char max)
Beautify SQL instantly — any dialect, right in your browser. Paste & format,
or right-click any selected SQL on any page. 100% local, no data sent.

## Detailed description

Stop reformatting SQL by hand.

**SQL Formatter** cleans up messy, unformatted SQL into consistent,
readable queries — instantly, and entirely inside your browser. Nothing
you paste or select is ever sent anywhere.

**Two ways to use it:**

🔧 **Popup formatter** — click the extension icon, paste your SQL, pick
your dialect, format. Copy the result with one click.

🖱️ **Right-click anywhere** — select any SQL text on any webpage
(a forum post, a GitHub gist, documentation, your own notes) and choose
"Format SQL" from the right-click menu. If you're in an editable text
field, it replaces the text in place. Otherwise, the formatted result is
copied straight to your clipboard.

**Supports:** Transact-SQL (SQL Server), MySQL, MariaDB, PostgreSQL,
SQLite, PL/SQL (Oracle), BigQuery, Snowflake, Redshift, Spark, and
standard SQL.

**Customize:** indent size (2/4 spaces or tabs), keyword casing
(UPPERCASE or leave as-is).

**Privacy:** 100% local formatting. No network requests, no data
collection, nothing tracked.

## Category
Developer Tools

## Language
English

## Screenshots needed (before submitting)
1. Popup with a messy query pasted in "Input" and clean output on the right
2. Right-click context menu showing "Format SQL" on a page
3. Dialect dropdown open, showing the supported list
4. Before/after split of a gnarly multi-join query

(Take these on a real site you use — SSMS-adjacent web tool or a Stack
Overflow SQL question — real context sells better than a blank test page.)

## Permissions justification (required field in the dashboard)
- **contextMenus**: adds the right-click "Format SQL" option
- **storage**: remembers your dialect/formatting preferences locally
- **activeTab / scripting**: needed to read the text you select and, when
  possible, replace it in place after formatting
- No host data is collected or transmitted anywhere.
