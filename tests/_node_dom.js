/**
 * Shared Node vm.runInContext DOM mock helper for Afterglow test suites.
 * Usage:
 *   const { createDomContext, loadScript } = require('./_node_dom');
 *   const ctx = createDomContext(root, { pathname: '/photoshoot.html' });
 *   loadScript(ctx, 'js/shared-utils.js');
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

function makeClassList() {
  const set = new Set();
  return {
    add: (...cls) => cls.forEach(c => c && set.add(c)),
    remove: (...cls) => cls.forEach(c => set.delete(c)),
    toggle: (c, force) => {
      if (force === true) { set.add(c); return true; }
      if (force === false) { set.delete(c); return false; }
      if (set.has(c)) { set.delete(c); return false; }
      set.add(c); return true;
    },
    contains: c => set.has(c),
  };
}

function makeElement(tag = 'div') {
  const attrs = new Map();
  const listeners = new Map();
  const children = [];
  const el = {
    tagName: String(tag).toUpperCase(),
    id: '',
    value: '',
    textContent: '',
    innerHTML: '',
    title: '',
    type: '',
    disabled: false,
    dataset: {},
    style: {},
    classList: makeClassList(),
    children,
    parentElement: null,
    getClientRects: () => [{ width: 10, height: 10 }],
    offsetParent: null,
    focus() { el._focused = true; },
    blur() { el._focused = false; },
    setAttribute(k, v) { attrs.set(k, String(v)); if (k === 'id') el.id = String(v); },
    getAttribute(k) { return attrs.has(k) ? attrs.get(k) : null; },
    hasAttribute(k) { return attrs.has(k); },
    removeAttribute(k) { attrs.delete(k); },
    appendChild(child) { if (child && typeof child === 'object') child.parentElement = el; children.push(child); return child; },
    append(...nodes) { nodes.forEach(n => el.appendChild(n)); },
    insertBefore(child) { if (child && typeof child === 'object') child.parentElement = el; children.unshift(child); return child; },
    remove() {
      if (el.parentElement && Array.isArray(el.parentElement.children)) {
        const idx = el.parentElement.children.indexOf(el);
        if (idx >= 0) el.parentElement.children.splice(idx, 1);
      }
    },
    contains(target) {
      if (target === el) return true;
      return children.some(c => c && typeof c.contains === 'function' && c.contains(target));
    },
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push(fn);
    },
    removeEventListener(type, fn) {
      const list = listeners.get(type);
      if (!list) return;
      const idx = list.indexOf(fn);
      if (idx >= 0) list.splice(idx, 1);
    },
    dispatchEvent(evt) {
      const list = listeners.get(evt && evt.type) || [];
      list.slice().forEach(fn => fn.call(el, evt));
      return true;
    },
    _listenerCount(type) {
      return (listeners.get(type) || []).length;
    },
    querySelector: () => null,
    querySelectorAll: () => [],
    closest: () => null,
  };
  return el;
}

function createDomContext(rootDir, opts = {}) {
  const store = new Map();
  const docListeners = new Map();
  const metaTheme = makeElement('meta');
  metaTheme.setAttribute('name', 'theme-color');
  metaTheme.setAttribute('content', '#f6f5f1');

  const docEl = makeElement('html');
  const body = makeElement('body');
  body.dataset = { studio: opts.studio || 'photoshoot' };
  const byId = new Map();

  const document = {
    readyState: opts.readyState || 'loading',
    documentElement: docEl,
    body,
    activeElement: null,
    createElement: makeElement,
    getElementById: id => byId.get(id) || null,
    registerElementById: (id, el) => { el.id = id; byId.set(id, el); return el; },
    querySelector: sel => {
      if (sel === 'meta[name="theme-color"]') return metaTheme;
      return null;
    },
    querySelectorAll: () => [],
    contains: node => node === body || node === docEl || body.contains(node),
    addEventListener(type, fn) {
      if (!docListeners.has(type)) docListeners.set(type, []);
      docListeners.get(type).push(fn);
    },
    removeEventListener(type, fn) {
      const list = docListeners.get(type);
      if (!list) return;
      const idx = list.indexOf(fn);
      if (idx >= 0) list.splice(idx, 1);
    },
    dispatchEvent(evt) {
      const list = docListeners.get(evt && evt.type) || [];
      list.slice().forEach(fn => fn.call(document, evt));
      return true;
    },
  };

  const localStorage = {
    getItem: k => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => { store.set(k, String(v)); },
    removeItem: k => { store.delete(k); },
    get length() { return store.size; },
    key: i => Array.from(store.keys())[i] || null,
  };

  const sandbox = {
    rootDir,
    store,
    console,
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    Math,
    Date,
    JSON,
    Object,
    Array,
    String,
    Number,
    Boolean,
    RegExp,
    Map,
    Set,
    Error,
    Promise,
    parseInt,
    parseFloat,
    isNaN,
    isFinite,
    encodeURIComponent,
    decodeURIComponent,
    localStorage,
    location: {
      pathname: opts.pathname || '/photoshoot.html',
      search: opts.search || '',
      hash: opts.hash || '',
      href: opts.href || '',
      protocol: opts.protocol || 'file:',
      hostname: opts.hostname || '',
    },
    navigator: opts.navigator || {},
    matchMedia: opts.matchMedia || (() => ({ matches: false, addEventListener() {}, removeEventListener() {} })),
    document,
    CustomEvent: class CustomEvent {
      constructor(type, init) {
        this.type = type;
        this.detail = init && init.detail;
      }
    },
    CSS: {
      escape: s => String(s).replace(/([^a-zA-Z0-9_-])/g, '\\$1'),
    },
    getComputedStyle: () => ({ getPropertyValue: () => '' }),
    requestAnimationFrame: cb => setTimeout(cb, 0),
    makeElement,
    _metaTheme: metaTheme,
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  sandbox.self = sandbox;

  return vm.createContext(sandbox);
}

function loadScript(ctx, relPath) {
  const fullPath = path.join(ctx.rootDir, relPath);
  const code = fs.readFileSync(fullPath, 'utf8');
  return vm.runInContext(code, ctx, { filename: relPath });
}

module.exports = { createDomContext, loadScript, makeElement };
