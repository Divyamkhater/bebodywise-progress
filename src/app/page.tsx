import Link from "next/link";
import { Bars, Matrix, TimeBars } from "@/components/Charts";
import { Chain, Flywheel } from "@/components/Diagrams";
import { CountUp, Marquee, Spotlight } from "@/components/Motion";
import { SectionNav } from "@/components/SectionNav";
import { Water } from "@/components/Water";
import { product } from "@/lib/products";
import { checkout, rates } from "@/lib/state";

// The case study the evaluator lands on. Every figure comes from our research: interviews.md, reviews/FINDINGS.md, SOURCES.md.
const REVIEWS = "https://bebodywise.com/product/1-salicylic-acid-body-wash/all-reviews";
const AMAZON = "https://www.amazon.in/dp/B0CXPHTYF4";
const NAV = [
  { id: "overview", label: "Overview" },
  { id: "interviews", label: "Interviews" },
  { id: "online", label: "Online" },
  { id: "why", label: "Why they leave" },
  { id: "solution", label: "Solution" },
  { id: "try", label: "Try it" },
];
const PEOPLE = [
  { name: "Customer 1", concern: "Hair thinning and pigmentation", uses: "Hair roll-on, underarm roll-on, pigmentation cream", score: "8/10", reorder: "Reordered", quote: "She expected “6 months tops”. It took “more than a year”." },
  { name: "Customer 2", concern: "Underarm pigmentation", uses: "Sweat Control Roll-On", score: "7/10", reorder: "Stopped", quote: "“I simply didn't feel the need to spend on another bottle.”" },
  { name: "Customer 3", concern: "Strawberry skin", uses: "1% Salicylic Acid Body Wash", score: "8/10", reorder: "Hasn't yet", quote: "“A simple progress check-in after a few weeks.”" },
  { name: "Customer 4", concern: "Underarm pigmentation", uses: "Sweat Control Roll-On", score: "9.5/10", reorder: "Stopped", quote: "“I’ve not reordered because I don’t need it.”" },
  { name: "Customer 5", concern: "Hair density", uses: "Hair growth roll-on serum", score: "6/10", reorder: "Hasn't yet", quote: "“Clearer communication around expected results and realistic timelines.”" },
  { name: "Customer 6", concern: "Underarm and body care", uses: "Underarm roll-on and body wash", score: "8/10", reorder: "Hasn't yet", quote: "“Follow up with customers after a few weeks to understand how the products are working.”" },
  { name: "Customer 7", concern: "Hair fall and thinning", uses: "Hair growth serum and supplements", score: "7/10", reorder: "Hasn't yet", quote: "“I’d love a personalised progress tracker.”" },
  { name: "Customer 8", concern: "Everyday sun protection", uses: "Sunscreen", score: "8.5/10", reorder: "Switched", quote: "Happy with it. Switched when her dermatologist suggested a sunscreen for acne-prone skin." },
];

const CONSIDERED = [
  { p: "Price and discounts", v: "A symptom. Customer 2: price wasn't why she stopped." },
  { p: "Forgetting to apply", v: "Real, but a reminder alone fixes the symptom." },
  { p: "Choosing the right product", v: "Seven of eight chose well on their own. Only Customer 8 switched, on a dermatologist’s advice." },
  { p: "Invisible progress on a long timeline", v: "Chosen. It drives the reorder decision.", chosen: true },
];

const PARTS = [
  { t: "A timeline for every product", d: "Cited, week by week, with what's normal and when to worry." },
  { t: "Your own before and after", d: "Day-1 photo, check-ins every two weeks, an AI note on what changed." },
  { t: "Streaks that pay", d: "Glow for every consistent day, used straight at checkout." },
  { t: "A circle of friends", d: "Invite friends on WhatsApp and keep each other going." },
];

