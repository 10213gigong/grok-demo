#!/usr/bin/env python3
"""Lightweight security checks for the static Nexora website."""
from pathlib import Path
from urllib.parse import urlparse, unquote
import re
import sys

ROOT = Path(".")
errors = []
html_files = sorted(ROOT.glob("*.html"))
js_files = sorted(ROOT.rglob("*.js"))
primary_pages = {
    "index.html", "concept-a.html", "about.html", "services.html", "cases.html",
    "case-ai.html", "case-digital.html", "case-manufacturing.html", "case-supplychain.html",
    "contact.html", "location.html", "privacy.html", "terms.html", "legal.html",
    "careers.html", "people.html", "events.html", "insights.html", "dashboard.html",
    "strategy.html", "operations.html", "data.html", "digital.html", "diagnosis.html",
    "roi.html", "recommend.html", "assistant.html", "industry-map.html",
    "innovation-hub.html", "pet-settings.html", "factory-3d.html", "process-designer.html",
    "report-builder.html", "project-board.html",
}
unverified_contact_values = (
    "10213gigong@dge.go.kr",
    "053-247-2017",
    "월곡로 260",
)
allowed_script_hosts = {"cdn.jsdelivr.net"}
secret_patterns = [
    re.compile(r"\bgh[pousr]_[A-Za-z0-9]{30,}\b"),
    re.compile(r"\bgithub_pat_[A-Za-z0-9_]{30,}\b"),
    re.compile(r"\bAKIA[0-9A-Z]{16}\b"),
    re.compile(r"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----"),
]

for path in html_files:
    text = path.read_text(encoding="utf-8")
    if path.name in primary_pages:
        for value in unverified_contact_values:
            if value in text:
                errors.append(f"{path}: unverified third-party contact detail detected: {value}")
    if "http-equiv=\"Content-Security-Policy\"" not in text:
        errors.append(f"{path}: CSP meta tag is missing")
    if not re.search(r"<html\b[^>]*\blang=[\"'][^\"']+[\"']", text, re.I):
        errors.append(f"{path}: document language is missing")
    if not re.search(r"<title>\s*[^<]+\s*</title>", text, re.I):
        errors.append(f"{path}: document title is missing")
    if not re.search(r"<meta\b[^>]*name=[\"']viewport[\"']", text, re.I):
        errors.append(f"{path}: viewport meta tag is missing")
    if len(re.findall(r"<main\b", text, re.I)) != 1:
        errors.append(f"{path}: exactly one main landmark is required")
    if re.search(r"\son[a-z]+\s*=", text, re.I):
        errors.append(f"{path}: inline event handler detected")
    if re.search(r"(?:src|href)=[\"']http://", text, re.I):
        errors.append(f"{path}: insecure HTTP resource URL detected")
    for attrs, body in re.findall(r"<script\b([^>]*)>([\s\S]*?)</script\s*>", text, re.I):
        src = re.search(r"\bsrc=[\"']([^\"']+)", attrs, re.I)
        script_type = re.search(r"\btype=[\"']([^\"']+)", attrs, re.I)
        if not src and body.strip() and not (script_type and script_type.group(1).lower() in {"application/ld+json"}):
            errors.append(f"{path}: inline executable script detected")
        if src:
            url = urlparse(src.group(1))
            if url.scheme in {"http", "https"} and url.hostname not in allowed_script_hosts:
                errors.append(f"{path}: unapproved external script host: {url.hostname}")
    if re.search(r"href=[\"']\s*javascript:", text, re.I):
        errors.append(f"{path}: javascript: URL detected")


    # Validate every local navigation and asset reference before deployment.
    for tag in re.finditer(r"<(a|area|script|link|img|source|iframe)\b([^>]*)>", text, re.I):
        tag_name, attrs = tag.group(1).lower(), tag.group(2)
        attr_name = "href" if tag_name in {"a", "area", "link"} else "src"
        match = re.search(r"\b" + attr_name + r"=[\"']([^\"']+)", attrs, re.I)
        if not match:
            continue
        ref = match.group(1).strip()
        parsed = urlparse(ref)
        if parsed.scheme or ref.startswith("//") or not parsed.path:
            continue
        local_path = ROOT / unquote(parsed.path.lstrip("/"))
        if not local_path.is_file():
            errors.append(f"{path}: broken local {attr_name} reference: {ref}")

    # Prevent reverse-tabnabbing on links opened in a new tab.
    for anchor in re.finditer(r"<a\b([^>]*)>", text, re.I):
        attrs = anchor.group(1)
        target = re.search(r"\btarget=[\"']_blank[\"']", attrs, re.I)
        rel = re.search(r"\brel=[\"']([^\"']+)[\"']", attrs, re.I)
        rel_values = set(rel.group(1).lower().split()) if rel else set()
        if target and not {"noopener", "noreferrer"}.issubset(rel_values):
            errors.append(f"{path}: target=_blank link missing rel=noopener noreferrer")

for path in js_files:
    text = path.read_text(encoding="utf-8")
    if re.search(r"\beval\s*\(|\bnew\s+Function\s*\(|document\.write\s*\(", text):
        errors.append(f"{path}: unsafe dynamic code execution API detected")
    for pattern in secret_patterns:
        if pattern.search(text):
            errors.append(f"{path}: possible credential or private key detected")
            break

if errors:
    print("SECURITY AUDIT FAILED")
    for error in errors:
        print(f"- {error}")
    sys.exit(1)

print(f"SECURITY AUDIT PASSED: {len(html_files)} HTML files, {len(js_files)} JavaScript files checked.")
