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
    const splitWithTrailing = (matchIdx, stripRe) => {
      const negPart = text.slice(matchIdx);
      const headerEnd = negPart.search(/\r?\n/);
      let trailingStart = -1;
      if (headerEnd !== -1) {
        const afterHeader = negPart.slice(headerEnd);
        const trailMatch = /\r?\n[ \t]*(?:OUTPUT INSTRUCTIONS\b|COLOR HARMONY\b|FINAL FACE-NOVELTY CHECK\s*:|Shot\s+\d+\b|-{10,}|(?:REFERENCE-IMAGE EDIT|AI-GENERATED FACE[^\n]*)\s*—\s*STORYBOARD SHOT\s+\d+)/i.exec(afterHeader);
        if (trailMatch) {
          trailingStart = matchIdx + headerEnd + trailMatch.index;
        }
      }
      const negRaw = trailingStart !== -1 ? text.slice(matchIdx, trailingStart) : negPart;
      const trailing = trailingStart !== -1 ? text.slice(trailingStart) : '';
      const before = text.slice(0, matchIdx);
      const negative = stripMarker
        ? negRaw.replace(stripRe, '').trim()
        : negRaw;
      const positive = stripMarker
        ? [before.trim(), trailing.trim()].filter(Boolean).join('\n\n')
        : (before + trailing);
      return { positive, negative };
    };
    const canonRe = /(?:^|\n)[ \t]*AVOID \/ NEGATIVE GUIDANCE\s*:?/i;
    const canonMatch = canonRe.exec(text);
    if (canonMatch) {
      return splitWithTrailing(canonMatch.index, /^\s*AVOID \/ NEGATIVE GUIDANCE\s*:?\s*/i);
    }
    const re = /(?:^|\n)[ \t]*(?:Negative(?:\s+prompt)?|Exclusions?|Strictly\s+avoid|Avoid)\s*:/im;
    const m = re.exec(text);
    if (!m) {
      return { positive: stripMarker ? text.trim() : text, negative: '' };
    }
    return splitWithTrailing(m.index, /^\s*(?:Negative(?:\s+prompt)?|Exclusions?|Strictly\s+avoid|Avoid)\s*:\s*/i);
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
        const ok = document.execCommand('copy');
        if (ok) notifyOk();
        else toast('Copy failed.');
      } catch (e) {
        toast('Copy failed.');
      }
      ta.remove();
    };
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(notifyOk, fallback);
    } else {
      fallback();
    }
  }

  function trapFocus(modalEl, onClose) {
    if (!modalEl || typeof document === 'undefined') return () => {};
    const prevFocus = document.activeElement;
    const FOCUSABLE_SEL = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), summary, [contenteditable="true"], iframe, audio[controls], video[controls], [tabindex]:not([tabindex="-1"])';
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
    const focusTimer = setTimeout(() => {
      const items = getFocusable();
      if (items.length && !modalEl.contains(document.activeElement)) {
        try { items[0].focus(); } catch (e) {}
      }
    }, 0);

    let released = false;
    return function release() {
      if (released) return;
      released = true;
      clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKeyDown, true);
      if (prevFocus && typeof prevFocus.focus === 'function' && document.contains(prevFocus)) {
        try { prevFocus.focus(); } catch (e) {}
      }
    };
  }

  const OPEN_MODAL_SEL = '.ag-opt-browser-backdrop, #agVaultModal.open, #atelierSearchModal.open, #historyModal.active, #agDiffModal.open, #agVariationsModal.open, #agPinsModal.open, #agShortcutsModal.open, #agIdentityModal.open, #agParserModal.open, [data-ag-modal].open, [role="dialog"][aria-modal="true"].open';

  function hasOpenModal(excludeSelector) {
    if (typeof document === 'undefined') return false;
    const matches = document.querySelectorAll(OPEN_MODAL_SEL);
    if (!matches.length) return false;
    if (!excludeSelector) return true;
    return Array.from(matches).some(el => !el.matches(excludeSelector));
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
    hasOpenModal,
    isNegatedAt
  };
})(window);
