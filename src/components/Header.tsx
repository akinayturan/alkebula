import Link from "next/link";
import { site, getCurrentIssue } from "@/lib/content";

export default function Header() {
  const journal = site.journal;
  const current = getCurrentIssue();

  return (
    <header className="site-header">
      <div className="container">
        <div className="header-top">
          {journal.logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={journal.logoUrl}
              alt={`${journal.name} logo`}
              className="header-logo"
            />
          ) : (
            <div className="header-logo" />
          )}
          <div className="header-titles">
            <h1>
              <Link href="/" style={{ color: "inherit" }}>
                {journal.name}
              </Link>
              {journal.onlineIssn ? (
                <span className="issn-badge">e-ISSN {journal.onlineIssn}</span>
              ) : null}
            </h1>
            <p>{journal.acronym} — Open Access Journal</p>
          </div>
        </div>
      </div>
      <nav className="main-nav" aria-label="Main navigation">
        <div className="container">
          <ul>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/articles">Articles</Link>
            </li>
            <li>
              <Link href="/archives">Archives</Link>
            </li>
            {current ? (
              <li>
                <Link href={`/issue/${current.slug}`}>Current Issue</Link>
              </li>
            ) : null}
            <li>
              <Link href="/about">About the Journal</Link>
            </li>
            <li>
              <Link href="/editorial-team">Editorial Team</Link>
            </li>
            <li>
              <Link href="/submissions">Submissions</Link>
            </li>
            <li>
              <Link href="/search">Search</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
