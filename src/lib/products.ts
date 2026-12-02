// Timelines are built from cited sources (see SOURCES.md at the repo root, read 2026-11-29).
// Each phase names its basis; "brand" means Be Bodywise's own product page claim.
export type Source = { label: string; url: string };
export type Phase = { from: number; to: number; title: string; expect: string; normal?: string; basis: string };

export type Family = {
  id: string;
  name: string;
  concern: string;
  concernLabel: string;
  typicalWeeks: number; // when most people can fairly judge results
  use: string;
  brandSays: string;
  phases: Phase[];
  worry: string;
  sources: Source[];
};

const AAD_KP: Source = { label: "AAD: Keratosis pilaris treatment", url: "https://www.aad.org/public/diseases/a-z/keratosis-pilaris-treatment" };
const AAD_BACK: Source = { label: "AAD: Back acne", url: "https://www.aad.org/public/diseases/acne/diy/back-acne" };
const KP_TRIAL: Source = { label: "Kootiratrakarn 2015, lactic vs salicylic acid in KP (n=50, 12 weeks)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4354723/" };
const AH_REVIEW: Source = { label: "Vahabi 2025, axillary hyperpigmentation systematic review", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12371607/" };
const AH_RCT: Source = { label: "Castanedo-Cazares 2013, axillary RCT (n=24, 9 weeks)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3552481/" };
const PANAHI: Source = { label: "Panahi 2015, rosemary oil vs minoxidil 2% (n=100, 6 months)", url: "https://europepmc.org/article/MED/25842469" };
const AAD_HAIR: Source = { label: "AAD: Hair loss diagnosis and treatment", url: "https://www.aad.org/public/diseases/hair-loss/treatment/diagnosis-treat" };
const TETRAGAIN: Source = { label: "Patel 2025, Redensyl and rosemary serum (n=30, 120 days, industry-funded)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11800316/" };

export const FAMILIES: Family[] = [
  {
    id: "underarm",
    name: "4% AHA BHA Underarm Roll-On",
    concern: "underarm pigmentation",
    concernLabel: "Underarm pigmentation",
    typicalWeeks: 12,
    use: "Once a day on clean, dry underarm skin. Let it dry fully.",
    brandSays: "Use daily for 3 months for best results; you should start noticing a change within 3 months.",
    phases: [
      { from: 1, to: 2, title: "Getting used to it", expect: "Odour control starts first. Skin tone looks the same.", normal: "A brief tingle as it goes on.", basis: "brand" },
      { from: 3, to: 8, title: "The quiet stretch", expect: "Underarm darkening fades slowly, and the mirror rarely shows it. In a 9-week trial of another topical, about 1 in 4 saw a good result.", normal: "Mild dryness. Redness, burning or itching that lasts is irritation, not progress.", basis: "trial + review" },
      { from: 9, to: 12, title: "Visible change", expect: "The point where the brand says most people notice a change. A side-by-side photo shows it better than the mirror.", basis: "brand" },
      { from: 13, to: 20, title: "Keeping it", expect: "Keep using it to hold results. Results vary, and some people need a doctor's treatment.", basis: "brand + review" },
    ],
    worry: "Redness, burning or itching that doesn't settle, broken skin, or darkening that gets worse. Irritation itself can darken skin. Stop and see a doctor.",
    sources: [AH_RCT, AH_REVIEW, { label: "Be Bodywise product page", url: "https://bebodywise.com/product/4-aha-bha-underarm-roll-on" }],
  },
  {
    id: "body",
    name: "1% Salicylic Acid Body Wash",
    concern: "body acne and strawberry skin",
    concernLabel: "Body acne or bumpy skin",
    typicalWeeks: 12,
    use: "In the shower on the bumpy or spot-prone areas, then rinse. Moisturise after.",
    brandSays: "Use daily for at least 3 months for best results.",
    phases: [
      { from: 1, to: 4, title: "Smoother first", expect: "Bumpy skin often improves fastest early on. In one trial, 5% salicylic cream cut bumps by about a third by week 4.", normal: "Some dryness or a light sting. If skin gets dry or irritated, pause for a few days.", basis: "trial + AAD" },
      { from: 5, to: 8, title: "Fewer new spots", expect: "Body acne treatments usually start showing results at 6 to 8 weeks.", basis: "AAD" },
      { from: 9, to: 16, title: "Clearing", expect: "Complete clearing can take 3 to 4 months. Marks fade more slowly than spots.", basis: "AAD" },
      { from: 17, to: 26, title: "Keeping it", expect: "Bumpy skin can't be cured, only kept under control. Using it twice a week may be enough to maintain.", basis: "AAD" },
    ],
    worry: "No difference after 6 to 8 weeks, deep or painful acne, or cracked, raw skin. See a dermatologist.",
    sources: [AAD_BACK, AAD_KP, KP_TRIAL, { label: "Be Bodywise product page", url: "https://bebodywise.com/product/1-salicylic-acid-body-wash" }],
  },
  {
    id: "hair",
    name: "Advanced Hair Growth Serum Roll-On",
    concern: "hair fall and thinning",
    concernLabel: "Hair fall or thinning",
    typicalWeeks: 24,
    use: "1 ml on a dry scalp, twice a day. Massage it in with your fingertips.",
    brandSays: "Use 1 ml twice a day for 3 months to see results.",
    phases: [
      { from: 1, to: 4, title: "Getting used to it", expect: "Little visible change yet.", normal: "Some scalp itching. In one trial it was common with both rosemary oil and minoxidil.", basis: "trial" },
      { from: 5, to: 12, title: "Hair fall slows", expect: "Less hair in the shower drain usually comes before new growth. Count it, don't judge in the mirror.", basis: "industry studies" },
      { from: 13, to: 24, title: "New growth", expect: "In a 6-month trial of rosemary oil and minoxidil, hair counts hadn't changed at 3 months but rose by 6 months.", basis: "trial" },
      { from: 25, to: 52, title: "Keeping it", expect: "Gains last only while you keep using it. With minoxidil, stopping loses the benefit.", basis: "AAD" },
    ],
    worry: "Scalp sores, swelling, patchy bald spots, or no growth at all after a year. See a dermatologist.",
    sources: [PANAHI, AAD_HAIR, TETRAGAIN, { label: "Be Bodywise product page", url: "https://bebodywise.com/product/hair-growth-serum-roll-on" }],
  },
];

// The Be Bodywise products a customer can track. Each shares its family's cited timeline.
// MRPs and current prices from bebodywise.com product pages (2026-11-29).
// shortcut: packDays are estimates (hair serum from reviews: 7 to 15 days); confirm pack sizes with the brand.
export type Product = { id: string; name: string; family: Family["id"]; mrp: number; price: number; packDays: number; url: string }; // price = current site price incl. Be Bodywise's own offer

export const PRODUCTS: Product[] = [
  { id: "roll-on-4", name: "4% AHA BHA Underarm Roll-On", family: "underarm", mrp: 349, price: 329, packDays: 45, url: "https://bebodywise.com/product/4-aha-bha-underarm-roll-on" },
  { id: "roll-on-6", name: "6% AHA BHA Underarm Roll-On", family: "underarm", mrp: 399, price: 399, packDays: 45, url: "https://bebodywise.com/product/6-aha-bha-underarm-roll-on-frag-free" },
  { id: "underarm-kit", name: "Underarm Pigmentation Kit", family: "underarm", mrp: 948, price: 799, packDays: 45, url: "https://bebodywise.com/product/underarm-pigmentation-kit-no-fragrance" },
  { id: "body-wash", name: "1% Salicylic Acid Body Wash", family: "body", mrp: 349, price: 329, packDays: 40, url: "https://bebodywise.com/product/1-salicylic-acid-body-wash" },
  { id: "strawberry-kit", name: "Strawberry Skin Kit", family: "body", mrp: 998, price: 698, packDays: 40, url: "https://bebodywise.com/product/strawberry-skin-kit" },
  { id: "hair-serum", name: "Advanced Hair Growth Serum", family: "hair", mrp: 599, price: 569, packDays: 15, url: "https://bebodywise.com/product/hair-growth-serum-roll-on" },
];

export const product = (id: string | null | undefined) => PRODUCTS.find((p) => p.id === id);
export const family = (id: string) => FAMILIES.find((f) => f.id === id)!;
export const familyOf = (p: Product) => family(p.family);

export const phaseFor = (f: Family, week: number) =>
  f.phases.find((ph) => week >= ph.from && week <= ph.to) ?? f.phases[f.phases.length - 1];
