/**
 * TODO — values still waiting on real details. The page hides or replaces
 * each one until it is filled in:
 * - BROKERAGE_LOGO: empty, so the brokerage name shows as text
 * - FORMSPREE_ID: Rachel's form. Submissions email her. If the guest is not
 *   pre-approved, the form also copies Michael.
 * - TITLE_COMPANY: empty, so the title section is hidden
 */

export const SITE_URL = "https://6012-cliffbow-loop.vercel.app";

export const ADDRESS_STREET = "6012 Cliffbow Loop";
export const CITY = "Leesburg";
export const STATE = "FL";
export const ZIP = "34748";
export const COMMUNITY = "Groves at Whitemarsh";

export const EVENT_THEME = "Holiday";
export const EVENT_DAY = "Sunday";
export const EVENT_DATE = "December 13, 2026";
export const EVENT_TIME = "2:30 PM – 4:30 PM";
export const EVENT_DATE_ISO = "2026-12-13";

export const AGENT_NAME = "Rachel Rivera";
export const AGENT_FIRST_NAME = "Rachel";
export const AGENT_TITLE = "REALTOR®";
export const BROKERAGE = "RE/MAX Premier Realty";
export const AGENT_PHONE = "(407) 230-0235";
export const AGENT_PHONE_TEL = "4072300235";
export const AGENT_EMAIL = "riveraforeverhomes@gmail.com";
export const AGENT_WEBSITE = "https://rrivera.remax.com/";
export const AGENT_LICENSE = "SL3406593";
export const AGENT_HEADSHOT = "/images/agent-headshot.jpg";
export const BROKERAGE_LOGO = "";

export const BUYDOWN_ENABLED = true;

/**
 * Sample illustration only. Payments are principal and interest, rounded to the nearest dollar.
 * SAMPLE_APR is calculated for this example only: the 7.25% note rate, 0 points, no lender fees
 * in the finance charge, and $168 a month of estimated mortgage insurance (0.55% of the loan
 * amount per year) for 144 months, then none. The seller buydown is not treated as a borrower
 * finance charge. The APR uses the note-rate payment, not the lower payments in years 1 and 2.
 */
export const SAMPLE_NOTE_RATE = "7.25%";
export const SAMPLE_YEAR1_RATE = "5.25%";
export const SAMPLE_YEAR2_RATE = "6.25%";
export const SAMPLE_APR = "7.699%";
export const SAMPLE_POINTS = "0";
export const SAMPLE_MI_ANNUAL = "0.55%";
export const SAMPLE_MI_MONTHLY = "$168";
export const SAMPLE_MI_YEARS = "12";
export const SAMPLE_DOWN_PERCENT = "5%";
export const SAMPLE_DOWN_AMOUNT = "$19,250";
export const SAMPLE_LOAN_AMOUNT = "$365,750";
export const SAMPLE_FICO = "740";
export const SAMPLE_TERM = "30-year fixed";
export const SAMPLE_PI_YEAR1 = "$2,020";
export const SAMPLE_PI_YEAR2 = "$2,252";
export const SAMPLE_PI_YEAR3 = "$2,495";

export const FORMSPREE_ID = "xkjbgygg";
export const LENDER_REGISTRATION_URL =
  "https://mikemortgages.my1003app.com/agent/rachelrivera/register";
export const TITLE_COMPANY = "";

export const LENDER_NAME = "Michael Garcia";
export const LENDER_NICKNAME = "Mortgage Mike";
export const LENDER_COMPANY = "Equity Smart Home Loans, Inc.";
export const LENDER_NMLS = "2343952";
export const LENDER_COMPANY_NMLS = "856170";
export const LENDER_PHONE = "(407) 398-5788";
export const LENDER_PHONE_TEL = "4073985788";
export const LENDER_EMAIL = "michael.g@equitysmartloans.com";
export const LENDER_HEADSHOT = "/images/mike-headshot.jpg";
export const LENDER_LOGO = "/images/equity-smart-logo.png";

export const PRICE = "$385,000";
export const BEDS = "4";
export const BATHS = "3";
export const SQFT = "2,209";
export const YEAR_BUILT = "2024";
export const BUILDER = "Stanley Martin";
export const LOT = "5,750 sq ft, backs to conservation";
export const GARAGE = "Attached 2-car";
export const HOA = "$90/month";
export const FINANCING = "Cash, Conventional, FHA, VA";
export const UTILITIES =
  "Public water and sewer, reclaimed-water irrigation, underground utilities";
export const MLS = "G5120587";

export const HERO_HEADLINE =
  "Two primary suites. One perfect place for the holidays.";
export const INTRO_LINE =
  "Tour the home, enjoy some holiday cheer, and get your homebuying questions answered while you're here.";
