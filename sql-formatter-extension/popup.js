const DIALECTS = [
  ["tsql", "Transact-SQL (SQL Server)"],
  ["mysql", "MySQL"],
  ["mariadb", "MariaDB"],
  ["postgresql", "PostgreSQL"],
  ["sqlite", "SQLite"],
  ["plsql", "PL/SQL (Oracle)"],
  ["bigquery", "BigQuery"],
  ["snowflake", "Snowflake"],
  ["redshift", "Redshift"],
  ["spark", "Spark"],
  ["sql", "Standard SQL"],
];

const $ = (id) => document.getElementById(id);
const dialectSel = $("dialect");
const indentSel = $("indent");
const uppercaseChk = $("uppercase");
const input = $("input");
const output = $("output");
const errorBox = $("errorBox");

for (const [value, label] of DIALECTS) {
  const opt = document.createElement("option");
  opt.value = value;
  opt.textContent = label;
  dialectSel.appendChild(opt);
}

function loadPrefs() {
  chrome.storage.local.get(
    { dialect: "tsql", indent: "4", uppercase: true, lastInput: "" },
    (prefs) => {
      dialectSel.value = prefs.dialect;
      indentSel.value = prefs.indent;
      uppercaseChk.checked = prefs.uppercase;
      if (prefs.lastInput) {
        input.value = prefs.lastInput;
        runFormat();
      }
    }
  );
}

function savePrefs() {
  chrome.storage.local.set({
    dialect: dialectSel.value,
    indent: indentSel.value,
    uppercase: uppercaseChk.checked,
    lastInput: input.value,
  });
}

function currentIndent() {
  const v = indentSel.value;
  return v === "tab" ? "\t" : " ".repeat(parseInt(v, 10));
}

function runFormat() {
  const sql = input.value.trim();
  errorBox.hidden = true;
  if (!sql) {
    output.value = "";
    return;
  }
  try {
    const formatted = window.sqlFormatter.format(sql, {
      language: dialectSel.value,
      tabWidth: indentSel.value === "tab" ? 4 : parseInt(indentSel.value, 10),
      useTabs: indentSel.value === "tab",
      keywordCase: uppercaseChk.checked ? "upper" : "preserve",
      linesBetweenQueries: 2,
    });
    output.value = formatted;
  } catch (e) {
    output.value = "";
    errorBox.textContent = "Could not format: " + (e.message || e);
    errorBox.hidden = false;
  }
}

$("formatBtn").addEventListener("click", () => {
  runFormat();
  savePrefs();
});
$("clearBtn").addEventListener("click", () => {
  input.value = "";
  output.value = "";
  errorBox.hidden = true;
  savePrefs();
  input.focus();
});
$("copyBtn").addEventListener("click", async () => {
  if (!output.value) return;
  await navigator.clipboard.writeText(output.value);
  const btn = $("copyBtn");
  const orig = btn.textContent;
  btn.textContent = "Copied!";
  setTimeout(() => (btn.textContent = orig), 1200);
});
[dialectSel, indentSel, uppercaseChk].forEach((el) =>
  el.addEventListener("change", () => {
    savePrefs();
    if (input.value.trim()) runFormat();
  })
);
input.addEventListener("input", () => savePrefs());

loadPrefs();
