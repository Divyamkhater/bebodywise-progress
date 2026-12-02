import Link from "next/link";

export default function NotFound() {
  return (
    <main className="narrow stack" style={{ paddingTop: "var(--space-3xl)" }}>
      <h1 className="title">This page doesn&apos;t exist.</h1>
      <p className="muted">The link may be mistyped.</p>
      <div className="row">
        <Link href="/" className="btn">Go to the case study</Link>
        <Link href="/app/demo" className="btn btn--clear">Open the demo</Link>
      </div>
    </main>
  );
}
