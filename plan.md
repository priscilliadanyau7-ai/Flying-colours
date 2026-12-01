# Flying Colours — implementation plan

## Product approach

Build a responsive, mobile-first study web app branded **Flying Colours**, using the initialized React/Express/tRPC/Drizzle starter and its managed server/database. Students can select an examination (WAEC, NECO, JAMB), subject, and year (2018–2026), then practise. Model the question bank as one combined catalog of about 25,000 questions across subjects and exams—not 25,000 per subject. The current build will not claim that 25,000 authenticated source questions have been supplied or loaded. Use clearly identified demonstration practice questions and leave a structured path for properly sourced, reviewed content.

The student experience includes a dashboard, question browser, answerable quiz with feedback and progress summary, free/premium comparison at ₦1,500, student analytics, and entry points for chat, competitions, referrals, media posts, groups/communities, and profile. Every quiz and competition requires a separate entry payment before joining; premium membership does not waive the entry fee. The admin must be able to edit the entry price in the admin dashboard, separately from the ₦1,500 premium subscription. Since the entry amount is unspecified, joining is unavailable until an admin sets it. Do not represent payment as completed without verified payment processing. Prize competitions require eligibility, rules, ranking integrity, and real prize fulfilment before launch.

Accounts should follow the initialized Manus OAuth pattern unless a supported identity provider and OTP delivery channel are later specified for the requested change-password OTP. Do not invent password login or claim that an OTP was sent. Admin account/payment destination controls and quiz/competition entry-fee controls are privileged, not exposed to ordinary students. For operational release, connect a payment provider and durable subscription/entry-fee entitlement and webhook records; add verified OTP delivery; implement durable profiles, question-bank, quiz attempts, referrals, posts, groups/communities, chat, and analytics; define moderation/privacy and competition rules. Clearly label demonstration-only data and setup states.

## Design

Three distinct styles considered (sampled low-probability alternatives): **Exam-room editorial**, warm paper and ruled-paper details (0.07); **Neo-brutalist arcade**, sharp blocks and loud game colors (0.04); **Soft glass futurism**, translucent panels and gradients (0.08). Chosen direction: **Contemporary Nigerian learning journal**.

- **Design Movement:** Contemporary editorial learning journal, grounded in familiar notebooks and exam prep with crisp digital product craft.
- **Core Principles:** Calm focus; fast access to practice; visibly earned progress; generous, legible mobile controls.
- **Color Philosophy:** Deep forest green signals confidence and concentration, lively lime marks forward motion, and warm off-white keeps long study sessions comfortable. Use restrained coral for challenge/status highlights.
- **Layout Paradigm:** Slim persistent desktop navigation rail and compact mobile bottom bar; a personalized study briefing with a strong next-action panel, followed by compact horizontal modules instead of a rigid wall of cards.
- **Signature Elements:** Four-point spark/check mark; exam-chip labels; thin ruled dividers echoing a study notebook.
- **Interaction Philosophy:** Controls explain their next step; filters update visibly; answers get immediate, respectful feedback; locked features state what premium adds without pretending payment occurred.
- **Animation:** Short 150–220 ms transitions for tabs, answer feedback, and progress changes; no constant motion; honor reduced-motion preferences.
- **Typography System:** A distinctive readable sans for interface and headings (e.g. Manrope), with a highly legible system sans fallback for dense question text; hierarchy through weight and spacing, not oversized display type.
- **Brand Essence:** A dependable study companion helping Nigerian students prepare with structure and momentum; **focused, encouraging, capable**.
- **Brand Voice:** Clear, warm, specific. “Your next 10 questions are ready.” “Small practice today. Stronger results tomorrow.”
- **Wordmark & Logo:** “Flying Colours” in a confident custom-feeling wordmark treatment, paired with a compact spark/check motif suggesting a paper taking flight.
- **Signature Brand Color:** Deep forest green.

## Implementation and structure

- `client/src/pages/Home.tsx`: primary mobile-first Flying Colours experience and student dashboard.
- `client/src/App.tsx`: application shell and routes; add only routes for pages actually delivered.
- `client/src/index.css`: app palette, typography, responsive layout, branded interaction styling.
- `client/src/components/`: reusable navigation, exam/subject filters, question cards, quiz answers, progress indicators, premium states.
- `client/src/lib/`: typed UI data and helpers; demo content clearly distinguished from verified past papers.
- `server/routers.ts`, `server/db.ts`, `drizzle/schema.ts`, and migrations: existing server/data seams for durable features. Do not use front-end-only controls as proof of payment, OTP delivery, or admin authorization.
- `public/manus-routes.json`: route manifest aligned with the actual routes delivered.

## Dependencies, delivery, and limitations

Reuse initialized React, Tailwind, lucide-react, Recharts, tRPC, and Drizzle; use configured port 3000 Preview. Manus OAuth and managed MySQL do not themselves provide OTP delivery, a payment processor, messaging transport, prize fulfilment, or verified past-question rights/content. Those require supported providers and domain-specific policies. Payment settlement destination is ordinarily configured with the payment provider; an admin UI must not collect or expose bank/payment secrets. The quiz/competition entry-fee amount is a distinct admin-managed product setting; joining remains blocked until a price is set and payment is verified.

After approval, update `TODO.md` with independently deliverable outcomes and explicit acceptance criteria before application code changes. Implement and validate the approved scope, visibly preserve unresolved operational requirements, and save the finished version as a checkpoint; publication is separate and is not assumed.