#!/usr/bin/env python3
"""Prepare content.json and copy article/covers assets into the Next.js app."""
import json
import os
import re
import shutil

CONTENT = os.environ.get("CONTENT", "/tmp/alkebula-new/content.json")
FILES_DIR = os.environ.get(
    "FILES_DIR",
    "/tmp/alkebula-work2/backup-7.29.2023_15-28-21_alkebula/homedir/journal",
)
PUBLIC_FILES_DIR = os.environ.get(
    "PUBLIC_FILES_DIR",
    "/tmp/alkebula-work2/backup-7.29.2023_15-28-21_alkebula/homedir/public_html/j/public/journals/1",
)
APP = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC = os.path.join(APP, "public")
LIB = os.path.join(APP, "src", "lib")

os.makedirs(os.path.join(PUBLIC, "covers"), exist_ok=True)
os.makedirs(os.path.join(PUBLIC, "articles"), exist_ok=True)
os.makedirs(LIB, exist_ok=True)

content = json.load(open(CONTENT, encoding="utf-8"))

# slug helper
def slugify(text, maxlen=60):
    text = (text or "").lower()
    text = text.replace("’", "").replace("'", "")
    text = re.sub(r"[^a-z0-9]+", "-", text).strip("-")
    return text[:maxlen].strip("-") or "article"

copied = 0

def copy_article_files(art):
    global copied
    out = []
    for g in art.get("galleys", []):
        path = g.get("filePath")
        if not path or not g.get("exists"):
            continue
        src = os.path.join(FILES_DIR, path)
        if not os.path.exists(src):
            continue
        basename = os.path.basename(path)
        dest_dir = os.path.join(PUBLIC, "articles", str(art["id"]))
        os.makedirs(dest_dir, exist_ok=True)
        shutil.copy2(src, os.path.join(dest_dir, basename))
        copied += 1
        out.append({
            "label": g.get("label") or "PDF",
            "url": f"/articles/{art['id']}/{basename}",
            "mimetype": g.get("mimetype") or "",
        })
    return out


# process all articles
for art in content["articles"]:
    art["files"] = copy_article_files(art)
    art["slug"] = slugify(art.get("title", "")) + "-" + str(art["id"])
    art["year"] = art.get("datePublished", "")[:4] if art.get("datePublished") else ""
    # clean authors
    for a in art.get("authors", []):
        a["fullName"] = " ".join(x for x in [a.get("givenName"), a.get("familyName")] if x).strip()

# also unassigned
for art in content.get("unassigned", []):
    art["files"] = []
    art["slug"] = slugify(art.get("title", "")) + "-" + str(art["id"])
    art["year"] = art.get("datePublished", "")[:4] if art.get("datePublished") else ""
    for a in art.get("authors", []):
        a["fullName"] = " ".join(x for x in [a.get("givenName"), a.get("familyName")] if x).strip()

# issues: add slug + article refs by id
for iss in content["issues"]:
    iss["slug"] = f"v{iss.get('volume')}n{iss.get('number')}-{iss.get('year')}"
    iss["articles"] = [a for a in content["articles"] if a.get("issueId") == iss["id"]]

# copy covers / logo
cover_map = {}
for fn in os.listdir(PUBLIC_FILES_DIR) if os.path.isdir(PUBLIC_FILES_DIR) else []:
    if fn.lower().endswith((".png", ".jpg", ".jpeg", ".svg")):
        shutil.copy2(os.path.join(PUBLIC_FILES_DIR, fn), os.path.join(PUBLIC, "covers", fn))
        cover_map[fn] = f"/covers/{fn}"

for iss in content["issues"]:
    ci = iss.get("coverImage")
    iss["coverUrl"] = cover_map.get(ci) if ci else None

logo_file = "journalThumbnail_en_US.png"
content["journal"]["logoUrl"] = cover_map.get(logo_file)

# Build a flat lookup for articles + issues for the app
content["coverMap"] = cover_map

with open(os.path.join(LIB, "content.json"), "w", encoding="utf-8") as f:
    json.dump(content, f, ensure_ascii=False, indent=2)

print("articles:", len(content["articles"]))
print("issues:", len(content["issues"]))
print("files copied:", copied)
print("covers:", list(cover_map.keys()))
print("logoUrl:", content["journal"]["logoUrl"])
