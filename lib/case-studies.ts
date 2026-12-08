// Case study page content, keyed by the case's `slug` in lib/content.ts.
// Copy comes word for word from Nupur. Case study 1 was rewritten by her on 2026-11-26 (new direction: from an
// affiliate app to a multi-earning platform). Never rewrite or invent it.
// `visual` blocks are dashed placeholders until real images/GIFs arrive; `note` is Nupur's brief for that visual.

// Phosphor icon names used in diagrams and cards (mapped to components in CaseStudyPage.tsx)
export type IconName =
  | "MagnifyingGlass" | "ChatsCircle" | "Table" | "Compass" | "HandTap" | "PaperPlaneTilt"
  | "UsersThree" | "UserCircle" | "LinkSimple" | "Handshake";
export type Journey = { who: string; whoIcon?: IconName; steps: { text: string; sub?: string; icon?: IconName }[] }; // sub = how it was done

// a phone screen: `src` scrolls inside the phone; `nav` (optional) stays fixed at the bottom, like the app's tab bar
// a callout on a phone screen: x/y = the spot it points at, in % of the screen; side = which side the label sits on
export type Note = { x: number; y: number; side: "left" | "right"; title: string; text: string; ring?: { x: number; y: number; w: number; h: number } }; // ring: outline box around the target area, % of screen
// top = status bar, fixed like nav. With `notes` the screen stays still (no scroll) so the callouts line up.
// tour: a guided scroll that highlights one area at a time (Figma-style outline + name tag). Boxes are in px of the
// scrolling image (390 wide, `contentH` tall); topH/navH are the fixed status bar and tab bar heights in the same px.
export type Tour = { contentH: number; topH: number; navH: number; steps: { label: string; box: [number, number, number, number] }[] };
// flow: a tap-through between full screens (each shown in turn); taps[i] is where the finger taps (screen %) to go from
// screen i to the next one, looping back to the first.
// notes: callouts shown only while this screen is up; bottom: hold the screen scrolled to its end (after a `scroll` screen
// of the same image, so the hand-off is seamless); at: hold the screen scrolled part-way, 0 = top, 100 = end (a `scroll`
// screen between two held copies glides from one's `at` to the other's)
export type FlowScreen = { src: string; alt: string; secs: number; top?: string; nav?: string; scroll?: boolean; bottom?: boolean; at?: number; notes?: Note[] };
export type Flow = { screens: FlowScreen[]; taps: ([number, number] | null)[] };
// title: a one-line verdict under the caption; points: trade-offs listed under the phone (ok = gain, otherwise a cost)
export type Shot = { src: string; top?: string; nav?: string; caption?: string; title?: string; points?: { ok: boolean; text: string }[]; notes?: Note[]; tour?: Tour; flow?: Flow };

export type Block =
  | { kind: "p"; text: string }
  | { kind: "lead"; text: string } // a bold line from the doc, shown as an emphasised takeaway
  // `shots`: real screenshots (tall phone screens) that replace the dashed placeholder; `label` becomes the alt text
  | { kind: "visual"; label: string; note?: string; wide?: boolean; shots?: Shot[] }
  | { kind: "stats"; items: { value: string; label: string }[] }
  | { kind: "products"; items: { name: string; text: string; icon?: IconName }[] }
  // a before/after diagram: two rows of steps joined by arrows, `who` says who drives each journey
  | { kind: "beforeAfter"; before: Journey; after: Journey }
  // a two-column comparison table, e.g. "What I observed" → "How I applied it"
  | { kind: "table"; head: [string, string]; rows: [string, string][] };

export type Part = {
  eyebrow?: string; // small caps label, e.g. "THE PROBLEM"
  heading?: string; // optional: a section can be just blocks (e.g. the impact numbers)
  blocks?: Block[];
  subs?: { heading: string; blocks: Block[] }[]; // sub-sections (core flows, design decisions)
  split?: boolean; // two columns: visual left, text right, one row per flow
  muted?: boolean; // grey (#7E7E7E) paragraphs, like the App side core flows
};

export type CaseStudyContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  hero?: { mp4: string; webm?: string; poster: string }; // looping 16:9 clip in place of the hero placeholder
  meta: { k: string; v: string[] }[]; // each value line on its own row
  ownership: string;
  parts: Part[];
};

const creatives = (label = "Creatives"): Block => ({ kind: "visual", label });

