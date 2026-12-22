import type { Metadata } from "next";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Statement",
};

export default function PrivacyPage() {
  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>Privacy Statement</h1>
          <p>{site.journal.name}</p>
        </div>
      </div>
      <div className="container" style={{ padding: "34px 20px" }}>
        <div
          className="prose"
          dangerouslySetInnerHTML={{ __html: site.journal.privacyStatement }}
        />
      </div>
    </>
  );
}
