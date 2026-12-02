# Progress for Be Bodywise

A progress companion for Be Bodywise customers, built for the Mosaic Fellowship Builder Challenge. Live at **https://bebodywise-progress.vercel.app**.

Customers buy for slow concerns like pigmentation, bumpy skin and hair fall. A pack runs out in 2 to 6 weeks, but results take about 3 months, so the reorder decision comes before they can see whether it worked. Progress starts after checkout and makes that progress visible:

- A cited, week-by-week timeline per product: what's normal now, what's next, when to see a doctor.
- A day 1 photo and a check-in every two weeks, side by side, with an AI note on what changed.
- A daily tick that builds streaks and earns Glow points (10 Glow = ₹1), capped at 20% of MRP and spent on the next order.
- Ask: answers based on the customer's timeline, with warning signs sent to a doctor.
- Invites, so friends can keep a streak together.

Photos and data stay in the browser (localStorage and IndexedDB). Nothing is stored on a server.

## Pages

| Route | What it is |
|---|---|
| `/` | Case study: interviews, 1,229 public reviews, root cause, solution |
| `/built` | Problem to impact on one page, with an interactive impact model |
| `/evidence` | Every quote with its source |
| `/app/demo` | A sample customer six weeks in |
| `/app/welcome` | Onboarding as a new customer |

## Run it

```bash
npm install
cp .env.example .env.local   # add a free Gemini key, or leave it empty
npm run dev
```

Tests: `node --test test/`.

## Built with

Next.js, React and TypeScript, hosted on Vercel. The app calls Gemini 3.5 Flash Lite for photo comparisons and answers. It was built with Claude Code.
