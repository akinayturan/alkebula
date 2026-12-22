import Link from "next/link";
import {
  site,
  getCurrentIssue,
  issueLabel,
  issueHeading,
  authorList,
  stripHtml,
  allIssues,
} from "@/lib/content";

export default function HomePage() {
  const journal = site.journal;
  const current = getCurrentIssue();
  const issues = allIssues();
  const recent = issues.filter((i) => i.id !== current?.id).slice(0, 4);
  const totalArticles = site.articles.filter((a) => a.status === "3").length;

  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero-inner">
            <div>
              <h2>West and East African Studies</h2>
              <p>{stripHtml(journal.description).slice(0, 320)}…</p>
              <div className="hero-actions">
                {current ? (
                  <Link href={`/issue/${current.slug}`} className="btn btn-primary">
                    Read Current Issue
                  </Link>
                ) : null}
                <Link href="/archives" className="btn btn-outline">
                  Browse Archives
                </Link>
                <Link href="/articles" className="btn btn-outline">
                  All Articles ({totalArticles})
                </Link>
              </div>
            </div>
            {current && current.coverUrl ? (
              <div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={current.coverUrl}
                  alt={`Cover of ${issueHeading(current)}`}
                  style={{
                    borderRadius: "12px",
                    border: "1px solid var(--border)",
                    boxShadow: "0 16px 40px rgba(15,76,58,0.18)",
                    maxWidth: 320,
                    margin: "0 auto",
                    display: "block",
                  }}
                />
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {current ? (
        <section className="section">
          <div className="container">
            <h2 className="section-title">Current Issue</h2>
            <p className="section-sub">
              {issueLabel(current)}
              {current.title ? ` — ${current.title}` : ""}
            </p>
            <div className="issue-layout">
              <div className="issue-side">
                {current.coverUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={current.coverUrl} alt={issueHeading(current)} className="issue-cover" />
                ) : (
                  <div className="issue-cover-placeholder">{journal.acronym}</div>
                )}
                <div style={{ marginTop: 14 }}>
                  <Link href={`/issue/${current.slug}`} className="btn btn-primary" style={{ width: "100%", textAlign: "center" }}>
                    View Issue
                  </Link>
                </div>
              </div>
              <div>
                {current.articles.length === 0 ? (
                  <p className="section-sub">No articles in this issue yet.</p>
                ) : (
                  current.articles.map((article) => (
                    <article key={article.id} className="article-item">
                      <h3>
                        <Link href={`/article/${article.slug}`}>{article.title}</Link>
                      </h3>
                      <p className="article-authors">{authorList(article.authors)}</p>
                      <p className="article-abstract-preview">
                        {stripHtml(article.abstract).slice(0, 220)}
                        {stripHtml(article.abstract).length > 220 ? "…" : ""}
                      </p>
                      <div className="article-links">
                        <Link href={`/article/${article.slug}`} className="tag">
                          Read more
                        </Link>
                        {article.files
                          .filter((f) => f.mimetype === "application/pdf" || f.url.endsWith(".pdf"))
                          .map((f) => (
                            <a key={f.url} href={f.url} target="_blank" rel="noopener" className="btn-pdf">
                              Download PDF
                            </a>
                          ))}
                      </div>
                    </article>
                  ))
                )}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">Recent Issues</h2>
          <p className="section-sub">
            Browse past volumes and issues of {journal.acronym}.
          </p>
          <div className="card-grid">
            {recent.map((issue) => (
              <Link key={issue.id} href={`/issue/${issue.slug}`} className="issue-card">
                {issue.coverUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={issue.coverUrl} alt={issueHeading(issue)} className="issue-cover" />
                ) : (
                  <div className="issue-cover-placeholder">
                    {journal.acronym}
                    <br />
                    {issueLabel(issue)}
                  </div>
                )}
                <div className="issue-card-body">
                  <h3>{issueTitle(issue)}</h3>
                  <p className="meta">
                    {issueLabel(issue)} · {issue.articles.length} articles
                  </p>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ marginTop: 24 }}>
            <Link href="/archives" className="btn btn-outline">
              View all issues
            </Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div
            style={{
              background: "var(--primary-light)",
              borderRadius: "var(--radius)",
              padding: "30px 34px",
            }}
          >
            <h2 className="section-title">About the Journal</h2>
            <p style={{ color: "var(--ink)", maxWidth: 820 }}>
              {stripHtml(journal.about).slice(0, 480)}…
            </p>
            <Link href="/about" className="btn btn-primary">
              Read more about the journal
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function issueTitle(issue: { volume: string; number: string; year: string; title: string }) {
  const label = [issue.volume ? `Vol. ${issue.volume}` : null, issue.number ? `No. ${issue.number}` : null]
    .filter(Boolean)
    .join(" ");
  return issue.title ? `${label} — ${issue.title}` : label || "Issue";
}