export const EVENT_BLURB =
  "Come walk through this 4-bedroom home in Groves at Whitemarsh and see how the two primary suites live. Stay for a little holiday cheer, and leave with your questions answered.";

export const PAGE_TITLE =
  "6012 Cliffbow Loop — Holiday Open House, Sunday, December 13, 2026";
export const PAGE_DESCRIPTION =
  "Leesburg, Florida. Sunday, December 13, 2026, 2:30 PM–4:30 PM. 4 bed, 3 bath, 2,209 sq ft, Groves at Whitemarsh. Contact Rachel Rivera.";

export const OG_IMAGE = `${SITE_URL}/images/og-share.jpg?v=2`;

export const highlights = [
  {
    id: "house",
    title: "Built in 2024",
    detail: "Transferable builder warranty and termite bond.",
  },
  {
    id: "bed",
    title: "Two primary suites",
    detail: "Each has a walk-in closet and an en suite bath.",
  },
  {
    id: "kitchen",
    title: "Open kitchen",
    detail: "Stone counters, a large island, stainless appliances, and a pantry.",
  },
  {
    id: "window",
    title: "Motorized shades",
    detail: "Custom window treatments throughout the home.",
  },
  {
    id: "garage",
    title: "Finished garage",
    detail: "Motorized screen door and an epoxy floor.",
  },
  {
    id: "yard",
    title: "Fenced yard",
    detail: "Covered lanai, irrigation, and conservation just beyond the fence.",
  },
  BUYDOWN_ENABLED
    ? {
        id: "buydown",
        title: "Seller-paid 2-1 buydown",
        detail: "Lower payments your first two years.",
        href: "/buydown",
      }
    : {
        id: "washer",
        title: "Washer and dryer stay",
        detail: "Security system included, too.",
      },
  {
    id: "pool",
    title: "Pool, tot lot, dog park",
    detail: "Community amenities, all covered by the $90 monthly HOA.",
  },
] as const;

export const photos = [
  {
    stem: "front-door",
    label: "FRONT DOOR",
    alt: "Red front door with a holiday wreath at 6012 Cliffbow Loop",
    large: true,
    plan: false,
  },
  {
    stem: "kitchen",
    label: "KITCHEN",
    alt: "Open kitchen with stone counters, a large island, and stainless appliances",
    large: false,
    plan: false,
  },
  {
    stem: "living-room",
    label: "LIVING ROOM",
    alt: "Open living area connected to the kitchen and dining space",
    large: false,
    plan: false,
  },
  {
    stem: "dining",
    label: "DINING",
    alt: "Dining area beside the kitchen and sliders to the lanai",
    large: false,
    plan: false,
  },
  {
    stem: "primary-suite",
    label: "PRIMARY SUITE",
    alt: "Primary suite with a walk-in closet and an en suite bath",
    large: false,
    plan: false,
  },
  {
    stem: "primary-bath",
    label: "PRIMARY BATH",
    alt: "Primary bath with a walk-in shower and double vanity",
    large: false,
    plan: false,
  },
  {
    stem: "second-suite",
    label: "SECOND SUITE",
    alt: "Second primary suite with its own bath and walk-in closet",
    large: false,
    plan: false,
  },
  {
    stem: "lanai",
    label: "LANAI",
    alt: "Covered lanai looking out to the fenced yard",
    large: false,
    plan: false,
  },
  {
    stem: "backyard",
    label: "BACKYARD",
    alt: "Vinyl-fenced backyard with a swing set, backing to conservation",
    large: false,
    plan: false,
  },
  {
    stem: "community-pool",
    label: "COMMUNITY POOL",
    alt: "Community pool at Groves at Whitemarsh",
    large: false,
    plan: false,
  },
  {
    stem: "tot-lot",
    label: "TOT LOT",
    alt: "Community playground and green space at Groves at Whitemarsh",
    large: false,
    plan: false,
  },
  {
    stem: "floor-plan",
    label: "FLOOR PLAN",
    alt: "Floor plan showing four bedrooms and two primary suites",
    large: false,
    plan: true,
  },
] as const;

export const exterior = {
  stem: "exterior-front",
  label: "EXTERIOR",
  alt: "Front of the single-story 2024 home at 6012 Cliffbow Loop in Leesburg",
};

export const detailRows = [
  { label: "Price", value: PRICE },
  { label: "Year built", value: `${YEAR_BUILT}, ${BUILDER}` },
  { label: "Lot size", value: LOT },
  { label: "Garage", value: GARAGE },
  { label: "HOA", value: `${HOA}: community pool with cabanas, tot lot, dog park, and common areas` },
  { label: "Financing accepted", value: FINANCING },
  { label: "Utilities", value: UTILITIES },
  { label: "MLS #", value: MLS },
] as const;
