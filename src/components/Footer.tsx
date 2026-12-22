import Link from "next/link";
import { site } from "@/lib/content";

export default function Footer() {
  const journal = site.journal;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4>{journal.name}</h4>
            <p style={{ fontSize: "0.9rem", margin: 0 }}>
              {journal.publisherInstitution ||
                "Department of Philosophy, University of Calabar, Nigeria"}
            </p>
            {journal.onlineIssn ? (
              <p style={{ fontSize: "0.9rem", margin: "8px 0 0" }}>
                e-ISSN: {journal.onlineIssn}
              </p>
            ) : null}
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li>
                <Link href="/articles">All Articles</Link>
              </li>
              <li>
                <Link href="/archives">Archives</Link>
              </li>
              <li>
                <Link href="/about">About the Journal</Link>
              </li>
              <li>
                <Link href="/editorial-team">Editorial Team</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Information</h4>
            <ul>
              <li>
                <Link href="/submissions">Author Guidelines</Link>
              </li>
              <li>
                <Link href="/privacy">Privacy Statement</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
              <li>
                <Link href="/search">Search</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          © {new Date().getFullYear()} {journal.name}. All rights reserved. Open
          access content.
        </div>
      </div>
    </footer>
  );
}
