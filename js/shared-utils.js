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
    const okMsg = msg || 'Copied to clipboard.';
    let notified = false;
    const notifyOk = () => {
      if (notified) return;
      notified = true;
      toast(okMsg);
    };
    const fallback = () => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-9999px;opacity:0;';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        notifyOk();
      } catch (e) {
        toast('Copy failed.');
      }
      ta.remove();
    };
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(fallback);
      notifyOk();
    } else {
      fallback();
    }
  }

  function trapFocus(modalEl, onClose) {
    if (!modalEl || typeof document === 'undefined') return () => {};
    const prevFocus = document.activeElement;
    const FOCUSABLE_SEL = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const getFocusable = () => Array.from(modalEl.querySelectorAll(FOCUSABLE_SEL))
      .filter(el => el.getClientRects().length > 0 || el === document.activeElement);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (typeof onClose === 'function') {
          e.preventDefault();
          e.stopPropagation();
          onClose();
        }
        return;
      }
      if (e.key !== 'Tab') return;
      const items = getFocusable();
      if (!items.length) {
        e.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first || !modalEl.contains(document.activeElement)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last || !modalEl.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown, true);
    setTimeout(() => {
      const items = getFocusable();
      if (items.length && !modalEl.contains(document.activeElement)) {
        try { items[0].focus(); } catch (e) {}
      }
    }, 0);

    let released = false;
    return function release() {
      if (released) return;
      released = true;
      document.removeEventListener('keydown', onKeyDown, true);
      if (prevFocus && typeof prevFocus.focus === 'function' && document.contains(prevFocus)) {
        try { prevFocus.focus(); } catch (e) {}
      }
    };
  }

  function isNegatedAt(text, index) {
    const prefix = String(text || '').slice(Math.max(0, index - 38), index);
    return /\b(?:zero|no|not|without|avoid|never|free\s+of|prevent|none)\b[^.,;\n]{0,20}$/i.test(prefix);
  }

  root.AfterglowUtils = {
    escapeHtml,
    splitPositiveNegative,
    getActiveStudioApi,
    toast,
    copyText,
    trapFocus,
    isNegatedAt
  };
})(window);
