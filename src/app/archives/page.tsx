import Link from "next/link";
import type { Metadata } from "next";
import { site, allIssues, issueLabel, authorList } from "@/lib/content";

export const metadata: Metadata = {
  title: "Archives",
};

export default function ArchivesPage() {
  const issues = allIssues();
  const journal = site.journal;

  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>Archives</h1>
          <p>All published volumes and issues of {journal.name}.</p>
        </div>
      </div>
      <div className="container">
        {issues.map((issue) => (
          <section key={issue.id} className="section" style={{ borderBottom: "1px solid var(--border)" }}>
            <div className="issue-layout" style={{ padding: "0 0 10px" }}>
              <div className="issue-side">
                <Link href={`/issue/${issue.slug}`}>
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
                </Link>
              </div>
              <div>
                <h2 className="section-title" style={{ marginTop: 0 }}>
                  <Link href={`/issue/${issue.slug}`}>
                    {issueLabel(issue)}
                    {issue.title ? ` — ${issue.title}` : ""}
                  </Link>
                </h2>
                <p className="section-sub">
                  {issue.articles.length} articles
                  {issue.datePublished
                    ? ` · Published ${new Date(issue.datePublished).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}`
                    : ""}
                </p>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {issue.articles.map((a) => (
                    <li key={a.id} style={{ marginBottom: 10 }}>
                      <Link href={`/article/${a.slug}`} style={{ fontWeight: 600 }}>
                        {a.title}
                      </Link>
                      <div style={{ color: "var(--muted)", fontSize: "0.85rem" }}>
                        {authorList(a.authors)}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
