"""Shared cross-platform headless browser discovery helper for Afterglow tests."""

import os
import shutil

PLATFORM_CANDIDATES = [
    # Windows
    r'C:\Program Files\Google\Chrome\Application\chrome.exe',
    r'C:\Program Files (x86)\Google\Chrome\Application\chrome.exe',
    r'C:\Program Files\Microsoft\Edge\Application\msedge.exe',
    r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
    # macOS
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    # Linux
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/microsoft-edge',
]


def find_browser():
    """Locate a Chrome/Chromium/Edge binary via CHROME_BIN, PATH, or platform defaults."""
    env_bin = os.environ.get('CHROME_BIN')
    if env_bin and os.path.exists(env_bin):
        return env_bin
    for name in ('google-chrome', 'chromium', 'msedge'):
        found = shutil.which(name)
        if found:
            return found
    for path in PLATFORM_CANDIDATES:
        if os.path.exists(path):
            return path
    raise RuntimeError(
        'No headless Chromium/Chrome/Edge binary found. '
        'Set CHROME_BIN or install Chrome, Chromium, or Edge.'
    )
