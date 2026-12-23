# Alkebulan — Journal of West and East African Studies

**Live site:** https://alkebula.sub.fyi

A modern, fast, statically generated website for the open-access journal
**Alkebulan: A Journal of West and East African Studies**, rebuilt from the
legacy OJS (Open Journal Systems) installation into a **Next.js** application
deployable on **Vercel**.

## Content

All published content was migrated from the original OJS database and file
archive:

- **5 issues** (Vol. 1 No. 1, 2021 → Vol. 3 No. 1, 2023)
- **30 articles** with titles, abstracts, author metadata (name, affiliation,
  ORCID, country) and downloadable full-text PDFs
- **Journal pages**: About, Editorial Team, Submissions / Author Guidelines,
  Privacy Statement, Contact
- **Issue cover images** and the journal logo

Content lives in `src/lib/content.json` and is generated from the OJS database by
`scripts/build_content.py` (kept for reference / reproducibility).

## Tech stack

- [Next.js 15](https://nextjs.org/) (App Router, static generation)
- React 19 + TypeScript
- Plain CSS (no UI framework dependency)
- Article PDFs and covers served as static files from `public/`

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm run start
```

The build statically pre-renders all pages (home, archives, 5 issues, 30
articles, articles explorer, search, and static pages).

## Deploying to Vercel

This repository is ready for [Vercel](https://vercel.com) with zero extra
configuration:

1. Import the repository in Vercel, **or** run `vercel` in this directory.
2. Framework preset: **Next.js** (auto-detected).
3. Build command: `npm run build` · Output: handled automatically.

## Adding a new issue or article

Run the interactive helper and answer the questions:

```bash
python3 scripts/add_article.py
```

It asks whether to create a new issue or add to an existing one, collects the
article metadata (title, authors, abstract, PDF file…), copies the PDF/cover
into `public/`, and updates `src/lib/content.json`.

Then publish:

```bash
git add -A && git commit -m "new issue/article" && git push
npx vercel --prod --yes
```

(If you connect the GitHub repo to the Vercel project, the push alone is
enough — Vercel redeploys automatically.)

## Quick start with GitHub Desktop (no terminal needed)

If you have [GitHub Desktop](https://github.com/apps/desktop) on your computer:

1. Ask the repo owner to add you as a collaborator
   (repo → Settings → Collaborators → Add people)
2. GitHub Desktop → **File → Clone repository…** → select
   `akinayturan/alkebula` → Clone
3. Make your changes (edit files, add PDFs to `public/articles/…`, update
   `src/lib/content.json`)
4. Write a summary in the **Commit** box → **Commit to main** →
   **Push origin**
5. Tell the owner — publishing takes one command on his side
   (`npx vercel --prod`). Once the repository is linked to the Vercel
   project, pushes go live automatically and this last step disappears.

## Structure

```
src/
  app/
    page.tsx                 # Home
    articles/page.tsx        # All articles + search/filter
    archives/page.tsx        # Issues archive
    issue/[slug]/page.tsx    # Issue detail
    article/[slug]/page.tsx  # Article detail (abstract + PDF)
    about/ editorial-team/ submissions/ privacy/ contact/ search/
  components/                # Header, Footer, ArticlesExplorer
  lib/content.ts             # Typed content access helpers
  lib/content.json           # Migrated journal content
public/
  articles/<id>/*.pdf        # Full-text PDFs
  covers/*.png               # Issue covers + logo
scripts/build_content.py     # OJS → content.json migration script
```

## License

Content © the respective authors and the journal. Open access.
