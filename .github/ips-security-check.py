#!/usr/bin/env python3
"""IPS secure-build check (Island Pixel Studios).

Runs on every push. Checks the mechanical parts of the IPS secure-build
rules. It cannot check everything (for example, server-side form checks in
Apps Script still need the step 7 junk-input test by hand).

Site type comes from .ips-security.json in the repo root:
  {"type": "live"}  -> launched site on Cloudflare Pages: needs a _headers file
  {"type": "demo"}  -> spec demo or preview: every page needs noindex

ERRORS fail the check. WARNINGS are shown but do not fail it.
"""
import json
import os
import re
import sys

ROOT = sys.argv[1] if len(sys.argv) > 1 else "."
SKIP_DIRS = {".git", "node_modules", ".github"}
TEXT_EXT = {".html", ".htm", ".js", ".mjs", ".css", ".json", ".gs", ".md",
            ".txt", ".xml", ".toml", ".yml", ".yaml", ".env", ""}

errors, warnings = [], []


def rel(p):
    return os.path.relpath(p, ROOT)


def files():
    for d, dirs, names in os.walk(ROOT):
        dirs[:] = [x for x in dirs if x not in SKIP_DIRS]
        for n in names:
            p = os.path.join(d, n)
            if os.path.splitext(n)[1].lower() in TEXT_EXT or n.startswith(".env"):
                yield p


def read(p):
    try:
        with open(p, encoding="utf-8", errors="ignore") as f:
            return f.read()
    except OSError:
        return ""


# ---- 1. Secrets ---------------------------------------------------------
SECRET_PATTERNS = [
    (r"AKIA[0-9A-Z]{16}", "AWS access key"),
    (r"\b(sk|rk)_live_[0-9A-Za-z]{10,}", "Stripe live secret key"),
    (r"\bgh[pousr]_[0-9A-Za-z]{30,}", "GitHub token"),
    (r"\bxox[abpr]-[0-9A-Za-z-]{10,}", "Slack token"),
    (r"AIza[0-9A-Za-z_\-]{35}", "Google API key"),
    (r"-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----", "private key"),
    (r"(?i)\b(password|passwd|secret|api[_-]?key|auth[_-]?token)\b\s*[:=]\s*['\"][^'\"\s]{8,}['\"]",
     "hard-coded password/secret/key"),
]
for p in files():
    name = os.path.basename(p)
    if name.startswith(".env") and name != ".env.example":
        errors.append(f"{rel(p)}: .env file is in the repo. Remove it and keep secrets server-side.")
    text = read(p)
    for pat, label in SECRET_PATTERNS:
        for m in re.finditer(pat, text):
            line = text.count("\n", 0, m.start()) + 1
            errors.append(f"{rel(p)}:{line}: looks like a {label}. Secrets never go in the repo.")

gi = read(os.path.join(ROOT, ".gitignore"))
if ".env" not in gi:
    errors.append(".gitignore is missing or does not list .env")

# ---- Site type ----------------------------------------------------------
cfg_path = os.path.join(ROOT, ".ips-security.json")
site_type, site_dir = None, "."
try:
    cfg = json.loads(read(cfg_path))
    site_type = cfg.get("type")
    site_dir = cfg.get("site_dir", ".")  # folder Cloudflare/GitHub Pages serves
except (ValueError, AttributeError):
    pass
if site_type not in ("live", "demo"):
    errors.append('.ips-security.json missing or invalid. Add {"type": "live"} or {"type": "demo"}.')

html_files = [p for p in files() if p.lower().endswith((".html", ".htm"))]

# ---- 2. Live sites: security headers ------------------------------------
if site_type == "live":
    hdr = read(os.path.join(ROOT, site_dir, "_headers"))
    if not hdr:
        errors.append(f"_headers file missing in {site_dir} (live sites on Cloudflare Pages need it).")
    else:
        low = hdr.lower()
        need = {
            "content-security-policy": "Content-Security-Policy",
            "strict-transport-security": "Strict-Transport-Security",
            "x-content-type-options": "X-Content-Type-Options: nosniff",
            "referrer-policy": "Referrer-Policy",
            "permissions-policy": "Permissions-Policy",
        }
        for k, label in need.items():
            if k not in low:
                errors.append(f"_headers is missing {label}")
        if "content-security-policy" in low and "frame-ancestors" not in low:
            warnings.append("_headers: CSP has no frame-ancestors (use 'none' unless the site must be embedded)")
        if "strict-transport-security" in low and "max-age=31536000" not in low:
            warnings.append("_headers: HSTS should be max-age=31536000; includeSubDomains")

# ---- Demos: noindex on every page --------------------------------------
NOINDEX = re.compile(r"<meta[^>]+name=['\"]robots['\"][^>]+noindex", re.I)
if site_type == "demo":
    for p in html_files:
        if not NOINDEX.search(read(p)):
            errors.append(f"{rel(p)}: demo page is missing <meta name=\"robots\" content=\"noindex\">")

# ---- 2. Page-level checks (all sites) -----------------------------------
A_BLANK = re.compile(r"<a\b[^>]*target=['\"]_blank['\"][^>]*>", re.I)
SCRIPT_EXT = re.compile(r"<script\b[^>]*src=['\"](https?:)?//[^'\"]+['\"][^>]*>", re.I)
for p in html_files:
    text = read(p)
    for m in A_BLANK.finditer(text):
        tag = m.group(0).lower()
        if "noopener" not in tag or "noreferrer" not in tag:
            line = text.count("\n", 0, m.start()) + 1
            errors.append(f"{rel(p)}:{line}: new-tab link needs rel=\"noopener noreferrer\"")
    for m in SCRIPT_EXT.finditer(text):
        if "integrity=" not in m.group(0).lower():
            line = text.count("\n", 0, m.start()) + 1
            warnings.append(f"{rel(p)}:{line}: outside script without an integrity= hash (add one where possible)")

for p in files():
    if p.lower().endswith((".js", ".mjs", ".html", ".htm")):
        text = read(p)
        for m in re.finditer(r"\.innerHTML\s*[+]?=", text):
            line = text.count("\n", 0, m.start()) + 1
            warnings.append(f"{rel(p)}:{line}: innerHTML used. Never with visitor text; use textContent.")
        for m in re.finditer(r"\beval\s*\(", text):
            line = text.count("\n", 0, m.start()) + 1
            errors.append(f"{rel(p)}:{line}: eval() is not allowed")

# ---- Report -------------------------------------------------------------
print(f"IPS secure-build check: site type = {site_type}")
errors = list(dict.fromkeys(errors))
warnings = list(dict.fromkeys(warnings))
for e in errors:
    print(f"ERROR   {e}")
for w in warnings:
    print(f"WARNING {w}")
print(f"\n{len(errors)} error(s), {len(warnings)} warning(s)")
print("Reminder: forms still need the step 7 hand test (junk, very long input, value starting with '=').")
sys.exit(1 if errors else 0)
