import Link from "next/link";
import { BeforeAfter, Calendar } from "@/components/Bits";
import { Bars } from "@/components/Charts";
import { Chain, Flywheel } from "@/components/Diagrams";
import { ImpactModel } from "@/components/ImpactModel";
import { Spotlight } from "@/components/Motion";
import { SectionNav } from "@/components/SectionNav";
import { Timeline } from "@/components/Timeline";
import { family, product } from "@/lib/products";
import { checkout, rates } from "@/lib/state";

// "What we built", told like a consulting deck: summary, problem, insight, solution, product, how it works, impact, next steps.
// Section titles state the conclusion; exhibits are numbered and sourced. No invented figures: the impact model runs on the reader's assumptions.
export const metadata = { title: "From problem to impact: Progress for Be Bodywise" };

const svg = (patch: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"><rect width="300" height="400" fill="#c99a7c"/><ellipse cx="150" cy="210" rx="92" ry="60" transform="rotate(-11 150 210)" fill="${patch}"/><text x="14" y="28" font-family="system-ui" font-size="14" fill="#fff">Sample illustration</text></svg>`)}`;

const NAV = [
  { id: "summary", label: "Summary" },
  { id: "problem", label: "Problem" },
  { id: "insight", label: "Insight" },
  { id: "solution", label: "Solution" },
  { id: "product", label: "Product" },
  { id: "how", label: "How it works" },
  { id: "impact", label: "Impact" },
  { id: "next", label: "Next steps" },
];
const JOURNEY = [
  { t: "Onboard in 4 steps", d: "Privacy promise, concerns, products, start date." },
  { t: "Tick it daily", d: "One tap per product. Streaks and Glow build." },
  { t: "See progress", d: "Photo check-ins every 2 weeks, compared by AI." },
  { t: "Get answers", d: "Grounded in the timeline. Warning signs go to a doctor." },
  { t: "Reorder with Glow", d: "Proof plus a reward, right when the pack runs out." },
];
const KPIS = [
  { k: "Week-6 retention", why: "Weeks 3 to 6 are where the timeline says people give up", src: "Customers still logging use at week 6" },
  { k: "Reorder rate", why: "The behaviour the whole loop exists to change", src: "Reorders within 14 days of a pack running out" },
  { k: "Check-in rate", why: "Visible progress is the root cause we target", src: "Photo check-ins done on time" },
  { k: "Unanswered questions", why: "0 of 1,229 reviews got a reply today", src: "Ask questions per 100 users; share sent to a doctor" },
  { k: "1 and 2-star share", why: "9% on Amazon vs 0% shown on the brand site", src: "Ratings from tracked vs untracked customers" },
];
const PILOT = [
  { w: "Weeks 1 to 2", t: "Ship to roll-on buyers", d: "Inside the Be Bodywise app, one product, one concern." },
  { w: "Weeks 3 to 14", t: "A/B test", d: "Half get the companion. Track the five measures above." },
  { w: "Week 15", t: "Decide", d: "Scale if reorders beat the break-even lift." },
  { w: "Next", t: "Expand", d: "More products, a WhatsApp channel, real circles." },
];
const RISKS = [
  { r: "Body photos are sensitive", m: "Stored on the phone and sent only on request. Moving to a paid AI tier keeps photos out of model training." },
  { r: "Advice could read as medical", m: "Cited timelines, careful wording, fixed doctor referral for warning signs." },
  { r: "Rewards cost margin", m: "Capped at 20% of MRP per pack and earned only by consistency, replacing blanket discounts." },
  { r: "Reminder fatigue", m: "One daily tick, check-ins every 2 weeks, nothing else by default." },
];

export default function Built() {
  const roll = product("roll-on-4")!;
  const r = rates(roll);
  const earned = r.daily * roll.packDays + r.streak7 * Math.floor(roll.packDays / 7) + r.checkIn * Math.floor(roll.packDays / 14) + r.invite;
  const glowOff = checkout(roll, earned).glowOff;
  const days = Array.from({ length: 35 }, (_, i) => ({ day: i, future: i > 30, frac: [3, 4, 10, 17].includes(i) ? 0 : i < 9 && i % 3 === 0 ? 0.5 : 1, label: "Sample day" }));

  return (
    <>
      <header className="bar">
        <div className="bar-in story-bar">
          <Link href="/" className="mark">Progress<span>for Be Bodywise</span></Link>
          <div className="row">
            <Link href="/" className="link small hide-sm">The case study</Link>
            <Link href="/app/demo" className="btn nowrap">Try the demo</Link>
          </div>
        </div>
        <SectionNav items={NAV} />
      </header>
      <Spotlight />

      <main className="story built">
        <section id="summary" className="stack exec" aria-labelledby="s-h">
          <h1 id="s-h" className="hero-head">From problem to impact.</h1>
          <p className="lead muted">Be Bodywise customers stop before their results arrive. A progress companion keeps them going long enough to see them.</p>
          <div className="scr">
            <div className="flat stack" data-spot><span className="part-n">Problem</span><p>Results take 3 months or more. Customers judge them within weeks, on their own, and stop reordering.</p></div>
            <div className="flat stack" data-spot><span className="part-n">Solution</span><p>A cited timeline per product, photo progress, daily streaks and Glow rewards that pay at checkout.</p></div>
            <div className="flat stack" data-spot><span className="part-n">Impact</span><p>More customers reach results and reorder. Glow pays for itself above a small, measurable lift.</p></div>
          </div>
        </section>

        <section id="problem" className="band stack" aria-labelledby="p-h">
          <h2 id="p-h" className="sec-head">Customers stop before their results arrive.</h2>
          <div className="two">
            <div className="stack">
              <p className="muted">Eight interviews and 1,229 public reviews point the same way: the slow middle of a routine is where customers lose faith.</p>
              <ul className="evidence">
                <li><strong>8 of 8</strong> customers were never given a realistic timeline.</li><li><strong>7 of 8</strong> haven&apos;t reordered (yet).</li>
                <li><strong>1 in 3</strong> three-star reviews are about waiting for results.</li>
                <li><strong>0 of 1,229</strong> reviews got a reply from the brand.</li>
                <li><strong>7 days to over a year:</strong> how long the same roll-on took, by reviewer.</li>
              </ul>
              <Link href="/#online" className="link small">See the full evidence in the case study</Link>
            </div>
            <figure className="exhibit" style={{ margin: 0 }}>
              <p className="label">Exhibit 1</p>
              <Bars
                caption="What 380 three-star reviews on bebodywise.com talk about (keyword-tagged). Source: Be Bodywise public reviews, Nov 2026."
                rows={[
                  { label: "No result yet, or waiting", value: 125 },
                  { label: "Irritation or dryness", value: 37 },
                  { label: "Questions nobody answered", value: 28 },
                  { label: "Price or value", value: 18 },
                ]}
              />
            </figure>
          </div>
        </section>

        <section id="insight" className="band stack" aria-labelledby="i-h">
          <h2 id="i-h" className="sec-head">Customers leave because they can&apos;t see their progress.</h2>
          <figure className="exhibit" style={{ margin: 0 }}>
            <p className="label">Exhibit 2: how a customer drifts away</p>
            <Chain />
          </figure>
          <div className="two">
            <div className="flat stack" data-spot><p className="label">Churn type A: not enough change</p><p className="person-quote">&ldquo;I simply didn&apos;t feel the need to spend on another bottle.&rdquo;</p><p className="small muted">Customer 2, 7/10. Progress she couldn&apos;t see made the second bottle optional.</p></div>
            <div className="flat stack" data-spot><p className="label">Churn type B: so much change she felt done</p><p className="person-quote">&ldquo;I&apos;ve not reordered because I don&apos;t need it.&rdquo;</p><p className="small muted">Customer 4, 9.5/10. The brand says to keep going to hold results; nobody told her.</p></div>
          </div>
        </section>

        <section id="solution" className="band stack" aria-labelledby="so-h">
          <div className="wheel-wrap">
            <div className="stack">
              <h2 id="so-h" className="sec-head">Make progress visible, and reward the consistency that creates it.</h2>
              <p className="muted">Each turn of the loop makes the next one easier. Progress she can see earns the reorder; the reorder keeps progress going.</p>
            </div>
            <figure className="exhibit" style={{ margin: 0 }}><p className="label">Exhibit 3</p><Flywheel /></figure>
          </div>
          <ol className="journey">
            {JOURNEY.map((j, i) => <li key={j.t} data-spot><span className="part-n">{i + 1}</span><strong>{j.t}</strong><span className="small muted">{j.d}</span></li>)}
          </ol>
        </section>

        <section id="product" className="band stack" aria-labelledby="pr-h">
          <h2 id="pr-h" className="sec-head">Every piece runs today, apart from applying Glow on the brand&apos;s checkout.</h2>
          <div className="bento">
            <article className="flat stack bento-tall" data-spot>
              <h3>A cited timeline per product</h3>
              <p className="small muted">Week by week, what&apos;s normal and when to see a doctor, built from AAD guidance and clinical trials.</p>
              <Timeline family={family("underarm")} week={6} />
            </article>
            <article className="flat stack" data-spot>
              <h3>Your own before and after</h3>
              <p className="small muted">Drag to compare. Gemini describes the change in careful, non-medical words.</p>
              <BeforeAfter before={svg("#6f4a39")} after={svg("#8d6450")} afterLabel="Week 4" />
            </article>
            <article className="flat stack" data-spot>
              <h3>Consistency you can see</h3>
              <p className="small muted">Every day counts toward a streak. Every 7 days earns a bonus.</p>
              <Calendar days={days} />
            </article>
            <article className="flat stack" data-spot>
              <h3>Glow that pays at checkout</h3>
              <p className="small muted">10 Glow = ₹1. Up to 20% of MRP per pack, stacked on Be Bodywise&apos;s own offers.</p>
              <ul className="quests small">
                <li className="quest"><div className="quest-in"><span className="tick-box" data-done aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span><span>Use it today</span><span className="tick-pts">+{r.daily}</span></div></li>
                <li className="quest"><div className="quest-in"><span className="tick-box" aria-hidden="true" /><span>7-day streak</span><span className="tick-pts">+{r.streak7}</span></div></li>
                <li className="quest"><div className="quest-in"><span className="tick-box" aria-hidden="true" /><span>Photo check-in</span><span className="tick-pts">+{r.checkIn}</span></div></li>
                <li className="quest"><div className="quest-in"><span className="tick-box" aria-hidden="true" /><span>Invite a friend</span><span className="tick-pts">+{r.invite}</span></div></li>
              </ul>
            </article>
            <article className="flat stack" data-spot>
              <h3>Answers when unsure</h3>
              <p className="small muted">Grounded in the product&apos;s timeline. Warning signs always go to a doctor.</p>
              <div className="chat">
                <p className="chat-q">My skin looks darker than before. Should I stop?</p>
                <p className="chat-a">Skin darkening that gets worse is a sign to stop using the product. Irritation itself can darken skin, so please see a doctor.</p>
              </div>
            </article>
            <article className="flat stack" data-spot>
              <h3>Private by design</h3>
              <p className="small muted">Photos and streaks stay on the phone. Photos leave only for a comparison the customer asks for.</p>
              <p className="chat-q">Invite on WhatsApp: &ldquo;Join my circle and stay consistent with me.&rdquo;</p>
            </article>
          </div>
        </section>

        <section id="how" className="band stack" aria-labelledby="h-h">
          <h2 id="h-h" className="sec-head">Private by design, with the AI behind a safety check.</h2>
          <figure className="exhibit" style={{ margin: 0 }}><p className="label">Exhibit 4: architecture</p><Architecture /></figure>
          <table className="data small">
            <thead><tr><th scope="col">Part</th><th scope="col">Real in this build</th><th scope="col">Simulated for the demo</th></tr></thead>
            <tbody>
              <tr><th scope="row">Timelines</th><td>Cited from AAD pages, trials and Be Bodywise&apos;s own claims</td><td>Pack lengths are estimates</td></tr>
              <tr><th scope="row">Photo check-ins</th><td>Live Gemini comparison of your two photos</td><td>The demo customer&apos;s photos are drawn samples</td></tr>
              <tr><th scope="row">Glow and checkout</th><td>Earning and the 20% cap are calculated and tested</td><td>Applying Glow on bebodywise.com needs the brand&apos;s checkout</td></tr>
              <tr><th scope="row">Friends</th><td>WhatsApp and link invites work</td><td>The circle shows sample friends (no server)</td></tr>
            </tbody>
          </table>
        </section>

        <section id="impact" className="band stack" aria-labelledby="im-h">
          <h2 id="im-h" className="sec-head">Glow pays for itself above a small lift in reorders.</h2>
          <p className="muted">We don&apos;t have Be Bodywise&apos;s reorder data, so the model runs on your assumptions. Move the sliders; the formula is covered by the project&apos;s tests.</p>
          <figure className="exhibit" style={{ margin: 0 }}>
            <p className="label">Exhibit 5: impact per 1,000 customers, per pack cycle</p>
            <ImpactModel price={roll.price} glowOff={glowOff} />
          </figure>
          <div className="two">
            <div className="stack">
              <h3 className="sub-head">For customers</h3>
              <ul className="evidence">
                <li>Know what&apos;s normal and when to worry, week by week.</li>
                <li>See their own before-and-after photos side by side.</li>
                <li>Get answers instead of unanswered reviews.</li>
                <li>Earn their way to a cheaper reorder.</li>
              </ul>
            </div>
            <div className="stack">
              <h3 className="sub-head">For Mosaic</h3>
              <ul className="evidence">
                <li>Customers kept through the weeks they usually quit.</li>
                <li>Discounts that reward the behaviour that gets results.</li>
                <li>A first view of which week each product loses people.</li>
                <li>Questions answered before they become 3-star reviews.</li>
              </ul>
            </div>
          </div>
          <figure className="exhibit" style={{ margin: 0 }}>
            <p className="label">Exhibit 6: what to measure</p>
            <table className="data small">
              <thead><tr><th scope="col">Measure</th><th scope="col">Why it matters</th><th scope="col">How</th></tr></thead>
              <tbody>{KPIS.map((k) => <tr key={k.k}><th scope="row">{k.k}</th><td>{k.why}</td><td>{k.src}</td></tr>)}</tbody>
            </table>
          </figure>
        </section>

        <section id="next" className="band stack" aria-labelledby="n-h">
          <h2 id="n-h" className="sec-head">Prove it with one product in one quarter.</h2>
          <figure className="exhibit" style={{ margin: 0 }}>
            <p className="label">Exhibit 7: pilot plan</p>
            <ol className="journey pilot">
              {PILOT.map((p) => <li key={p.t} data-spot><span className="label">{p.w}</span><strong>{p.t}</strong><span className="small muted">{p.d}</span></li>)}
            </ol>
          </figure>
          <figure className="exhibit" style={{ margin: 0 }}>
            <p className="label">Exhibit 8: risks and how the design handles them</p>
            <table className="data small">
              <thead><tr><th scope="col">Risk</th><th scope="col">Mitigation</th></tr></thead>
              <tbody>{RISKS.map((x) => <tr key={x.r}><th scope="row">{x.r}</th><td>{x.m}</td></tr>)}</tbody>
            </table>
          </figure>
        </section>

        <section className="band close stack" aria-labelledby="t-h">
          <h2 id="t-h" className="sec-head">See it for yourself.</h2>
          <div className="row">
            <Link href="/app/demo" className="btn">Open the demo customer</Link>
            <Link href="/app/welcome" className="btn btn--clear">Start as a new customer</Link>
          </div>
        </section>
      </main>
      <footer className="foot">A student concept for the Mosaic Fellowship, not an official Be Bodywise app. Impact figures are a model on stated assumptions, not results.</footer>
    </>
  );
}

// Phone, server route and Gemini, with light travelling along the connections (an animated-beam pattern).
function Architecture() {
  return (
    <figure className="arch" style={{ margin: 0 }}>
      <svg viewBox="0 0 900 300" role="img" aria-label="The phone keeps the data. It sends two photos or a question to the server route, which checks the input and red-flag words, then asks Gemini. Cited timelines feed both the app and the AI.">
        <path className="beam-path" d="M250 110 C 330 110, 330 110, 400 110" />
        <path className="beam-path" d="M600 110 C 670 110, 670 110, 700 110" />
        <path className="beam-path" d="M500 250 C 500 210, 500 190, 500 165" />
        <path className="beam-path" d="M420 250 C 260 250, 150 230, 150 165" />
        <path className="beam" d="M250 110 C 330 110, 330 110, 400 110" />
        <path className="beam b2" d="M600 110 C 670 110, 670 110, 700 110" />
        <path className="beam b3" d="M500 250 C 500 210, 500 190, 500 165" />
        <path className="beam b4" d="M420 250 C 260 250, 150 230, 150 165" />
        <g className="node"><rect x="50" y="55" width="200" height="110" rx="18" /><text x="150" y="98" className="n-t">Customer&apos;s phone</text><text x="150" y="122" className="n-s">streaks, Glow, photos</text><text x="150" y="142" className="n-s">stay on the device</text></g>
        <g className="node"><rect x="400" y="55" width="200" height="110" rx="18" /><text x="500" y="98" className="n-t">Server route</text><text x="500" y="122" className="n-s">checks input, size, type</text><text x="500" y="142" className="n-s">red flags go to a doctor</text></g>
        <g className="node"><rect x="700" y="55" width="160" height="110" rx="18" /><text x="780" y="104" className="n-t">Gemini</text><text x="780" y="128" className="n-s">compare or answer</text></g>
        <g className="node soft"><rect x="380" y="235" width="240" height="50" rx="14" /><text x="500" y="266" className="n-t">Cited timelines</text></g>
      </svg>
    </figure>
  );
}
