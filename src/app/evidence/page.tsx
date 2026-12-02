import Link from "next/link";
import { AMAZON_PRODUCT, AMAZON_REVIEWS, amazonUrl, BRAND_REVIEWS, feedUrl, INTERVIEW_QUOTES, pageUrl } from "@/lib/evidence";

export const metadata = { title: "Evidence: every quote and where it came from" };

export default function Evidence() {
  return (
    <>
      <header className="bar">
        <div className="bar-in story-bar">
          <Link href="/" className="mark">Progress<span>for Be Bodywise</span></Link>
          <Link href="/" className="link small">Back to the case study</Link>
        </div>
      </header>
      <main className="story evidence-page">
        <section className="stack exec" aria-labelledby="e-h">
          <h1 id="e-h" className="hero-head">Every quote, and where it came from.</h1>
          <p className="lead muted">Collected on 29 November 2026. Review text is shown exactly as written, typos included.</p>
        </section>

        <section className="band stack" aria-labelledby="b-h">
          <h2 id="b-h" className="sec-head">Be Bodywise reviews</h2>
          <p className="muted">To check one on the site: open the product&apos;s reviews and sort by Lowest Rating. Each of these is in the first five. Or open the brand&apos;s review feed, which lists it by its review ID.</p>
          <div className="ev-grid">
            {BRAND_REVIEWS.map((r) => (
              <article key={r.id} id={`r-${r.id}`} className="flat stack ev-card">
                <div className="person-tags"><span className="tag">{r.rating} stars</span><span className="tag">{r.date}</span><span className="tag">Review ID {r.id}</span></div>
                <h3>{r.product}</h3>
                <blockquote className="ev-text">{r.text}</blockquote>
                <div className="row">
                  <a className="link small" href={feedUrl(r)} target="_blank" rel="noreferrer">Exact review in the brand&apos;s feed</a>
                  <a className="link small" href={pageUrl(r)} target="_blank" rel="noreferrer">Product reviews page</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="band stack" aria-labelledby="a-h">
          <h2 id="a-h" className="sec-head">Amazon.in reviews: how long the roll-on took</h2>
          <p className="muted">All on the <a href={AMAZON_PRODUCT} target="_blank" rel="noreferrer">4% AHA BHA Underarm Roll-On page</a>, under Top reviews. Amazon asks signed-out visitors to sign in before opening a single review.</p>
          <div className="ev-grid">
            {AMAZON_REVIEWS.map((r) => (
              <article key={r.id} id={`a-${r.id}`} className="flat stack ev-card">
                <div className="person-tags"><span className="tag">{r.rating} stars</span><span className="tag">{r.where}, {r.date}</span><span className="tag">Took: {r.took}</span></div>
                <blockquote className="ev-text">&ldquo;{r.excerpt}&rdquo;</blockquote>
                <a className="link small" href={amazonUrl(r.id)} target="_blank" rel="noreferrer">Open review {r.id} on Amazon.in</a>
              </article>
            ))}
          </div>
        </section>

        <section className="band stack" aria-labelledby="i-h">
          <h2 id="i-h" className="sec-head">Customer interviews</h2>
          <p className="muted">Eight Be Bodywise customers aged 19 to 22, written answers plus follow-up chats, November and December 2026. Names, phone numbers and full answers are in the Part 1 submission, shared with each customer&apos;s consent.</p>
          <div className="ev-grid">
            {INTERVIEW_QUOTES.map((q) => (
              <article key={q.quote} id={`i-${q.who.toLowerCase().replace(/ /g, "-")}`} className="flat stack ev-card">
                <h3>{q.who}</h3>
                <blockquote className="ev-text">&ldquo;{q.quote}&rdquo;</blockquote>
                <p className="small muted">{q.context}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <footer className="foot">A student concept for the Mosaic Fellowship, not an official Be Bodywise app.</footer>
    </>
  );
}