export default function Story() {
  const roll = product("roll-on-4")!;
  const r = rates(roll);
  // A full pack used every day: daily Glow, every 7-day streak, every 2-week check-in and one invite.
  const earned = r.daily * roll.packDays + r.streak7 * Math.floor(roll.packDays / 7) + r.checkIn * Math.floor(roll.packDays / 14) + r.invite;
  const bill = checkout(roll, earned);
  return (
    <>
      <header className="bar">
        <div className="bar-in story-bar">
          <span className="mark">Progress<span>for Be Bodywise</span></span>
          <div className="row"><Link href="/built" className="link small nowrap hide-sm">What we built</Link><Link href="/app/demo" className="btn nowrap">Try the demo</Link></div>
        </div>
        <SectionNav items={NAV} />
      </header>
      <Spotlight />

      <main className="story">
        <section id="overview" className="hero" aria-labelledby="hero">
          <div className="stack hero-text">
            <h1 id="hero" className="hero-head">Results take months. Customers quit in weeks.</h1>
            <p className="lead muted">What 8 customers and 1,229 reviews told us, and what we built.</p>
            <div className="row">
              <a href="#interviews" className="btn">See what we found</a>
              <a href="#try" className="btn btn--clear">Try the solution</a>
            </div>
          </div>
          <div className="lit hero-card" aria-label="Preview of the tracker">
            <Water />
            <div className="clear stack">
              <p className="label">4% AHA BHA Underarm Roll-On</p>
              <div className="row" style={{ alignItems: "baseline" }}>
                <span className="big-num">Week 6</span><span className="muted">of about 12</span>
              </div>
              <div className="meter" aria-hidden="true"><span style={{ transform: "scaleX(0.5)" }} /></div>
              <p><strong>The quiet stretch.</strong> Change is slow and easy to miss. Most people give up here.</p>
              <div className="tick" aria-hidden="true">
                <span className="tick-box" data-done><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
                <span className="tick-text">Used it today</span><span className="tick-pts">+{r.daily} Glow</span>
              </div>
            </div>
          </div>
        </section>

        <div className="figures glance">
          <div className="figure-in"><span className="fig">0 of <CountUp to={1229} /></span><p>Be Bodywise reviews with a reply from the brand.</p></div>
          <div className="figure-in"><span className="fig">1 in 3</span><p>3-star reviews that are about waiting for results.</p></div>
          <div className="figure-in"><span className="fig">8 of 8</span><p>Customers we interviewed who were never given a realistic timeline.</p></div>
        </div>

        <section id="interviews" className="band stack" aria-labelledby="int-h">
          <h2 id="int-h" className="sec-head">What 8 customers told us</h2>
          <p className="muted">Eight Be Bodywise customers aged 19 to 22. Written answers to 20 questions plus follow-up chats, November and December 2026, shared with consent.</p>
          <div className="people">
            {PEOPLE.map((p) => (
              <article key={p.name} className="flat person" data-spot>
                <h3>{p.name}</h3>
                <span className="person-tags"><span className="tag">{p.score}</span><span className="tag">{p.reorder}</span></span>
                <p className="small muted">{p.concern}<br />Uses: {p.uses}</p>
                <p className="person-quote">{p.quote}</p>
              </article>
            ))}
          </div>
          <p className="callout">Among the seven on slow-acting products, two stopped for opposite reasons. Customer 2 didn&apos;t see enough change. Customer 4 saw so much she felt done, though the brand says to keep going to hold results. Neither was guided on what comes next. Customer 5 and Customer 6, who haven&apos;t reordered yet, both asked for exactly that: realistic timelines and a follow-up after a few weeks. Customer 7, the only one who used the online assessment, still asked for “a personalised progress tracker”. Customer 8&apos;s sunscreen works from day 1, so she never waited for results. Nobody told her what to expect either, and she left only because her dermatologist suggested a formula for acne-prone skin.</p>
          <h3 className="sub-head">The same patterns, again and again</h3>
          <p className="small muted">C1 to C8 are customers 1 to 8 above. Names are left out for privacy.</p>
          <Matrix
            people={PEOPLE.map((_, i) => `C${i + 1}`)}
            rows={[
              { label: "Never given a realistic timeline", hits: [true, true, true, true, true, true, true, true] },
              { label: "Skipped days", hits: [true, true, true, true, true, true, true, true] },
              { label: "Judged progress only by eye or feel", hits: [false, true, true, true, true, true, true, true] },
              { label: "Hasn’t reordered (yet)", hits: [false, true, true, true, true, true, true, true] },
              { label: "Never used the assessment or an expert", hits: [true, true, true, true, true, true, false, true] },
              { label: "Asked for check-ins after buying", hits: [false, true, true, true, false, true, true, false] },
              { label: "Asked for personalised guidance", hits: [false, false, true, false, false, true, true, true] },
              { label: "Asked for offers or discounts", hits: [true, true, false, false, false, false, false, false] },
            ]}
          />
        </section>

        <section id="online" className="band stack" aria-labelledby="on-h">
          <h2 id="on-h" className="sec-head">What 1,229 reviews say</h2>
          <p className="muted">We collected every low-rated and 100 recent reviews across 10 products from <a href={REVIEWS} target="_blank" rel="noreferrer">bebodywise.com</a>, and read the roll-on&apos;s page on <a href={AMAZON} target="_blank" rel="noreferrer">Amazon.in</a>.</p>
          <div className="charts">
            <Bars
              caption="What 380 three-star reviews on bebodywise.com talk about (keyword-tagged, so counts are rough)"
              rows={[
                { label: "No result yet, or waiting", value: 125, note: "33% of 3-star reviews" },
                { label: "Irritation or dryness", value: 37 },
                { label: "Questions nobody answered", value: 28 },
                { label: "Price or value", value: 18 },
                { label: "Bottle runs out too fast", value: 5 },
              ]}
            />
            <Bars
              unit="%"
              max={10}
              caption="Share of 1 and 2-star ratings: the same brand on two sites"
              rows={[
                { label: "Amazon.in, underarm roll-on", value: 9, note: "of 18,349 ratings" },
                { label: "bebodywise.com, body wash", value: 0, note: "of 2,234 reviews: the brand site shows none" },
              ]}
            />
          </div>
          <TimeBars
            caption="Same underarm roll-on, very different timelines: how long Amazon reviewers and Customer 1 say it took (log scale)"
            rows={[
              { who: "Amazon reviewer", weeks: 1.3, said: "7 to 10 days", href: "/evidence#a-R22054B7UGVMAR" },
              { who: "Amazon reviewer", weeks: 3, said: "3 weeks", href: "/evidence#a-RXLH882P4QQ4N" },
              { who: "Amazon reviewer", weeks: 4.3, said: "1 month", href: "/evidence#a-R81X4Z4VHJT0U" },
              { who: "Amazon reviewer", weeks: 8, said: "8 weeks", href: "/evidence#a-R2843SG7G443HY" },
              { who: "Amazon reviewer", weeks: 13, said: "3 months, not all gone", href: "/evidence#a-R1DNDEZPF8GLTO" },
              { who: "Customer 1, interview", weeks: 56, said: "Over a year", href: "/evidence#i-customer-1" },
            ]}
          />
          <Marquee rows={[
            [
              { q: "Am I doing something wrong here?", who: "3-star review, body wash", href: "/evidence#r-104951" },
              { q: "I finished it in 15 days only and I cannot see major results.", who: "3-star review, hair serum", href: "/evidence#r-77774" },
              { q: "Should I continue or leave it?", who: "3-star review, underarm kit", href: "/evidence#r-60398" },
              { q: "There is no one to connect for advise.", who: "3-star review, collagen gummies", href: "/evidence#r-37363" },
              { q: "…more than 3 month but the blackness not gone completely. What do i do?", who: "3-star review, underarm kit", href: "/evidence#r-22564" },
            ],
            [
              { q: "It doesn't fully fade it as quick as one might want.", who: "Customer 1, interview", href: "/evidence#i-customer-1" },
              { q: "I simply didn't feel the need to spend on another bottle.", who: "Customer 2, interview", href: "/evidence#i-customer-2" },
              { q: "A simple progress check-in after a few weeks.", who: "Customer 3, interview", href: "/evidence#i-customer-3" },
              { q: "I've not reordered because I don't need it.", who: "Customer 4, interview", href: "/evidence#i-customer-4" },
              { q: "Realistic guidance on how long products take to show results.", who: "Customer 2, interview", href: "/evidence#i-customer-2" },
              { q: "I’d love a personalised progress tracker.", who: "Customer 7, interview", href: "/evidence#i-customer-7" },
            ],
          ]} />
        </section>

        <section id="why" className="band stack" aria-labelledby="why-h">
          <h2 id="why-h" className="sec-head">Why they really leave</h2>
          <p className="muted">Price is the symptom. Invisible progress is the cause.</p>
          <Chain />
          <h3 className="sub-head">Problems we considered</h3>
          <table className="data considered">
            <tbody>{CONSIDERED.map((c) => <tr key={c.p} data-chosen={c.chosen || undefined}><th scope="row">{c.p}</th><td>{c.v}</td></tr>)}</tbody>
          </table>
        </section>

        <section id="solution" className="band stack" aria-labelledby="sol-h">
          <div className="wheel-wrap">
            <div className="stack">
              <h2 id="sol-h" className="sec-head">The solution: turn the loop around</h2>
              <p className="muted">A progress companion. Progress you can see earns the reorder, and the reorder keeps progress going.</p>
            </div>
            <Flywheel />
          </div>
          <div className="parts">
            {PARTS.map((x, i) => <div key={x.t} className="flat stack part" data-spot><span className="part-n">{i + 1}</span><h3>{x.t}</h3><p className="small muted">{x.d}</p></div>)}
          </div>
          <div className="glow-econ">
            <div className="stack">
              <h3 className="sub-head">Glow: rewards that pay for consistency</h3>
              <ul className="small econ-list">
                <li><strong>10 Glow = ₹1</strong>, used straight at checkout.</li>
                <li>Each pack can earn up to <strong>20% of its MRP</strong>, spread across the weeks it lasts.</li>
                <li>Earned by daily use, 7-day streaks, photo check-ins and inviting friends.</li>
                <li><strong>Stacks with Be Bodywise&apos;s own offers.</strong> Up to 20% off the same product, 15% off others.</li>
              </ul>
            </div>
            <div className="flat stack">
              <p className="label">Example: reordering the 4% roll-on after a full pack</p>
              <dl className="bill">
                <dt>MRP</dt><dd>₹{bill.mrp}</dd>
                <dt>Be Bodywise offer</dt><dd>−₹{bill.offer}</dd>
                <dt>Glow ({bill.glowUsed})</dt><dd>−₹{bill.glowOff}</dd>
                <dt className="bill-total">She pays</dt><dd className="bill-total">₹{bill.total}</dd>
              </dl>
            </div>
          </div>
        </section>

        <section id="try" className="band stack" aria-labelledby="try-h">
          <h2 id="try-h" className="sec-head">Try it yourself</h2>
          <div className="try">
            <Link href="/app/demo" className="flat stack try-card" data-spot>
              <span className="part-n">A</span>
              <h3>Open a demo customer</h3>
              <p className="small muted">Aisha, 6 weeks in: streak, photos, Glow and a reorder ready. One click.</p>
              <span className="btn">Open the demo</span>
            </Link>
            <Link href="/app/welcome" className="flat stack try-card" data-spot>
              <span className="part-n">B</span>
              <h3>Start as a new customer</h3>
              <p className="small muted">Pick your concerns and products and get your own plan in under a minute.</p>
              <span className="btn btn--clear">Start onboarding</span>
            </Link>
          </div>
          <p className="small muted">In the tracker, the demo controls at the bottom skip days and fill in weeks of use. Or see <Link href="/built">every piece we built</Link> on one page.</p>
        </section>

        <section id="sources" className="band stack" aria-labelledby="src-h">
          <h2 id="src-h" className="sub-head">Sources</h2>
          <ul className="small src-list">
            <li><Link href="/evidence">Every quote with its exact source</Link>: review IDs, full text and links</li>
            <li><a href={REVIEWS} target="_blank" rel="noreferrer">Be Bodywise reviews</a>: 1,229 collected from the brand&apos;s public review feed, 10 products</li>
            <li><a href={AMAZON} target="_blank" rel="noreferrer">Amazon.in, 4% AHA BHA Underarm Roll-On</a>: rating mix and reviews</li>
            <li><a href="https://www.aad.org/public/diseases/acne/diy/back-acne" target="_blank" rel="noreferrer">AAD, back acne</a> and <a href="https://www.aad.org/public/diseases/hair-loss/treatment/diagnosis-treat" target="_blank" rel="noreferrer">AAD, hair loss</a>: treatment timelines</li>
            <li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3552481/" target="_blank" rel="noreferrer">Axillary pigmentation RCT</a>, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4354723/" target="_blank" rel="noreferrer">keratosis pilaris trial</a>, <a href="https://europepmc.org/article/MED/25842469" target="_blank" rel="noreferrer">rosemary oil vs minoxidil trial</a></li>
          </ul>
        </section>
      </main>

      <footer className="foot">
        A student concept for the Mosaic Fellowship, not an official Be Bodywise app, built with Claude Code. Interviewees are numbered to keep them private.
      </footer>
    </>
  );
}
