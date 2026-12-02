// Every quote on the site, with the exact place it came from (collected 29 Nov 2026).
// Be Bodywise reviews: the brand's public review feed returns the review by ID on the page given (lowest rated first).
// Amazon.in reviews: per-review permalinks (Amazon asks signed-out visitors to sign in; the same reviews show under "Top reviews").

const FEED = (slug: string) =>
  `https://api.bebodywise.com/portal/product/mwsc/${slug}/review?client=desktop-web&pageSize=5&sort=score&direction=asc&page=1`;
const PAGE = (slug: string) => `https://bebodywise.com/product/${slug}/all-reviews`;

export type BrandReview = { id: number; product: string; slug: string; rating: number; date: string; text: string; quote: string };
export const BRAND_REVIEWS: BrandReview[] = [
  { id: 104951, product: "1% Salicylic Acid Body Wash", slug: "1-salicylic-acid-body-wash", rating: 3, date: "26 Apr 2026", quote: "Am I doing something wrong here?",
    text: "I haven't seen any noticeable differenece on my body as yet. And its been two weeks since I started using it, twice a day. Am I doing something wrong here?" },
  { id: 77774, product: "Advanced Hair Growth Serum", slug: "hair-growth-serum-roll-on", rating: 3, date: "25 Apr 2026", quote: "I finished it in 15 days only and I cannot see major results.",
    text: "The product design (roll on) is good. But I finished it in 15 days only and I cannot see major results. However, it is totally subjective and may be I should use it more to see the result. Price should be low so that it can keep me motivated to but again and check the results." },
  { id: 60398, product: "Underarm Pigmentation Kit", slug: "underarm-pigmentation-kit-no-fragrance", rating: 3, date: "1 Jun 2025", quote: "Should I continue or leave it?",
    text: "Can anyone suggest why is it so ?? Should I continue or leave it i feel my underarms become more darker than earlier please any one tell me phle adark hoker fir light hota h kya ??????????????????????" },
  { id: 37363, product: "Collagen Builder Gummies", slug: "collagen-skin-gummies", rating: 3, date: "25 Dec 2025", quote: "There is no one to connect for advise.",
    text: "cant say ,plus there is no one to connect for advise ,rest good in taste results still to see" },
  { id: 22564, product: "Underarm Pigmentation Kit", slug: "underarm-pigmentation-kit-no-fragrance", rating: 3, date: "8 Sep 2025", quote: "…more than 3 month but the blackness not gone completely. What do i do?",
    text: "I hav used this kit more than 3 month but the blackness not gone completely. What do i do ?" },
];
export const feedUrl = (r: BrandReview) => FEED(r.slug);
export const pageUrl = (r: BrandReview) => PAGE(r.slug);

export type AmazonReview = { id: string; rating: number; where: string; date: string; took: string; excerpt: string };
export const AMAZON_PRODUCT = "https://www.amazon.in/dp/B0CXPHTYF4";
export const amazonUrl = (id: string) => `https://www.amazon.in/gp/customer-reviews/${id}`;
export const AMAZON_REVIEWS: AmazonReview[] = [
  { id: "R22054B7UGVMAR", rating: 4, where: "UAE", date: "18 Jul 2026", took: "7 to 10 days", excerpt: "I can see the results after 7-10 days of use." },
  { id: "RXLH882P4QQ4N", rating: 4, where: "India", date: "9 Apr 2026", took: "3 weeks", excerpt: "I've been using this for about 3 weeks now and honestly, I'm impressed." },
  { id: "R81X4Z4VHJT0U", rating: 5, where: "India", date: "28 Oct 2026", took: "1 month", excerpt: "after using a month I'm writing my feedback.. Really it work dark patches are no more." },
  { id: "R2843SG7G443HY", rating: 4, where: "India", date: "22 Sep 2026", took: "8 weeks", excerpt: "It helps in reducing the underarm pigmentation in 8 weeks." },
  { id: "R1DNDEZPF8GLTO", rating: 5, where: "India", date: "25 Nov 2026", took: "3 months, not all gone", excerpt: "I am writing this after 3 months… Not remove the all darkness" },
];

export const INTERVIEW_QUOTES = [
  { who: "Customer 1", quote: "It doesn't fully fade it as quick as one might want.", context: "Follow-up chat: she expected “6 months tops”; it took “more than a year”." },
  { who: "Customer 2", quote: "I simply didn't feel the need to spend on another bottle.", context: "Why she didn't reorder." },
  { who: "Customer 2", quote: "Realistic guidance on how long products take to show results.", context: "What she wished the brand did." },
  { who: "Customer 3", quote: "A simple progress check-in after a few weeks.", context: "What she wished the brand did." },
  { who: "Customer 4", quote: "I've not reordered because I don't need it.", context: "Rated the product 9.5/10." },
  { who: "Customer 5", quote: "I'd appreciate clearer communication around expected results and realistic timelines.", context: "Hair serum, 6/10, hasn't reordered yet. Her one change to the experience." },
  { who: "Customer 6", quote: "I think they could follow up with customers after a few weeks to understand how the products are working for them.", context: "Roll-on and body wash, 8/10, hasn't reordered yet." },
  { who: "Customer 7", quote: "I'd love a personalised progress tracker where customers could record their concerns, track improvements and receive recommendations based on their progress.", context: "Hair growth serum and supplements, 7/10, hasn't reordered yet. The only one of eight who used the online assessment." },
  { who: "Customer 8", quote: "I haven't reordered because my dermatologist eventually recommended a different sunscreen specifically formulated for acne-prone skin.", context: "Sunscreen, 8.5/10. A product that works from day 1, so no wait for results." },
];
