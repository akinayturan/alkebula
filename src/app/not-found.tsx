import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container" style={{ padding: "80px 20px", textAlign: "center" }}>
      <h1 style={{ fontSize: "3rem", margin: 0 }}>404</h1>
      <p style={{ color: "var(--muted)", fontSize: "1.1rem" }}>
        The page you are looking for could not be found.
      </p>
      <Link href="/" className="btn btn-primary">
        Back to home
      </Link>
    </div>
  );
}