export const CASE_CONTENT: Record<string, CaseStudyContent> = {
  "campaign-management": {
    eyebrow: "LehLah",
    title: "From an affiliate app to a multi-earning platform",
    subtitle:
      "Introducing Influencer Marketing on LehLah app and redesigning the app to accommodate multiple ways for creators to earn.",
    // same flow as the Work tile clip, made 16:9 (from Nupur's Figma "Case study thumbnail" section)
    hero: { mp4: "/work/campaign-management/hero.mp4", webm: "/work/campaign-management/hero.webm", poster: "/work/campaign-management/hero-poster.jpg" },
    meta: [
      { k: "Role", v: ["Product Designer"] },
      { k: "Timeline", v: ["March-April 2026"] },
      { k: "Team", v: ["1 Product Manager", "2 Product Designers", "3 Engineers"] },
    ],
    ownership:
      "I led the end-to-end creator-facing Paid Collaborations experience and worked on restructuring the LehLah app to accommodate both Affiliate and Influencer Marketing.",
    parts: [
      {
        eyebrow: "The context",
        heading: "LehLah wasn't always a place for brand collaborations",
        blocks: [
          { kind: "p", text: "LehLah started as an affiliate marketing platform where content creators could earn commissions by recommending products to their audience on Instagram and YouTube." },
          { kind: "p", text: "The app was built around this earning model, with features like Product Link Generator, Auto-DM, Collections and performance insights." },
          { kind: "lead", text: "While affiliate marketing was our primary business, LehLah was also managing paid brand collaborations manually." },
        ],
      },
      {
        eyebrow: "The problem",
        heading: "Behind every brand collaboration was a manual process",
        blocks: [
          { kind: "p", text: "A haircare brand approached LehLah with a request of running a campaign with 100 creators delivering 200 content pieces on Instagram. But getting this done involved much more than finding 100 creators." },
          { kind: "p", text: "One person from LehLah's execution team could be coordinating with 50-100 creators at different stages of multiple campaigns at the same time. Briefs, negotiations, drafts, content links and payment details moved between conversations and spreadsheets." },
          { kind: "lead", text: "The challenge wasn't running one campaign. It was repeating this process every time a new brand came in." },
        ],
      },
      {
        eyebrow: "The opportunity",
        heading: "We had the creators. We had the brands. What was missing?",
        blocks: [
          { kind: "p", text: "Creators have been using LehLah App to earn money by recommending products through affiliate links. At the same time, LehLah had built relationships with brands by managing paid collaborations manually." },
          { kind: "lead", text: "We saw an opportunity to bring the entire collaboration journey into one connected system." },
          { kind: "p", text: "For creators, this meant being able to discover and apply for collaborations that matched their interests, profile and expected payment — instead of waiting for someone to contact them." },
          {
            kind: "beforeAfter",
            before: {
              who: "LehLah team", whoIcon: "UsersThree",
              steps: [
                { text: "LehLah team finds creators", sub: "Through premade Google Sheets, tools like CultureX, Qoruz, HypeAuditor etc.", icon: "MagnifyingGlass" },
                { text: "Contacts them", sub: "Through phone calls, WhatsApp groups", icon: "ChatsCircle" },
                { text: "Coordinates the campaign", sub: "WhatsApp groups, spreadsheets to track the deliverables", icon: "Table" },
              ],
            },
            after: {
              who: "creators", whoIcon: "UserCircle",
              steps: [
                { text: "Creators discover opportunities", sub: "In the Collabs tab, matched to their niche, audience and Instagram profile", icon: "Compass" },
                { text: "Choose collaborations", sub: "Based on the brand, the niche and the collaboration fee", icon: "HandTap" },
                { text: "Apply directly", sub: "One-tap application, then track the application status in the app", icon: "PaperPlaneTilt" },
              ],
            },
          },
        ],
      },
      {
        eyebrow: "The solution",
        heading: "A new way to earn. A redesigned LehLah experience.",
        blocks: [
          { kind: "p", text: "Rather than introducing Paid Collaborations as just another feature, we restructured the app to accommodate both business verticals." },
          {
            kind: "products",
            items: [
              { name: "Affiliate", icon: "LinkSimple", text: "Creators earn commissions when someone purchases a product through their affiliate links." },
              { name: "Collabs", icon: "Handshake", text: "Creators earn by partnering with brands and creating content for them." },
            ],
          },
          {
            kind: "visual", wide: true, label: "Before and after app structure",
            // positions measured on each 390×851 screen; copy drafted from the case study, for Nupur to edit
            shots: [
              {
                src: "/work/campaign-management/home-old.png", top: "/work/campaign-management/home-old-top.png", nav: "/work/campaign-management/home-old-nav.png", caption: "Before",
                notes: [
                  { x: 4.1, y: 29.4, ring: { x: 50, y: 35.9, w: 91.8, h: 43.6 }, side: "left", title: "Earnings first", text: "Wallet and daily stats up top" },
                  { x: 4.1, y: 71.7, ring: { x: 50, y: 72.5, w: 91.8, h: 26.3 }, side: "left", title: "Milestones & Contests", text: "Where new opportunities were announced" },
                  { x: 28.4, y: 93.6, ring: { x: 37.9, y: 93.6, w: 19, h: 9 }, side: "left", title: "Earn tab", text: "All the affiliate features" },
                ],
              },
              {
                src: "/work/campaign-management/home-new.png", top: "/work/campaign-management/home-new-top.png", nav: "/work/campaign-management/home-new-nav.png", caption: "After",
                notes: [
                  { x: 95.9, y: 22.6, ring: { x: 50, y: 26.5, w: 91.8, h: 29.4 }, side: "right", title: "Talent Card first", text: "The creator's profile up top" },
                  { x: 98, y: 45, ring: { x: 50, y: 45, w: 96, h: 4.2 }, side: "right", title: "Overall earnings", text: "From both Affiliate and Collabs" },
                  { x: 98, y: 70.3, ring: { x: 50, y: 68.5, w: 96, h: 24.8 }, side: "right", title: "Features for both", text: "Quick access across Affiliate and Collabs" },
                  { x: 59, y: 92.2, ring: { x: 40, y: 92.2, w: 38, h: 8 }, side: "right", title: "Affiliate + Collabs tabs", text: "A space for each way to earn" },
                ],
              },
            ],
          },
          { kind: "lead", text: "The changes extended beyond the navigation. We redesigned the homepage, introduced the Talent Card, built the Paid Collaborations journey and brought earnings from both verticals together." },
        ],
      },
      // impact numbers: a section of their own, named but with no heading
      {
        eyebrow: "The impact",
        blocks: [
          {
            kind: "stats",
            items: [
              { value: "1000+", label: "Creators participating" },
              { value: "3000+", label: "Applications per month" },
              { value: "75+", label: "Campaigns" },
            ],
          },
        ],
      },
      {
        eyebrow: "Core flows",
        split: true,
        heading: "A homepage for both earning experiences",
        blocks: [
          { kind: "p", text: "The redesigned homepage gives creators access to their Talent Card, earnings, frequently used features and recommended opportunities." },
          {
            kind: "visual", label: "Redesigned homepage",
            shots: [{
              src: "/work/campaign-management/home-new.png", top: "/work/campaign-management/home-new-top.png", nav: "/work/campaign-management/home-new-nav.png",
              // the four things the paragraph names, highlighted one by one as the screen scrolls (x1, y1, x2, y2)
              tour: {
                contentH: 972.5, topH: 39.1, navH: 104.3,
                steps: [
                  { label: "Talent Card", box: [12, 58, 378, 315] },
                  { label: "Earnings", box: [10, 325, 380, 362] },
                  { label: "Frequently used features", box: [10, 433, 380, 654] },
                  { label: "Recommended opportunities", box: [12, 662, 378, 855] },
                ],
              },
            }],
          },
        ],
        subs: [
          {
            heading: "Giving Affiliate and Collabs their own space",
            blocks: [
              { kind: "p", text: "Two dedicated tab screens in the app allow creators to explore different earning opportunities." },
              { kind: "p", text: "The Affiliate section brings together existing affiliate features, while the Collabs section introduces opportunities such as Paid Collabs, Barter and UGC campaigns." },
              {
            kind: "visual", label: "Affiliate and Collabs screens",
            shots: [{
              src: "/work/campaign-management/tab-home.png",
              // Home → tap Affiliate → Affiliate tab → tap Collabs → Collabs tab → tap Home → …
              flow: {
                screens: [
                  { src: "/work/campaign-management/tab-home.png", alt: "Home", secs: 2.5 },
                  { src: "/work/campaign-management/tab-affiliate.png", alt: "Affiliate tab", secs: 4 },
                  { src: "/work/campaign-management/tab-collabs.png", alt: "Collabs tab", secs: 4 },
                ],
                taps: [[30.8, 92.1], [50, 91.2], [11.7, 91.2]],
              },
            }],
          },
            ],
          },
          {
            heading: "Introducing the Talent Card",
            blocks: [
              { kind: "p", text: "A Talent Card works like a creator's resume. It includes their content niche, audience details, social engagement and previous brand collaborations." },
              { kind: "p", text: "Creators can build their Talent Card during onboarding and update it as their profile grows." },
              {
            kind: "visual", label: "Talent Card flow",
            shots: [{
              src: "/work/campaign-management/tab-home.png",
              // Home → tap "View your Talent Card" → the Talent Card opens and scrolls through → back to Home
              flow: {
                screens: [
                  { src: "/work/campaign-management/tab-home.png", alt: "Home", secs: 3.5 },
                  { src: "/work/campaign-management/talent-card.png", top: "/work/campaign-management/talent-top.png", nav: "/work/campaign-management/talent-nav.png", scroll: true, alt: "Talent Card", secs: 9 },
                ],
                taps: [[50, 37.8], null],
              },
            }],
          },
            ],
          },
          {
            heading: "What if creators could discover opportunities themselves?",
            blocks: [
              { kind: "p", text: "Brands set requirements based on the type of content creators they need, including their niche, audience and Instagram profile." },
              { kind: "p", text: "Creators can then discover opportunities that match their profile and apply for the ones they're interested in." },
              {
            kind: "visual", label: "Paid Collab discovery and application",
            shots: [{
              src: "/work/campaign-management/tab-home.png",
              // Home → tap the Paid Collab tile → Paid Collabs list → tap the first collab → its details → back to Home
              flow: {
                screens: [
                  { src: "/work/campaign-management/tab-home.png", alt: "Home", secs: 2.5 },
                  { src: "/work/campaign-management/paid-list.png", alt: "Paid Collabs list", secs: 2.5 },
                  { src: "/work/campaign-management/paid-detail.png", alt: "Arata Haircare Paid Collab details", secs: 4 },
                ],
                taps: [[38.3, 64.6], [40, 17.4], null],
              },
            }],
          },
            ],
          },
          {
            heading: "Bringing all earnings together",
            blocks: [
              { kind: "p", text: "The Wallet brings together earnings from Affiliate and Collabs, allowing creators to view their lifetime earnings, individual earning breakdowns and manage withdrawals in one place." },
              {
            kind: "visual", label: "Redesigned Wallet",
            shots: [{
              src: "/work/campaign-management/wallet.png",
              // Wallet → tap Affiliate Commissions → the commissions breakdown scrolls through → back to Wallet
              flow: {
                screens: [
                  { src: "/work/campaign-management/wallet.png", alt: "Wallet", secs: 2.5 },
                  { src: "/work/campaign-management/aff-comm.png", top: "/work/campaign-management/aff-comm-top.png", nav: "/work/campaign-management/aff-comm-nav.png", alt: "Affiliate Commissions", secs: 4 },
                ],
                taps: [[45, 43.3], null],
              },
            }],
          },
            ],
          },
        ],
      },
      {
        eyebrow: "Design decisions and trade-offs",
        heading: "Designing for a diverse creator base",
        blocks: [
          { kind: "p", text: "With the introduction of Influencer Marketing, we wanted LehLah to appeal to premium creators who the brands would want to work with while remaining accessible to our existing creator base, largely from Tier 2 and Tier 3 cities who focus more on Affiliate for their earnings. The challenge was to create a design language that felt premium without compromising ease of use." },
          { kind: "p", text: "While exploring products beyond the creator economy, I studied Uber's product experience. Despite catering to a diverse audience, Uber strikes a balance between a premium look and feel and ease of use." },
          { kind: "p", text: "I drew inspiration from its visual hierarchy, modular layouts and intuitive feature discovery to establish a new design language for LehLah. The goal was to make LehLah feel aspirational for new creators and approachable for existing ones." },
          {
            kind: "visual", wide: true, label: "Uber and LehLah homepage",
            shots: [
              {
                src: "/work/campaign-management/uber-home.png", caption: "Uber",
                // what I observed (the table's left column), on Uber's home screen
                notes: [
                  { x: 9, y: 13.1, ring: { x: 50, y: 13.1, w: 82, h: 5 }, side: "left", title: "Consistent patterns", text: "Uber, Parcel and Travel share one layout" },
                  { x: 4, y: 33, ring: { x: 50, y: 30.5, w: 92, h: 26 }, side: "left", title: "Clear visual hierarchy", text: "Search and recent trips come first" },
                  { x: 3.5, y: 63, ring: { x: 50, y: 63, w: 93, h: 34 }, side: "left", title: "Modular service tiles", text: "Every service one tap away" },
                ],
              },
              {
                src: "/work/campaign-management/tab-home.png", caption: "LehLah",
                // same tap-through as the Affiliate/Collabs core flow: Home → Affiliate → Collabs → Home
                flow: {
                  screens: [
                    {
                      src: "/work/campaign-management/tab-home.png", alt: "Home", secs: 4,
                      // how I applied it (the table's right column); each screen's callouts follow its own layout
                      notes: [
                        { x: 98, y: 29.2, ring: { x: 50, y: 29.2, w: 96, h: 35 }, side: "right", title: "Prioritised information", text: "Talent Card and earnings first" },
                        { x: 98, y: 70, ring: { x: 50, y: 70, w: 96, h: 21.5 }, side: "right", title: "Quick access to features", text: "Earning features as tiles" },
                        { x: 59.4, y: 92, ring: { x: 40.4, y: 92, w: 38, h: 6 }, side: "right", title: "One cohesive experience", text: "Affiliate and Collabs share one layout" },
                      ],
                    },
                    {
                      src: "/work/campaign-management/tab-affiliate.png", alt: "Affiliate tab", secs: 4,
                      notes: [
                        { x: 96, y: 20.2, ring: { x: 50, y: 20.2, w: 92, h: 16.4 }, side: "right", title: "Prioritised information", text: "Earnings and clicks first" },
                        { x: 96, y: 44.4, ring: { x: 50, y: 44.4, w: 92, h: 20.8 }, side: "right", title: "Quick access to features", text: "The Affiliate Toolkit as tiles" },
                        { x: 59.4, y: 93, ring: { x: 40.4, y: 93, w: 38, h: 6.5 }, side: "right", title: "One cohesive experience", text: "Affiliate and Collabs share one layout" },
                      ],
                    },
                    {
                      src: "/work/campaign-management/tab-collabs.png", alt: "Collabs tab", secs: 4,
                      notes: [
                        { x: 96, y: 16, ring: { x: 50, y: 20.2, w: 92, h: 16.4 }, side: "right", title: "Prioritised information", text: "Campaign earnings first" },
                        { x: 96, y: 42.5, ring: { x: 50, y: 39.1, w: 92, h: 11 }, side: "right", title: "Quick access to features", text: "Campaign types as tiles" },
                        { x: 59.4, y: 93, ring: { x: 40.4, y: 93, w: 38, h: 6.5 }, side: "right", title: "One cohesive experience", text: "Affiliate and Collabs share one layout" },
                      ],
                    },
                  ],
                  taps: [[30.8, 92.1], [50, 91.2], [11.7, 91.2]],
                },
              },
            ],
          },
          {
            kind: "table",
            head: ["What I observed", "How I applied it"],
            rows: [
              ["Modular service tiles", "Quick access to earning features"],
              ["Clear visual hierarchy", "Prioritizing information on top-level screens"],
              ["Consistent design patterns across services", "A cohesive experience across both business verticals"],
            ],
          },
        ],
        subs: [
          {
            heading: "Moving away from an affiliate-first homepage",
            blocks: [
              { kind: "p", text: "The earlier homepage was largely focused on affiliate performance, earnings and features. With the introduction of Influencer Marketing, the homepage needed to be equally relevant to creators who preferred brand collaborations." },
              { kind: "lead", text: "We redesigned the homepage around two priorities — the creator's Talent Card and quick access to features across both verticals." },
              { kind: "p", text: "Instead of making affiliate performance the primary focus, we gave creators access to their profile, overall earnings and relevant opportunities." },
              { kind: "visual", wide: true, label: "Homepage before and after", shots: [{ src: "/work/campaign-management/home-old.png", top: "/work/campaign-management/home-old-top.png", nav: "/work/campaign-management/home-old-nav.png", caption: "Before" }, { src: "/work/campaign-management/home-new.png", top: "/work/campaign-management/home-new-top.png", nav: "/work/campaign-management/home-new-nav.png", caption: "After" }] },
            ],
          },
          {
            heading: "Making the Talent Card part of the application",
            blocks: [
              { kind: "p", text: "A Talent Card works like a creator's resume, giving brands relevant information about the creator and their audience." },
              { kind: "lead", text: "We made completing the Talent Card a requirement before applying for Paid Collabs, so creators could be matched with opportunities suited to their profiles." },
              { kind: "p", text: "It also gave brands the information they needed to review and shortlist creators. While this added an extra step to the application process, it helped ensure that brands had the necessary information to evaluate applications." },
              {
            kind: "visual", label: "Application flow with Talent Card",
            shots: [{
              src: "/work/campaign-management/apply-1-detail.png",
              // Paid Collab details (one screen, CTAs fixed at the bottom) → Interested → Talent Card intro → fill Basic Info, Background, Content Info → Apply →
              // Applied → Talent Card completed → back on the collab, now "Application under review"
              flow: {
                screens: [
                  { src: "/work/campaign-management/apply-1-detail.png", top: "/work/campaign-management/apply-sb-light.png", alt: "Monsoon Curly Haircare Paid Collab details", secs: 3 },
                  { src: "/work/campaign-management/apply-2-intro.png", top: "/work/campaign-management/apply-sb-light.png", alt: "Talent Card required before applying", secs: 4,
                    notes: [
                      { x: 93, y: 49.6, ring: { x: 50, y: 49.6, w: 86, h: 14 }, side: "right", title: "Talent Card on Interested",
                        text: "Every collab stays visible. Non-matches are rejected within 48 hrs." },
                    ],
                  },
                  { src: "/work/campaign-management/apply-3-basic.png", top: "/work/campaign-management/apply-sb-light.png", alt: "Talent Card: Basic Info filled", secs: 2 },
                  { src: "/work/campaign-management/apply-4-background.png", top: "/work/campaign-management/apply-sb-light.png", alt: "Talent Card: Background filled", secs: 2 },
                  // 790px-wide export, resized to match and shown scrolled down to Content Info with the Apply bar fixed
                  // (every screen has its own 9:41 bar cropped off; `top` is the shared LehLah status bar)
                  { src: "/work/campaign-management/apply-5-content.png", top: "/work/campaign-management/apply-sb-light.png", alt: "Talent Card: Content Info filled", secs: 2.5 },
                  { src: "/work/campaign-management/apply-6-applied.png", top: "/work/campaign-management/apply-sb-light.png", alt: "Applied", secs: 1.5 },
                  { src: "/work/campaign-management/apply-7-done.png", top: "/work/campaign-management/apply-sb-light.png", alt: "Talent Card completed", secs: 2.5 },
                  { src: "/work/campaign-management/apply-8-review.png", top: "/work/campaign-management/apply-sb-dark.png", alt: "Application under review", secs: 3.5 },
                ],
                taps: [[73.4, 91.6], [50, 82.2], [50, 76.9], [50, 68.2], [50, 93.1], null, null, null],
              },
            }],
          },
            ],
          },
          {
            heading: "Making every application status clear",
            blocks: [
              { kind: "p", text: "With less direct communication between the LehLah team and creators, it became important for creators to know where they stood in a campaign — whether their application was under review, approved or rejected. Once approved, they also needed to know how far they'd progressed and what to do next." },
              { kind: "lead", text: "We introduced clear application statuses and a step-by-step progress indicator to show what was completed, what was pending and what came next." },
              {
            kind: "visual", label: "Application statuses and progress indicator",
            shots: [{
              src: "/work/campaign-management/status-review.png",
              // one collab page: hold on the status, scroll, hold on the progress steps (the same image three times, so
              // the hand-offs are invisible). View Performance stays fixed (nav). The page below "Content Review" comes
              // from Nupur's earlier full-page export of the same steps (identical design, matched at 924px).
              flow: {
                screens: [
                  { src: "/work/campaign-management/status-review.png", top: "/work/campaign-management/apply-sb-light.png", nav: "/work/campaign-management/status-review-nav.png", alt: "Monsoon Curly Haircare: Content Under Review", secs: 3,
                    notes: [
                      { x: 71, y: 25.9, ring: { x: 50, y: 25.9, w: 42, h: 3.6 }, side: "right", title: "Clear status", text: "Shows where the creator stands at every stage" },
                    ],
                  },
                  { src: "/work/campaign-management/status-review.png", top: "/work/campaign-management/apply-sb-light.png", nav: "/work/campaign-management/status-review-nav.png", alt: "Scrolling to the progress steps", secs: 1.6, scroll: true },
                  { src: "/work/campaign-management/status-review.png", top: "/work/campaign-management/apply-sb-light.png", nav: "/work/campaign-management/status-review-nav.png", alt: "Progress steps", secs: 4.5, bottom: true,
                    notes: [
                      { x: 96, y: 64.3, ring: { x: 50, y: 64.3, w: 92, h: 39.5 }, side: "right", title: "Step-by-step progress", text: "What's done, what's pending and what's next" },
                    ],
                  },
                ],
                taps: [null, null, null],
              },
            }],
          },
            ],
          },
          {
            heading: "One collab details page for everything",
            blocks: [
              { kind: "p", text: "A paid collaboration involves multiple steps, and creators often need to switch between Instagram and LehLah to complete them." },
              { kind: "p", text: "With less manual guidance from the LehLah team, splitting campaign information and tasks across different pages could make it harder for creators to keep track of what to do next." },
              { kind: "lead", text: "We decided to keep campaign details, progress and next actions on one page, so creators could return to the same place at any stage without having to figure out where to go next." },
              {
            kind: "visual", label: "Annotated collab details page",
            shots: [{
              src: "/work/campaign-management/collab-page.png",
              // one approved collab page, scrolled in three stops with a callout per section; Select Reel stays fixed (nav)
              flow: {
                screens: [
                  { src: "/work/campaign-management/collab-page.png", top: "/work/campaign-management/apply-sb-light.png", nav: "/work/campaign-management/collab-page-nav.png", alt: "Monsoon Curly Haircare: details, terms and products", secs: 5.5,
                    notes: [
                      { x: 88, y: 18.6, ring: { x: 50, y: 18.6, w: 76, h: 14.3 }, side: "right", title: "Status up top", text: "Brand, collab and where the application stands" },
                      { x: 4, y: 36.3, ring: { x: 50, y: 36.3, w: 92, h: 11.2 }, side: "left", title: "Terms at a glance", text: "Deliverable, duration, price and language" },
                      { x: 96, y: 53.3, ring: { x: 50, y: 53.3, w: 92, h: 13.9 }, side: "right", title: "Products to feature", text: "Each one opens in a tap" },
                    ],
                  },
                  { src: "/work/campaign-management/collab-page.png", top: "/work/campaign-management/apply-sb-light.png", nav: "/work/campaign-management/collab-page-nav.png", alt: "Scrolling to the brief", secs: 1.4, scroll: true },
                  { src: "/work/campaign-management/collab-page.png", top: "/work/campaign-management/apply-sb-light.png", nav: "/work/campaign-management/collab-page-nav.png", alt: "Content brief, hashtags and brand assets", secs: 4.5, at: 58,
                    notes: [
                      { x: 4, y: 26.1, ring: { x: 50, y: 26.1, w: 92, h: 29 }, side: "left", title: "The brief", text: "What the content must include" },
                      { x: 96, y: 50.5, ring: { x: 50, y: 50.5, w: 92, h: 17.2 }, side: "right", title: "Copy-ready tags and assets", text: "Hashtags, mentions and brand files in one place" },
                    ],
                  },
                  { src: "/work/campaign-management/collab-page.png", top: "/work/campaign-management/apply-sb-light.png", nav: "/work/campaign-management/collab-page-nav.png", alt: "Scrolling to the timeline and next steps", secs: 1.4, scroll: true },
                  { src: "/work/campaign-management/collab-page.png", top: "/work/campaign-management/apply-sb-light.png", nav: "/work/campaign-management/collab-page-nav.png", alt: "Timeline, next steps and Select Reel", secs: 6, bottom: true,
                    notes: [
                      { x: 4, y: 32.6, ring: { x: 50, y: 32.6, w: 92, h: 21.4 }, side: "left", title: "Deadlines", text: "Application and submission dates" },
                      { x: 96, y: 65.9, ring: { x: 50, y: 65.9, w: 92, h: 38.9 }, side: "right", title: "Next steps", text: "What to do now and what comes after" },
                      { x: 4, y: 90.7, ring: { x: 50, y: 90.7, w: 92, h: 6.5 }, side: "left", title: "Next action, always in reach", text: "Fixed at the bottom, it changes with each stage" },
                    ],
                  },
                ],
                taps: [null, null, null, null, null],
              },
            }],
          },
            ],
          },
          {
            heading: "Connecting two different ways to earn",
            blocks: [
              { kind: "p", text: "Although Affiliate and Paid Collaborations had their own spaces in the app, they didn't need to work independently. A creator participating in a paid collaboration was already recommending a product to their audience." },
              { kind: "lead", text: "By integrating affiliate links into the Paid Collab journey, we gave creators an opportunity to earn beyond their collaboration fee." },
              { kind: "p", text: "It also allowed brands to track the sales generated through campaign content wherever affiliate tracking was available." },
              {
            kind: "visual", label: "How both earning models work together",
            shots: [{
              src: "/work/campaign-management/collab-page.png",
              // approved collab → Select Reel → Auto-DM setup (pick the post, tag products, pick keywords) → linked →
              // back on the collab page, now Content Under Review. Every screen's own 9:41 bar is cropped; `top` is shared.
              flow: {
                screens: [
                  { src: "/work/campaign-management/collab-page.png", top: "/work/campaign-management/apply-sb-light.png", nav: "/work/campaign-management/collab-page-nav.png", alt: "Approved collab: Select Reel", secs: 3.5,
                    notes: [
                      { x: 96, y: 90.7, ring: { x: 50, y: 90.7, w: 92, h: 6.5 }, side: "right", title: "Post first, then select", text: "Creators post the reel on Instagram, then come back here to select it" },
                    ],
                  },
                  { src: "/work/campaign-management/autodm-1-post.jpg", top: "/work/campaign-management/apply-sb-light.png", alt: "Step 1: select a post", secs: 2 },
                  { src: "/work/campaign-management/autodm-2-post-picked.jpg", top: "/work/campaign-management/apply-sb-light.png", alt: "Post selected, eligibility checks passed", secs: 1.8 },
                  { src: "/work/campaign-management/autodm-3-products.jpg", top: "/work/campaign-management/apply-sb-light.png", alt: "Step 2: products to tag", secs: 2 },
                  { src: "/work/campaign-management/autodm-4-products-picked.jpg", top: "/work/campaign-management/apply-sb-light.png", alt: "Products selected", secs: 3.5,
                    notes: [
                      { x: 96, y: 67.1, ring: { x: 50, y: 67.1, w: 92, h: 31.2 }, side: "right", title: "Tag the brand's products", text: "The same products must be tagged on the Instagram post" },
                    ],
                  },
                  { src: "/work/campaign-management/autodm-5-keywords.jpg", top: "/work/campaign-management/apply-sb-light.png", alt: "Step 3: comment keywords and replies", secs: 2 },
                  { src: "/work/campaign-management/autodm-6-keywords-picked.jpg", top: "/work/campaign-management/apply-sb-light.png", alt: "Keywords selected", secs: 3.5,
                    notes: [
                      { x: 4, y: 68.4, ring: { x: 50, y: 68.4, w: 92, h: 33.7 }, side: "left", title: "Keywords and replies", text: "Creators choose the comment keywords that trigger the product links, and the replies to them" },
                    ],
                  },
                  { src: "/work/campaign-management/autodm-7-done.jpg", top: "/work/campaign-management/apply-sb-light.png", alt: "Post linked to Auto-DM", secs: 2.5 },
                  { src: "/work/campaign-management/status-review.png", top: "/work/campaign-management/apply-sb-light.png", nav: "/work/campaign-management/status-review-nav.png", alt: "Content Under Review", secs: 3 },
                ],
                taps: [[50, 90.7], [26, 36.6], [60.3, 90.7], [88.4, 56.5], [60.3, 90.7], [10, 64], [60.3, 90.7], null, null],
              },
            }],
          },
            ],
          },
          {
            heading: "Designing for scale, not just aesthetics",
            blocks: [
              { kind: "p", text: "Initially, we designed the Paid Collabs listing with large, visually rich campaign banners. While this made the experience more engaging, every new campaign required a custom banner to be created." },
              { kind: "p", text: "As the number of campaigns grew, this additional dependency on the design team was not scalable." },
              { kind: "lead", text: "We moved from a banner-led card layout to a simpler list view, using brand logos and essential campaign information." },
              { kind: "p", text: "While we traded off some visual richness, the new layout removed the need for custom campaign banners and allowed creators to browse more opportunities at a glance." },
              { kind: "p", text: "This made the experience more scalable for the business and easier to scan for creators." },
              { kind: "visual", wide: true, label: "Paid Collabs listing, initial and revised design", shots: [
                // banner list → tap the first card → its banner-led details page (held at the top; CTAs fixed at the bottom)
                { src: "/work/campaign-management/paid-list-old.png", caption: "Initial design", title: "Visually rich, but resource-intensive",
                  flow: {
                    screens: [
                      { src: "/work/campaign-management/paid-list-old.png", alt: "Banner-led Paid Collabs list", secs: 2.5 },
                      { src: "/work/campaign-management/paid-detail-old.png", top: "/work/campaign-management/paid-detail-old-top.png", nav: "/work/campaign-management/paid-detail-old-nav.png", alt: "Plum Diwali Skin Glow details", secs: 4 },
                    ],
                    taps: [[50, 23], null],
                  },
                  points: [{ ok: false, text: "Manual banner creation for every campaign" }, { ok: false, text: "Limited campaigns visible at a glance" }] },
                // the list → tap the first collab → the same Arata details page as the discovery core flow
                { src: "/work/campaign-management/paid-list.png", caption: "Revised design", title: "Simpler and built to scale",
                  flow: {
                    screens: [
                      { src: "/work/campaign-management/paid-list.png", alt: "Paid Collabs list", secs: 2.5 },
                      { src: "/work/campaign-management/paid-detail.png", alt: "Arata Haircare Paid Collab details", secs: 4 },
                    ],
                    taps: [[40, 17.4], null],
                  },
                  points: [{ ok: true, text: "Reusable campaign listing format" }, { ok: true, text: "Higher information density" }] },
              ] },
            ],
          },
        ],
      },
      {
        eyebrow: "What we didn’t include in this version",
        heading: "No price negotiations or draft approvals",
        blocks: [
          { kind: "p", text: "For the first version, our priority was creator adoption to discover and apply for paid collaborations. To keep the experience focused, we decided to leave price negotiations and content draft approvals for future versions." },
          { kind: "lead", text: "This allowed us to focus on the core journey first: Discover → Apply → Get selected → Complete the collaboration." },
        ],
      },
      {
        eyebrow: "Key takeaways",
        heading: "Introducing a new feature sometimes means rethinking the entire product",
        blocks: [
          { kind: "p", text: "What started as introducing Paid Collaborations into the app turned into a larger exercise of rethinking the navigation, homepage, creator profiles and earnings experience." },
          { kind: "p", text: "The challenge was not just designing a new way for creators to earn, but making sure it worked alongside the experience they were already familiar with." },
          { kind: "lead", text: "This project helped me understand how a business decision can influence the entire product experience, and how design can bring both together without adding unnecessary complexity." },
        ],
      },
    ],
  },
};
