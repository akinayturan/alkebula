import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "About the Journal",
};

export default function AboutPage() {
  const j = site.journal;
  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>About the Journal</h1>
          <p>{j.name}</p>
        </div>
      </div>
      <div className="container" style={{ padding: "34px 20px" }}>
        <div className="prose">
          <div dangerouslySetInnerHTML={{ __html: j.about }} />

          {j.openAccessPolicy ? (
            <>
              <h2>Open Access Policy</h2>
              <div dangerouslySetInnerHTML={{ __html: j.openAccessPolicy }} />
            </>
          ) : null}

          {j.readerInformation ? (
            <>
              <h2>Reader Information</h2>
              <div dangerouslySetInnerHTML={{ __html: j.readerInformation }} />
            </>
          ) : null}

          {j.librarianInformation ? (
            <>
              <h2>Librarian Information</h2>
              <div dangerouslySetInnerHTML={{ __html: j.librarianInformation }} />
            </>
          ) : null}
        </div>

        <div
          style={{
            marginTop: 30,
            display: "flex",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <Link href="/submissions" className="btn btn-primary">
            Submit an Article
          </Link>
          <Link href="/editorial-team" className="btn btn-outline">
            Editorial Team
          </Link>
          <Link href="/archives" className="btn btn-outline">
            Browse Archives
          </Link>
        </div>
      </div>
    </>
  );
}
