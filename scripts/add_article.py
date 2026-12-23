#!/usr/bin/env python3
"""Yeni sayı ve/veya makale ekleyip içeriği günceller.

Kullanım:
    python3 scripts/add_article.py

Soru-cevap şeklinde çalışır; bittiğinde:
  - src/lib/content.json güncellenir
  - PDF public/articles/<id>/ altına, kapak public/covers/ altına kopyalanır

Sonrasında yayına almak için:
    git add -A && git commit -m "new issue/article" && git push
    npx vercel --prod --yes
"""
import json
import os
import re
import shutil
import sys
from datetime import date

APP = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CONTENT = os.path.join(APP, "src", "lib", "content.json")


def ask(prompt, default=None, required=False):
    while True:
        suffix = f" [{default}]" if default else ""
        val = input(f"{prompt}{suffix}: ").strip()
        if not val and default is not None:
            return default
        if val or not required:
            return val


def ask_multi(prompt):
    print(f"{prompt} (boş satır = bitir):")
    lines = []
    while True:
        line = input("  | ").strip()
        if not line:
            break
        lines.append(line)
    return lines


def slugify(text, maxlen=60):
    text = (text or "").lower().replace("’", "").replace("'", "")
    text = re.sub(r"[^a-z0-9]+", "-", text).strip("-")
    return text[:maxlen].strip("-") or "article"


def ask_file(prompt):
    while True:
        path = ask(prompt)
        if not path:
            return None
        path = os.path.expanduser(path)
        if os.path.isfile(path):
            return path
        print("  Dosya bulunamadı, tekrar deneyin.")


def next_id(existing):
    nums = [int(i) for i in existing if str(i).isdigit()]
    return str(max(nums) + 1 if nums else 1)


def main():
    content = json.load(open(CONTENT, encoding="utf-8"))
    issues = content["issues"]
    articles = content["articles"]

    # ---------- ISSUE ----------
    print("\n=== Yeni sayı / makale ===\n")
    mode = ask("Mevcut bir sayıya mı ekleyeceksiniz, yeni sayı mı? (yeni/mevcut)", default="yeni").lower()

    if mode.startswith("m"):
        print("Sayılar:")
        for i in issues:
            print(f"  {i['id']}: V{i['volume']} N{i['number']} ({i['year']}) "
                  f"{('- ' + i['title']) if i.get('title') else ''} [{len(i['articles'])} makale]")
        iid = ask("Sayı ID", required=True)
        issue = next((i for i in issues if i["id"] == iid), None)
        if not issue:
            sys.exit(f"Sayı bulunamadı: {iid}")
    else:
        iid = next_id(i["id"] for i in issues)
        volume = ask("Cilt (volume)", required=True)
        number = ask("Sayı (number)", required=True)
        year = ask("Yıl", default=str(date.today().year))
        title = ask("Sayı başlığı (opsiyonel)")
        published = ask("Yayın tarihi (YYYY-AA-GG)", default=date.today().isoformat())
        slug = f"v{volume}n{number}-{year}"
        if any(i["slug"] == slug for i in issues):
            slug += "-2"
        issue = {
            "id": iid,
            "volume": volume,
            "number": number,
            "year": year,
            "title": title,
            "description": "",
            "coverImage": None,
            "datePublished": published,
            "published": True,
            "current": True,
            "articles": [],
            "slug": slug,
            "coverUrl": None,
        }
        cover = ask_file("Kapak görseli dosyası (opsiyonel, Enter=geç)")
        if cover:
            name = f"cover_issue_{iid}.png" if cover.lower().endswith(".png") \
                else f"cover_issue_{iid}" + os.path.splitext(cover)[1].lower()
            shutil.copy2(cover, os.path.join(APP, "public", "covers", name))
            issue["coverImage"] = name
            issue["coverUrl"] = f"/covers/{name}"
        # yeni sayı = güncel sayı
        for i in issues:
            i["current"] = False
        issues.insert(0, issue)
        print(f"Sayı eklendi: V{volume} N{number} ({year}) -> /issue/{slug}")

    # ---------- ARTICLE(S) ----------
    while True:
        print("\n--- Makale ---")
        title = ask("Makale başlığı", required=True)
        subtitle = ask("Alt başlık (opsiyonel)")
        aid = next_id(a["id"] for a in articles)
        year = (issue.get("year") or str(date.today().year))

        authors = []
        seq = 0
        while True:
            given = ask("Yazar adı (given name)", required=True)
            family = ask("Yazar soyadı (family name)", required=True)
            affil = ask("Kurum (affiliation)")
            orcid = ask("ORCID (opsiyonel)")
            country = ask("Ülke kodu (örn. NG, TR — opsiyonel)")
            email = ask("E-posta (opsiyonel)")
            authors.append({
                "id": f"{aid}-{seq}",
                "givenName": given,
                "familyName": family,
                "preferredPublicName": "",
                "affiliation": affil,
                "country": country,
                "email": email,
                "orcid": orcid,
                "biography": "",
                "seq": str(seq),
                "fullName": f"{given} {family}".strip(),
            })
            seq += 1
            if ask("Başka yazar var mı? (e/h)", default="h").lower().startswith("h"):
                break

        lines = ask_multi("Özet (abstract) — her paragraf bir satır")
        abstract = "".join(f"<p>{l}</p>" for l in lines)

        pdf = ask_file("PDF dosyası (opsiyonel, Enter=geç)")
        files = []
        if pdf:
            dest_dir = os.path.join(APP, "public", "articles", aid)
            os.makedirs(dest_dir, exist_ok=True)
            name = os.path.basename(pdf)
            shutil.copy2(pdf, os.path.join(dest_dir, name))
            files.append({
                "label": "FULL-TEXT",
                "url": f"/articles/{aid}/{name}",
                "mimetype": "application/pdf",
            })

        published = ask("Yayın tarihi (YYYY-AA-GG)", default=issue.get("datePublished") or date.today().isoformat())

        article = {
            "id": aid,
            "submissionId": aid,
            "title": title,
            "subtitle": subtitle,
            "prefix": "",
            "abstract": abstract,
            "pages": ask("Sayfa aralığı (örn. 12-25 — opsiyonel)"),
            "copyrightYear": year,
            "copyrightHolder": ask("Telif sahibi", default="The Author(s)"),
            "datePublished": f"{published} 00:00:00",
            "status": "3",
            "sectionId": "1",
            "issueId": issue["id"],
            "authors": authors,
            "galleys": [],
            "files": files,
            "slug": slugify(title) + "-" + aid,
            "year": year,
        }
        articles.append(article)
        issue["articles"].append(article)
        print(f"Makale eklendi -> /article/{article['slug']}")

        if ask("Başka makale var mı? (e/h)", default="h").lower().startswith("h"):
            break

    with open(CONTENT, "w", encoding="utf-8") as f:
        json.dump(content, f, ensure_ascii=False, indent=2)

    print("\n✔ content.json güncellendi.")
    print("Yayına almak için:")
    print("  git add -A && git commit -m 'new issue/article' && git push")
    print("  npx vercel --prod --yes")


if __name__ == "__main__":
    main()
