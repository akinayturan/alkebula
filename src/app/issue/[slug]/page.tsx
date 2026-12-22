import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  site,
  getIssueBySlug,
  issueLabel,
  authorList,
  stripHtml,
  allIssues,
} from "@/lib/content";

export function generateStaticParams() {
  return site.issues.map((issue) => ({ slug: issue.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const issue = getIssueBySlug(slug);
  if (!issue) return {};
  return {
    title: `${issueLabel(issue)}${issue.title ? ` — ${issue.title}` : ""}`,
  };
}

export default async function IssuePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const issue = getIssueBySlug(slug);
  if (!issue) notFound();

  const journal = site.journal;
  const issues = allIssues();
  const idx = issues.findIndex((i) => i.id === issue.id);
  const prev = idx > 0 ? issues[idx - 1] : null;
  const next = idx < issues.length - 1 ? issues[idx + 1] : null;

  return (
    <>
      <div className="page-head">
        <div className="container">
          <div style={{ fontSize: "0.86rem", marginBottom: 10 }}>
            <Link href="/archives">Archives</Link> / {issueLabel(issue)}
          </div>
          <h1>
            {issueLabel(issue)}
            {issue.title ? ` — ${issue.title}` : ""}
          </h1>
          <p>
            {issue.articles.length} articles
            {issue.datePublished
              ? ` · Published ${new Date(issue.datePublished).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}`
              : ""}
          </p>
        </div>
      </div>

      <div className="container">
        <div className="issue-layout">
          <div className="issue-side">
            {issue.coverUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={issue.coverUrl} alt={issueLabel(issue)} className="issue-cover" />
            ) : (
              <div className="issue-cover-placeholder">
                {journal.acronym}
                <br />
                {issueLabel(issue)}
              </div>
            )}
            {issue.description && stripHtml(issue.description) ? (
              <p style={{ color: "var(--muted)", fontSize: "0.86rem", marginTop: 14 }}>
                {stripHtml(issue.description)}
              </p>
            ) : null}
          </div>

          <div>
            {issue.articles.length === 0 ? (
              <p className="section-sub">No articles in this issue.</p>
            ) : (
              issue.articles.map((article) => (
                <article key={article.id} className="article-item">
                  <h3>
                    <Link href={`/article/${article.slug}`}>{article.title}</Link>
                  </h3>
                  <p className="article-authors">{authorList(article.authors)}</p>
                  {article.abstract ? (
                    <p className="article-abstract-preview">
                      {stripHtml(article.abstract).slice(0, 260)}
                      {stripHtml(article.abstract).length > 260 ? "…" : ""}
                    </p>
                  ) : null}
                  <div className="article-links">
                    {article.pages ? (
                      <span className="tag">pp. {article.pages}</span>
                    ) : null}
                    <Link href={`/article/${article.slug}`} className="tag">
                      Read more
                    </Link>
                    {article.files.map((f) => (
                      <a
                        key={f.url}
                        href={f.url}
                        target="_blank"
                        rel="noopener"
                        className="btn-pdf"
                      >
                        {f.mimetype === "application/pdf" || f.url.endsWith(".pdf")
                          ? "Download PDF"
                          : `Download ${f.label}`}
                      </a>
                    ))}
                  </div>
                </article>
              ))
            )}

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: 24,
                gap: 12,
              }}
            >
              <div>
                {next ? (
                  <Link href={`/issue/${next.slug}`} className="btn btn-outline">
                    ← {issueLabel(next)}
                  </Link>
                ) : null}
              </div>
              <div>
                {prev ? (
                  <Link href={`/issue/${prev.slug}`} className="btn btn-outline">
                    {issueLabel(prev)} →
                  </Link>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
