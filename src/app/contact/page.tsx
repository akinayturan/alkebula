import type { Metadata } from "next";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  const j = site.journal;
  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>Contact</h1>
          <p>Get in touch with the journal editorial office</p>
        </div>
      </div>
      <div className="container" style={{ padding: "34px 20px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 20,
            maxWidth: 900,
          }}
        >
          <div
            style={{
              background: "var(--white)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius)",
              padding: "22px 26px",
            }}
          >
            <h2 style={{ marginTop: 0, fontSize: "1.15rem" }}>Principal Contact</h2>
            {j.contactName ? (
              <p style={{ margin: "0 0 6px", fontWeight: 600 }}>{j.contactName}</p>
            ) : null}
            {j.contactAffiliation ? (
              <p style={{ margin: "0 0 6px", color: "var(--muted)" }}>
                {j.contactAffiliation}
              </p>
            ) : null}
            {j.contactEmail ? (
              <p style={{ margin: "0 0 6px" }}>
                <a href={`mailto:${j.contactEmail}`}>{j.contactEmail}</a>
              </p>
            ) : null}
            {j.contactPhone ? (
              <p style={{ margin: "0 0 6px", color: "var(--muted)" }}>
                {j.contactPhone}
              </p>
            ) : null}
          </div>

          <div
            style={{
              background: "var(--white)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius)",
              padding: "22px 26px",
            }}
          >
            <h2 style={{ marginTop: 0, fontSize: "1.15rem" }}>Support</h2>
            {j.supportName ? (
              <p style={{ margin: "0 0 6px", fontWeight: 600 }}>{j.supportName}</p>
            ) : null}
            {j.supportEmail ? (
              <p style={{ margin: "0 0 6px" }}>
                <a href={`mailto:${j.supportEmail}`}>{j.supportEmail}</a>
              </p>
            ) : null}
            {j.publisherInstitution ? (
              <p style={{ margin: "0 0 6px", color: "var(--muted)" }}>
                {j.publisherInstitution}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </>
  );
}
