"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

export type Item = {
  id: string;
  slug: string;
  title: string;
  authors: string;
  abstract: string;
  year: string;
  issueLabel: string;
  issueSlug: string | null;
  pdf: string | null;
  pages: string;
  issueId: string;
};

export default function ArticlesExplorer({ items }: { items: Item[] }) {
  const [query, setQuery] = useState("");
  const [issueFilter, setIssueFilter] = useState("all");

  const issues = useMemo(() => {
    const map = new Map<string, string>();
    items.forEach((i) => {
      if (i.issueId) map.set(i.issueId, i.issueLabel);
    });
    return Array.from(map.entries());
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((i) => {
      if (issueFilter !== "all" && i.issueId !== issueFilter) return false;
      if (!q) return true;
      return (
        i.title.toLowerCase().includes(q) ||
        i.authors.toLowerCase().includes(q) ||
        i.abstract.toLowerCase().includes(q)
      );
    });
  }, [items, query, issueFilter]);

  return (
    <>
      <div className="search-box">
        <input
          type="search"
          className="search-input"
          placeholder="Search by title, author or abstract…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search articles"
        />
      </div>
      <div style={{ marginBottom: 18 }}>
        <select
          className="search-input"
          style={{ maxWidth: 320 }}
          value={issueFilter}
          onChange={(e) => setIssueFilter(e.target.value)}
          aria-label="Filter by issue"
        >
          <option value="all">All issues</option>
          {issues.map(([id, label]) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <p className="section-sub">
        Showing {filtered.length} of {items.length} articles.
      </p>

      {filtered.map((i) => (
        <article key={i.id} className="article-item">
          <h3>
            <Link href={`/article/${i.slug}`}>{i.title}</Link>
          </h3>
          <p className="article-authors">{i.authors}</p>
          {i.abstract ? (
            <p className="article-abstract-preview">
              {i.abstract.slice(0, 220)}
              {i.abstract.length > 220 ? "…" : ""}
            </p>
          ) : null}
          <div className="article-links">
            {i.issueLabel ? (
              i.issueSlug ? (
                <Link href={`/issue/${i.issueSlug}`} className="tag">
                  {i.issueLabel}
                </Link>
              ) : (
                <span className="tag">{i.issueLabel}</span>
              )
            ) : null}
            {i.pages ? <span className="tag">pp. {i.pages}</span> : null}
            <Link href={`/article/${i.slug}`} className="tag">
              Read more
            </Link>
            {i.pdf ? (
              <a href={i.pdf} target="_blank" rel="noopener" className="btn-pdf">
                Download PDF
              </a>
            ) : null}
          </div>
        </article>
      ))}
    </>
  );
}
