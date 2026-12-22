import type { Metadata } from "next";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Editorial Team",
};

export default function EditorialTeamPage() {
  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>Editorial Team</h1>
          <p>{site.journal.name}</p>
        </div>
      </div>
      <div className="container" style={{ padding: "34px 20px" }}>
        <div
          className="prose"
          style={{
            background: "var(--white)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            padding: "28px 32px",
          }}
          dangerouslySetInnerHTML={{ __html: site.journal.editorialTeam }}
        />
      </div>
    </>
  );
}
