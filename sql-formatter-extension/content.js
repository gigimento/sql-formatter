(function () {
  function showToast(message, isError) {
    const existing = document.getElementById("__sqlfmt_toast__");
    if (existing) existing.remove();
    const toast = document.createElement("div");
    toast.id = "__sqlfmt_toast__";
    toast.textContent = message;
    toast.style.cssText = [
      "position:fixed", "bottom:20px", "right:20px", "z-index:2147483647",
      "background:" + (isError ? "#5c2f2f" : "#24252e"),
      "color:" + (isError ? "#ff9d9d" : "#e6e6e6"),
      "border:1px solid " + (isError ? "#7a3a3a" : "#3d3e4a"),
      "padding:10px 14px", "border-radius:8px", "font-size:13px",
      "font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif",
      "box-shadow:0 4px 16px rgba(0,0,0,.3)", "max-width:320px",
    ].join(";");
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2600);
  }

  function tsqlSafeIndent(prefs) {
    return prefs.indent === "tab" ? 4 : parseInt(prefs.indent, 10);
  }

  chrome.runtime.onMessage.addListener((msg) => {
    if (msg.type !== "FORMAT_SQL_SELECTION") return;
    const raw = (msg.selectionText || "").trim();
    if (!raw) return;

    let formatted;
    try {
      formatted = window.sqlFormatter.format(raw, {
        language: msg.prefs.dialect || "tsql",
        tabWidth: tsqlSafeIndent(msg.prefs),
        useTabs: msg.prefs.indent === "tab",
        keywordCase: msg.prefs.uppercase ? "upper" : "preserve",
        linesBetweenQueries: 2,
      });
    } catch (e) {
      showToast("Could not format selection: " + (e.message || e), true);
      return;
    }

    const active = document.activeElement;
    const isTextEditable =
      active &&
      (active.tagName === "TEXTAREA" ||
        (active.tagName === "INPUT" && active.type === "text"));

    if (isTextEditable && typeof active.selectionStart === "number" && active.value.slice(active.selectionStart, active.selectionEnd) === raw) {
      const start = active.selectionStart;
      const end = active.selectionEnd;
      active.setRangeText(formatted, start, end, "end");
      active.dispatchEvent(new Event("input", { bubbles: true }));
      showToast("SQL formatted in place.");
    } else {
      navigator.clipboard
        .writeText(formatted)
        .then(() => showToast("Formatted SQL copied to clipboard (this field can't be edited directly)."))
        .catch(() => showToast("Formatted, but couldn't copy to clipboard.", true));
    }
  });
})();
