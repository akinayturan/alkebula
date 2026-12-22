import type { Metadata } from "next";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Submissions",
};

export default function SubmissionsPage() {
  const j = site.journal;
  const checklist = [...(j.submissionChecklist || [])].sort(
    (a, b) => (a.order || 0) - (b.order || 0)
  );

  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>Submissions</h1>
          <p>Author guidelines and submission information</p>
        </div>
      </div>
      <div className="container" style={{ padding: "34px 20px" }}>
        <div className="prose">
          {j.authorInformation ? (
            <div dangerouslySetInnerHTML={{ __html: j.authorInformation }} />
          ) : null}

          {checklist.length > 0 ? (
            <>
              <h2>Submission Checklist</h2>
              <div
                style={{
                  background: "var(--white)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius)",
                  padding: "22px 28px",
                }}
              >
                <p style={{ marginTop: 0 }}>
                  As part of the submission process, authors are required to
                  check their submission&apos;s compliance with the following
                  items:
                </p>
                <ol>
                  {checklist.map((item) => (
                    <li key={item.order}>{item.content}</li>
                  ))}
                </ol>
              </div>
            </>
          ) : null}

          {j.openAccessPolicy ? (
            <>
              <h2>Open Access</h2>
              <div dangerouslySetInnerHTML={{ __html: j.openAccessPolicy }} />
            </>
          ) : null}
        </div>
      </div>
    </>
  );
}
