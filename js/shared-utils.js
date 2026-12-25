/* ==========================================================================
   AFTERGLOW SHARED UTILITIES (js/shared-utils.js)
   Single canonical source for cross-module helpers:
   - escapeHtml(s)
   - splitPositiveNegative(raw, stripMarker)
   - getActiveStudioApi()
   - toast(msg)
   - copyText(text, msg)
   ========================================================================== */
(function (root) {
  'use strict';

  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function splitPositiveNegative(raw, stripMarker) {
    const text = String(raw || '');
    const canonRe = /(?:^|\n)[ \t]*AVOID \/ NEGATIVE GUIDANCE\s*:/i;
    const canonMatch = canonRe.exec(text);
    if (canonMatch) {
      const negRaw = text.slice(canonMatch.index);
      const negative = stripMarker
        ? negRaw.replace(/^\s*AVOID \/ NEGATIVE GUIDANCE\s*:\s*/i, '').trim()
        : negRaw;
      return {
        positive: stripMarker ? text.slice(0, canonMatch.index).trim() : text.slice(0, canonMatch.index),
        negative
      };
    }
    const re = /(?:^|\n)[ \t]*(?:Negative(?:\s+prompt)?|Exclusions?|Strictly\s+avoid|Avoid)\s*:/im;
    const m = re.exec(text);
    if (!m) {
      return { positive: stripMarker ? text.trim() : text, negative: '' };
    }
    const negRaw = text.slice(m.index);
    const negative = stripMarker
      ? negRaw.replace(/^\s*(?:Negative(?:\s+prompt)?|Exclusions?|Strictly\s+avoid|Avoid)\s*:\s*/i, '').trim()
      : negRaw;
    return {
      positive: stripMarker ? text.slice(0, m.index).trim() : text.slice(0, m.index),
      negative
    };
  }

  function getActiveStudioApi() {
    if (root.AfterglowEngine && typeof root.AfterglowEngine.getActive === 'function') {
      const api = root.AfterglowEngine.getActive();
      if (api) return api;
    }
    return root.AfterglowStudio || null;
  }

  function toast(msg) {
    const api = getActiveStudioApi();
    if (api && typeof api.toast === 'function') { api.toast(msg); return; }
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.remove('flash', 'show');
    void t.offsetWidth;
    t.classList.add('flash', 'show');
    clearTimeout(t._agTimer);
    t._agTimer = setTimeout(() => t.classList.remove('show'), 2400);
  }

  function copyText(text, msg) {
    const done = () => toast(msg || 'Copied to clipboard.');
    const fallback = () => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-9999px;opacity:0;';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { toast('Copy failed.'); }
      ta.remove();
    };
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else {
      fallback();
    }
  }

  root.AfterglowUtils = {
    escapeHtml,
    splitPositiveNegative,
    getActiveStudioApi,
    toast,
    copyText
  };
})(window);
