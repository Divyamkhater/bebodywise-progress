import Link from "next/link";

export default function AppLayout({ children }: LayoutProps<"/app">) {
  return (
    <>
      <header className="bar">
        <div className="bar-in">
          <Link href="/app" className="mark">
            Progress<span>for Be Bodywise</span>
          </Link>
          <Link href="/" className="link small">Back to the case study</Link>
        </div>
      </header>
      {children}
      <footer className="foot">
        A student concept for the Mosaic Fellowship, not an official Be Bodywise app. Your photos and data stay on this device. Photos leave it only when you ask for an AI comparison.
      </footer>
    </>
  );
}
