import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { site, getArticleBySlug, issueLabel } from "@/lib/content";

export function generateStaticParams() {
  const all = [...site.articles, ...site.unassigned];
  return all.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.abstract.replace(/<[^>]*>/g, " ").slice(0, 160),
  };
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || "")
    .join("");
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const issue = article.issueId
    ? site.issues.find((i) => i.id === article.issueId) || null
    : null;

  return (
    <div className="container">
      <article className="article-detail">
        <div className="breadcrumb">
          <Link href="/articles">Articles</Link> /{" "}
          {issue ? <Link href={`/issue/${issue.slug}`}>{issueLabel(issue)}</Link> : "Unassigned"}
        </div>

        <h1>{article.title}</h1>
        {article.subtitle ? <p className="subtitle">{article.subtitle}</p> : null}
        {article.prefix ? <p className="subtitle">{article.prefix}</p> : null}

        <div className="author-list">
          {article.authors.map((a) => (
            <div key={a.id} className="author-card">
              <div className="author-avatar">{initials(a.fullName || a.familyName)}</div>
              <div>
                <div className="name">{a.fullName || a.familyName}</div>
                {a.affiliation ? <div className="affil">{a.affiliation}</div> : null}
                {a.orcid ? (
                  <div className="affil">ORCID: {a.orcid}</div>
                ) : null}
              </div>
            </div>
          ))}
        </div>

        {article.abstract ? (
          <div className="abstract-box">
            <h2>Abstract</h2>
            <div
              className="prose"
              dangerouslySetInnerHTML={{ __html: article.abstract }}
            />
          </div>
        ) : null}

        <div className="meta-grid">
          {article.pages ? (
            <div className="meta-item">
              <div className="label">Pages</div>
              <div className="value">pp. {article.pages}</div>
            </div>
          ) : null}
          {article.copyrightYear ? (
            <div className="meta-item">
              <div className="label">Year</div>
              <div className="value">{article.copyrightYear}</div>
            </div>
          ) : null}
          {issue ? (
            <div className="meta-item">
              <div className="label">Issue</div>
              <div className="value">
                <Link href={`/issue/${issue.slug}`}>{issueLabel(issue)}</Link>
              </div>
            </div>
          ) : null}
          {article.datePublished ? (
            <div className="meta-item">
              <div className="label">Published</div>
              <div className="value">
                {new Date(article.datePublished).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </div>
            </div>
          ) : null}
          {article.copyrightHolder ? (
            <div className="meta-item">
              <div className="label">Copyright</div>
              <div className="value">{article.copyrightHolder}</div>
            </div>
          ) : null}
        </div>

        {article.files.length > 0 ? (
          <div className="download-box">
            <div>
              <strong>Full text</strong>
              <div style={{ color: "var(--muted)", fontSize: "0.86rem" }}>
                Available as {article.files.map((f) => f.label).join(", ")}
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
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
          </div>
        ) : (
          <div className="download-box">
            <div style={{ color: "var(--muted)" }}>
              Full-text file is not available for this article.
            </div>
          </div>
        )}

        <div style={{ marginTop: 30 }}>
          <Link href="/articles" className="btn btn-outline">
            ← Back to all articles
          </Link>
        </div>
      </article>
    </div>
  );
}
