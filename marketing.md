# Home Stories — Marketing Plan (living doc)

Owner: Robert · Maintained by: Hermes (social pipeline agent) · Last updated: 2026-12-21 (built Dec 28 #1 Tape v3 e-min reel, postiz:cmxwue5zd000buw8tqqqo19yn, scheduled 2026-12-21T21:00Z)

## 1. What this is & how it's updated

- Hermes owns this file and runs every step in it. Robert reviews it and owns
  the decisions marked *Robert* in §9.
- Pipeline (Appwrite db `marketing`, app slug `home-stories`, on app.12f.dk):
  - Nightly job (`home-stories-social-content`, 05:30, shared `social-post`
    template, channel platform; spark#140): builds the next due §6 row — media
    rendered on the spark (`comfy-gen`, `motion-render`), created with
    `marketing-post` as `status=ready` at the time it picks (Hermes owns the
    schedule, marketing#97); `publish-social` publishes it then.
  - Before it picks a row, the job removes §6 plan rows whose post is published
    (`plan_prune.py`, spark#138). History lives in §8 and in Appwrite, not in §6.
  - Function `publish-social` (every 15 min) publishes to IG and FB; enforces a
    20h minimum gap between feed posts of this app.
  - Function `collect-metrics` (every 2h) writes IG/FB engagement into the post docs.
  - Function `optimize-guidelines` (monthly) — **dormant**.
- The nightly job also runs the §7 review and appends rows to §8.
- Editing rules for this file:
  - Append-only to §8: never delete or rewrite past log rows.
  - Plan changes go in §6, plus a §8 row that says why.
  - §3 and §4 change only on Robert's say-so.
  - Update the `Last updated` line on every edit.
  - Never put secrets, API keys or tokens in this file.

## 2. Product & funnel

- Product (LIVE; sources: `llms-full.txt`, `llms.txt` and the homepage, read
  2026-10-15; App Store lookup for id6754754960 the same day): **Home Stories:
  Renovation App**, a free native app for iPhone **and** iPad (iOS 17 or later)
  for planning, tracking and documenting a home renovation. On the App Store
  since 2025-11-19; version 1.9.18 released 2026-10-14. No Android version, no
  web app. No account, no sign-up, works offline, no ads. 50 languages, with
  VoiceOver and Dynamic Type. Made by Robert Jensen (12f, Denmark).
- **Free, and it stays free** (site list): unlimited projects, items, photos,
  notes and documents; a project budget and a running total; items saved with
  a price; payments logged with materials, labour and contractor kept apart;
  tasks; time tracking (Lock Screen timer, Dynamic Island on iPhone 14 Pro and
  later); Home Screen widgets for budget progress and what is next; local
  backups and full data export; share a product in from Safari, Amazon or IKEA;
  photo timeline, side-by-side before/after and a slideshow; quotes, contracts
  and receipts kept as documents; notes; project priorities (Low / Medium /
  High); search across every project.
- **Pro** — optional, one-time, no subscription, Family Sharing included. Adds
  only: the budget-vs-actual chart, task due dates and reminders, PDF export
  (a report with a cover photo), iCloud sync (off until turned on) and project
  sharing (partner, family or contractor; everyone sees the same tasks, items
  and photos). The site shows "$9.99 one-time" in the US and says the price
  varies by country — posts never quote it (§5 claim sheet).
- It is not a contractor marketplace, a CRM or a smart-home app (llms-full §2).
- Audience (site + brand record): homeowners renovating a room or a whole
  house, DIY renovators, first-time buyers with a fixer-upper, people managing
  a contractor for the first time, "we can't go over" households. The brand
  record's primary group is millennial homeowners 28–42, many doing DIY plus a
  contractor; the site and the brand record write in US dollars.
- Funnel: profile bio (IG `@homestoriesapp`) → `https://home-stories.12f.dk/`
  → App Store tap (Umami events `appstore-click` with a `surface`, and
  `download`) → App Store id6754754960
  `https://apps.apple.com/app/home-stories-renovation-app/id6754754960`
  (brand record; resolves, checked 2026-10-15).
- **There is no `/go/?src=` hop on this site yet** (`/go/` returns 404,
  2026-10-15). Instagram/Facebook traffic shows only as Umami referrers
  (`instagram.com`, `l.instagram.com`, `facebook.com`, `lm.facebook.com`); the
  funnel report says so. See §9.
- Downloads are counted in App Store Connect, not Umami.

## 3. Content rules

- Text-slide colours: background #14181c · text #fbfbf9 · accent #ffc300
  (carousel text slides; `marketing-post --colors-from` reads this line, so
  keep its format. Taken from the site's "Measured" theme in
  `tailwind.config.mjs`: drafting ink `#14181C`, paper `#FBFBF9`, the one
  signature colour "tape-measure yellow" `#FFC300`. Contrast: text on
  background ≈ 17:1, accent on background ≈ 11:1.)
- **The Home Stories look is "the site, mid-job"**: honest architectural
  interior photography of real renovations in progress, not showroom
  lifestyle shots. Every photo and clip is real-looking and generated fresh
  for that post (`comfy-gen`, LTX); never reused from an earlier post
  (Robert, spark#133).
  - Camera: straight-on and level (verticals straight, 24–35 mm, eye or
    chest height), or square top-down flat-lays on plywood, concrete or a dust
    sheet. No dutch angles, no fisheye, no drone shots.
  - Subject: the work itself — opened walls, joists, studs, pipe and cable
    runs, primer patches, masking-tape lines, dust sheets, tile and timber
    offcuts, tools mid-use. The "after" shot is the same room finished, shot
    the same way (it is a record, not a styled magazine room).
  - Light: one real source per scene, raking across surfaces so plaster,
    timber and dust show texture. Change it every post: overcast north light,
    low winter sun, a single work lamp at dusk, blue hour through a bare
    window, cold garage fluorescent, snow light.
  - Palette: raw materials (plaster pink, pine, oak, concrete grey, copper,
    brick) plus **one small tape-yellow note** (`#ffc300`-ish: a tape measure,
    a spirit level, masking tape, an extension cord). It is the brand
    signature: small, never the subject, and dropped when it fights the scene.
  - Settings rotate (§6 Look column): kitchen, bathroom, attic/loft, basement,
    hallway, nursery, box room, garage, shed, deck/garden, porch, whole-house
    exterior; old houses (1930s, 1950s, 1970s, lath and plaster) as well as
    newer ones.
  - The brand record's `comfyuiStylePreset` ("Beautiful finished home
    interior … architectural photography style, Canon EOS R5 24mm f2.8 …")
    is the base prompt for finished "after" rooms only. For mid-job scenes
    keep its camera words and replace "finished interior … clean bright
    space" with the scene.
- People: hands and forearms (gloves, a pencil, a trowel) or a figure from
  behind are fine. Never AI-generated faces.
- No phone screens and never app UI in generated images; a phone may appear
  face-down only (brand rule). Real app UI appears only as the real app
  footage in reels (§5).
- No text in generated images: no legible writing on receipts, quotes, paint
  tins, boxes or walls (pencil crosses and lines only); tape-measure numbers
  out of focus; no tool or product brands or logos (no IKEA, no Amazon boxes —
  plain cardboard only).
- Every post looks new: a different setting, light, colour mood and
  composition from the app's recent posts (`marketing-post looks --app
  home-stories`); for a reel also a different reel skin and music (§5). §6's
  Look column gives each row its own scene as a starting point.
- One product message per post.
- **Hooks**: a concrete room or project + a concrete problem (money, order,
  proof, paper), in the first 1–2 seconds / on slide 1. The five Home Stories
  hook styles:
  1. *The number* — a scenario budget and what happened to it ("Kitchen
     budget $25,000. The overrun doesn't announce itself.").
  2. *Behind the wall* — the photo you will wish you had taken ("Wall open,
     pipes showing? Photograph it before the plasterboard goes up.").
  3. *In order* — the sequence ("Electrician before plasterer, every time." is
     the site's own line).
  4. *Paper trail* — the quote, receipt, change order or paint code you
     cannot find.
  5. *The deadline* — a dated moment from the §6 calendar ("Guest bathroom
     done before Thanksgiving?").
- Banned openers: the app name; "Renovating?"; "Is your renovation…";
  "Your next renovation…"; "Dream kitchen/home"; any opener with no room and
  no specific problem; any statistic. Banned words (site voice, `prompt.md`):
  "revolutionary", "game-changer", "must-have", "ultimate", "supercharge",
  fake urgency, "download now!", exclamation-mark selling.
- Voice: "your renovation-savvy neighbor who keeps everything organized"
  (brand record) — a fellow homeowner who has been through it; practical,
  calm, a little dry; empathetic about overruns, delays and living in the
  dust; celebrates finished work. The advice must be useful even without the
  app; the app is the natural place to keep it, never a pitch.
- Post language: **English** (the brand record's tone, hashtags and CTAs are
  English). Captions follow the brand record's auto-observed data point (top
  posts ~1,000 characters): aim for 600–1,000 characters on IG.
- CTA (the app is live), verbatim from the app record's ctaOptions: "Download
  Home Stories free" on every post. Carousels may add "Save this for your next
  project". A before/after post may add "Show us your before and after"; a
  sharing or PDF post may add "Share with your contractor"; a post about a
  shared project may add "Tag someone mid-renovation". Never "Get notified",
  never "Link in bio" alone, never the bare "download".
- At most 5 hashtags per post, always including `#HomeStories`. The rest come
  from the brand list (`#HomeRenovation`, `#HomeImprovement`, `#DIYProjects`,
  `#BeforeAndAfter`, `#KitchenRenovation`, `#BathroomRenovation`,
  `#InteriorDesign`, `#HomeDesign`, `#RenovationProject`) plus at most one tag
  for the §6 calendar moment (e.g. `#Thanksgiving`, `#BlackFriday`).
  `#BeforeAndAfter` only on before/after posts.
- One video per episode.
- Use copy verbatim from the live site where possible; the §5 claim sheet
  lists what each feature may say.
- A post that breaks any rule is not published: set it back from `ready` and
  log why in §8.

## 4. Cadence

- **Feed posts per week: 5** — Robert, 2026-12-09: the steady rate from the week of
  Dec 14, 3 reels + 2 carousels — reels lead on FB (Socialinsider); carousels keep the
  saves. The ramp below sets lower weeks, never higher.
- **Why 5** (research 2026-12-09, spark#255): Buffer's study of 2.1M Instagram feed
  posts from 102K accounts, each account compared with itself: 3–5 posts/week is the
  sweet spot — reach per post +12% and follower growth 2.2x against 1–2/week. 6–9/week
  adds less per step (+18% reach) and asks for a new look every night, which §3/§5 make
  the costly part. Facebook's "1–2 a day" advice is not measured; Socialinsider's FB data
  has Reels leading engagement and link posts near zero. Every post goes to both IG and
  FB, so 5 is the top of the measured sweet spot on IG and enough on FB.
- **How it is enforced:** `marketing-post` refuses a 6th feed post in any 7 days
  (rolling, not a calendar week), and the nightly job only takes a row whose week has
  started. Every planned week holds that many rows (§6); the plan was filled to
  it on 2026-12-09.

- Owner decision 2026-10-15 (spark#140), on the shared-pipeline evidence used
  for the sister apps (Buffer ~2M-post study, Hootsuite, SocialCal).
- Ramp:

  | Week of | Posts |
  |---|---|
  | Oct 19 | 2 |
  | Oct 26 | 3 |
  | Nov 2 – Dec 7 | 4/week (2 reels + 2 carousels) |
  | Dec 14 | 5 |
  | Dec 21 and Dec 28 | 3 each (holiday weeks) |
  | From Jan 4 | steady 5/week (3 reels + 2 carousels) |

- Floor: never below 3/week at steady state.
- Reels lead 3:2 since 2026-12-09 (Socialinsider: Reels lead FB engagement); before,
  50/50: the brand record ranks carousels first for this audience (checklists and
  budget breakdowns get saved) and reels as the reach driver.
- Consistency beats bursts: if a week can't be filled, spread posts out
  instead of batching.
- Posting time: the brand record's auto-observed data says the audience is
  most active on Wednesdays, ~22:00 UTC (US evening). Start from 21:00–23:00
  UTC slots, at least one post per week on a Wednesday; the §7 review may move
  this.
- Avoid FB link posts. The 20h gap allows ~8 posts/week, so 5 fits.

## 5. Format playbook

| Format | Job | Evidence | Rules |
|---|---|---|---|
| Reel (20–45 s) | Reach to non-followers | Brand record: reels are the reach driver (before/after reveals, renovation hacks) | New b-roll for the post + a new moment of the real app footage in second 0–1; reel skin and music per the rotation below |
| Carousel (8–10 slides) | Earns saves | Brand record: carousels are the highest-engagement format; checklists, budget breakdowns and room-by-room orders are the saveable ones | Slide 1 = concrete room + concrete problem; photo slides alternate with text slides; last slide = CTA. Max 10 slides (platform cap) |
| Stories | Polls on design choices, progress updates | Brand record wants them daily | Pipeline is feed-only today — decision in §9 |
| Static image | Milestone announcements only | Brand record | Not in the steady mix |

**Series** (the §6 Series column; each row belongs to one):

| Series | What it is | Feature it sells |
|---|---|---|
| Running Total | A scenario budget for one room, and where the money went | Running total, payments split by materials / labour / contractor, items with a price, time tracking |
| Behind the Wall | The thing you photograph once, before it is covered for good | Dated photo timeline (proof for insurance, resale, the next trade) |
| In Order | The sequence of one job, as a checklist | Tasks per phase |
| Paper Trail | The quote, receipt, change order or paint code you need later | Documents, notes, PDF export (Pro), project sharing (Pro) |
| Before/After | One room, same angle, start and finish | Side-by-side before/after, photo timeline, slideshow |
| Price Tag | Something you buy, with its price and shop, on the project | Items, share a product in from Safari / Amazon / IKEA |
| Spreadsheet vs | The site's honest spreadsheet comparison | The whole app vs a spreadsheet |
| Season | A dated moment from the §6 calendar | Tasks / budget first |

**Reels — skins.** Reels are built with the Remotion `Reel` template
(`/workspace/motion`, spec `reels/<slug>.json`) in the Home Stories type: the
brand display face `font: {"file": "assets/home-stories/brand/Archivo-var.woff2",
"family": "Archivo", …}` and the end card image
`assets/home-stories/brand/app-icon.png`. Three skins, all from the site's
own theme colours, rotated so no two reels in a row share one (§6 column):

| Skin | Spec | Feel |
|---|---|---|
| Tape | `look: bold`, `accent: #ffc300`, `ink: #14181c`, `bg: #14181c`; Archivo weight 800, upper case | Ink-dark headlines in tape-yellow bars — loud, for numbers and lists |
| Blueprint | `look: clean`, `accent: #4c93ff`, `ink: #fbfbf9`, `bg: #14181c`; Archivo weight 700 | Paper-white type over a dark scrim, blueprint-blue CTA line — calm, for proof and paperwork |
| Level | `look: clean`, `accent: #3fbf8f`, `ink: #fbfbf9`, `bg: #14181c`; Archivo weight 600 | Same, spirit-level green accent — for before/after and finished work |

(`#4c93ff` and `#3fbf8f` are the site's dark-mode primary and secondary;
both read on `#14181c` at ≥ 5.9:1.) Never use the `editorial` serif look for
this app: the brand type is a grotesque.

**Reels — real app footage.** `/workspace/motion/assets/home-stories/` holds
six real screen recordings of the app (committed, 30 fps):
`footage-budget.mp4`, `footage-tasks.mp4`, `footage-photos.mp4`,
`footage-items.mp4`, `footage-notes.mp4`, `footage-projects.mp4`. Use the
take that matches the row's feature (Running Total → budget; In Order →
tasks; Behind the Wall / Before/After → photos; Price Tag → items; Paper
Trail → notes; several projects / priorities → projects), a different moment
from recent reels, cut around the new b-roll. Text on screen must not claim
more than the footage shows. The `library/roll-*.jpg` stills and older reel
assets are not reused (fresh-shoot rule).

**Reels — music.** One bed per reel from `music.mjs` (ids 0–5 = c-major,
a-major, g-min, e-min, d-major, c-min). Home Stories has its own fixed order —
v3 e-min, v0 c-major, v5 c-min, v1 a-major, v4 d-major, v2 g-min — so no
variant repeats within 6 consecutive reels. Direction: steady and workmanlike,
no drops or risers; keep clip sound (`clips`) low, with tool and room sound
(a tape measure snapping back, a trowel, footsteps on boards) as texture
where the LTX clip has it.

Brand-record pillar split: renovation tips and checklists 30%,
before/during/after transformations 25%, budget and cost tracking 20%, app
features in action 15%, seasonal and trending projects 10%. The §6 plan
follows it roughly (Running Total + Price Tag ≈ budget, In Order ≈ tips,
Before/After + Behind the Wall ≈ transformations, Season ≈ seasonal).

Baseline: **not read** at creation. The look ledger for `home-stories` is
empty (`marketing-post looks`, 2026-10-15) and the platform's post history
was not reachable from the Mac (see §9). The first §7 reviews set the
baseline.

### Claim sheet — what each §6 feature may say (added 2026-10-15)

Verbatim from the live site (homepage, `llms.txt` and `llms-full.txt`, read
2026-10-15) and the App Store description. Use these lines, not paraphrased
numbers or promises. If a line here and the site disagree, the site wins.

| §6 feature | Verbatim line(s) |
|---|---|
| Running total | "Home Stories keeps a running total on one screen, with tasks in order and dated photos of what happened." · "A running total sits on the project from the first day, with materials, labour and contractor kept apart." · "Every item you save adds its price to the project total" |
| Payments split | "Log payments and keep materials, labour and contractor costs apart." · "A running total as you log payments, split by materials, labour and contractor." |
| Budget vs actual (Pro) | "Budget vs. actual cost chart, so you see the overrun coming (Pro)" · "The budget-vs-actual chart is part of Pro." |
| Budget first | "Name the project, put a number on it, and give it a deadline. That number is what everything else is measured against." |
| Currency | "Works in your own currency" |
| Tasks per phase | "Group the work into tasks and items per phase, and mark them off. Electrician before plasterer, every time." · "Break the job into tasks, then add the materials, fixtures, and quotes each one needs. Estimates now, receipts later." |
| Reminders (Pro) | "Due dates and reminders (Pro)" |
| Time tracking / widgets | "Log hours against a project and see where the days went, next to the running total." · "Home Screen widgets for budget progress and what is next, and a Lock Screen timer while you track time." |
| Photo timeline | "Dated photos pinned to the project build a timeline you can scroll — before, during, and behind the wall." · "Every photo is dated and pinned to the project." |
| Before/after | "A photo timeline for the whole project" · "Side-by-side before and after comparison" · "Slideshow to show people what changed" |
| Insurance proof | "And six months later, when the insurer asks what was behind that wall, nobody has a photo of it." (the problem line; the app answer is the photo timeline) |
| Items / Price Tag | "Spot a sink in the store: snap it, add the price, the shop and a note" · "Save purchases with a price and the shop, organised by phase, so each one adds to the running total." |
| Share a product in | "Share a product straight from Safari, Amazon or IKEA into a project" |
| Documents / notes | "Keep quotes, contracts and receipts as documents" · "Notes for everything else - the carpenter's number, the paint code" · "Keep contracts, receipts, and tagged notes with photos attached to the project they belong to — not in a drawer." |
| PDF export (Pro) | "Hand over a PDF" · "Pro turns the project into a PDF: budget, tasks, photos and notes, or just the parts you need. Send it to the contractor, the insurer, or the folder you'll want next year." |
| Project sharing (Pro) | "Invite a partner, a family member or your contractor" · "Everyone sees the same tasks, items and photos, kept in step through iCloud" · "Sharing and iCloud sync are part of Pro." |
| iPhone + iPad (sync, Pro) | "Start a project on iPhone, carry on planning it on iPad" (with iCloud sync, Pro) · "Built for iPhone and iPad, works fully offline" |
| Several projects | "Can I manage more than one renovation? Yes. Projects are unlimited on the free app." · "Flag each project Low, Medium, or High and sort your list" |
| Spreadsheet vs | "Why not just a spreadsheet? It works — until about week three." · "Emailing budget_v7_final_FINAL.xlsx" · "A shoebox and good intentions" · "A deleted formula fails silently" |
| Price / account | "Free to run the whole job" · "The core is free, forever." · "one-time — no subscription" · "No account and no sign-up" · "Works offline". Never quote the Pro price in a post (it varies by country). |
| Free downloads (site) | "Free downloads — budget template and phase checklist, no signup" at home-stories.12f.dk/downloads (a fact for captions; not a CTA) |

Never claim: PDF export, iCloud sync, project sharing, reminders or the
budget-vs-actual chart as free; that the app is iPhone-only (it is iPhone and
iPad); an Android or web app; AI features, receipt scanning or reading
amounts from photos; bank or card import; a cloud account; finding, rating
or booking contractors; "spent, committed and remaining" columns (`prompt.md`
rule); any user count, rating, review count or statistic — including the
site's "15–30%" overrun band, the "5.0" rating and the brand record's
targetAudience percentages; that the app guarantees a renovation stays on
budget. Building, permit and insurance advice stays general ("check with
your local authority / insurer") — never a legal or cost promise.

## 6. Content plan (week of Oct 19, 2026 – week of Feb 22, 2027)

### Calendar hooks — the moments this plan piggybacks on (added 2026-10-15)

A renovation app wins at the moment people decide, budget or rush a job:
before a hosting deadline, during a tool sale, in January when the year's
project gets a number, and in February before the spring season. Post ~1–3
weeks before the moment ("Post by"). The hook names the room AND a concrete
problem — "Thanksgiving is coming!" alone is a banned generic opener (§3). The
moment also gives the post its look (light, weather, palette), which keeps
every post new. The app sells nothing: a sale moment is an angle for "put the
price on the project", never a deal claim.

| Moment | Date | Post by | Angle | §6 rows |
|---|---|---|---|---|
| **Fall interior before the holidays** | Sept–Oct (brand record) | now | finish the guest room, bathroom or paint before guests | Oct 19 #1, Nov 16 #2 |
| **Fall maintenance / first frost** | varies by region (pattern, not dated) | early Nov | the house checks before cold weather | Oct 26 #3 |
| **US Thanksgiving hosting** | Thu Nov 26, 2026 | Nov 19 | the guest bath and guest room deadline, the overrun before guests | Oct 19 #1, Nov 9 #1, Nov 23 #2 |
| **Black Friday / Cyber Monday** | Fri Nov 27 and Mon Nov 30, 2026 | Nov 27 | tool and material buys: price on the project, receipt with the project | Nov 9 #2, Nov 23 #1, #3, Nov 30 #1 |
| **Christmas hosting** | Fri Dec 25, 2026 | Dec 14 | the half-done kitchen, what must work by Dec 24, "what did it cost?" | Nov 16 #2, Nov 30 #2, Dec 21 #1 |
| **Trades' holiday break** | late Dec – early Jan (pattern, varies by firm; not verified) | Dec 11 | finish, order and photograph before the site goes quiet | Dec 7 #4 |
| **Year in review** | Dec 21 – Jan 3 | Dec 31 | the year's timeline, the before/after slideshow | Dec 14 #4, Dec 21 #2 |
| **January planning / New Year projects** | all of January (brand record: New Year renovation resolutions) | Jan 15 | put a number on the 2027 project, one project per job, quotes side by side | Dec 21 #3, Dec 28 #1–#3, Jan 4 #1–#4 |
| **Winter cold snaps / burst pipes** | Jan – Feb in cold regions (pattern, not dated) | Jan 10 | photos and documents ready before an insurance claim | Dec 7 #3, Dec 14 #2 |
| **US Presidents' Day sales** | Mon Feb 15, 2027 | Feb 12 | appliance buys: price, shop, receipt on the project (sales are a retail pattern, not verified) | Feb 8 #4 |
| **Spring renovation season** | Mar – May (brand record: the biggest kickoff period) | from Feb 1 | quotes in February, the phases, windows, selling in spring | Feb 1 #2, Feb 8 #3, Feb 15 #3, #4 |
| **Outdoor projects** | Jun – Jul (brand record: deck, patio) | budget in Feb | deck and patio budgets while it is cold | Feb 8 #1, Feb 22 #4 |

Dates: Thanksgiving (4th Thursday of November), Black Friday, Cyber Monday
and Presidents' Day (3rd Monday of February) computed from fixed rules and
checked against the calendar 2026-10-15. Seasons and peaks come from the
brand record. Not verified (marked above): first-frost timing, the trades'
holiday break, Presidents' Day sales. Hooks never state an unverified date
or any statistic.

### The plan

| Week of | # | Format | Series | Feature / message | Hook (first 1–2 s) | Reel skin · music | Look / scene (start point; must differ from recent looks) | Status |
|---|---|---|---|---|---|---|---|---|
| Oct 19 | 1 | Carousel | In Order | Tasks per phase | "Guest bathroom done before Thanksgiving? The order the trades need." | — | 1950s bathroom stripped to the studs, tiles stacked by the door, overcast north-window light, cool greys | built 2026-10-15 6ad0ae0918e5f5564886 |
| Dec 28 | 1 | Reel | Running Total | Several projects | "The 2027 list: bathroom, attic, fence. Start each one as a project." | Tape · v3 e-min | empty attic under a snow-covered skylight, blue-white light | built 2026-12-21 postiz:cmxwue5zd000buw8tqqqo19yn |
| Dec 28 | 2 | Carousel | In Order | Tasks per phase | "Kitchen renovation in 8 phases, from design to handover." | — | sample board on a table: oak, stone, brass, slate swatches, soft side light | queued |
| Dec 28 | 3 | Carousel | Running Total | Running total + contingency | "Set the kitchen contingency before work starts. Then watch it." | — | concrete-grey utility room, morning light, a paint roller tray on the floor | queued |
| Jan 4 | 1 | Reel | Running Total | Running total + payments | "New year, new bathroom: a $12,000 budget, every payment logged against it." | Blueprint · v0 c-major | bathroom samples on a bare screed floor, pale January sun | queued |
| Jan 4 | 2 | Carousel | In Order | Tasks per phase | "Just bought a fixer-upper? The first month, in order." | — | empty 1930s house, bare rooms, a moving box, low January sun on old floorboards | queued |
| Jan 4 | 3 | Reel | Paper Trail | Quotes kept as documents | "Three quotes for the loft conversion. Keep them on the project, side by side." | Level · v5 c-min | loft with exposed roof timbers, grey snow light from the roof window | queued |
| Jan 4 | 4 | Carousel | In Order | Tasks (DIY or hire) | "Tile the bathroom yourself or hire it out? Decide in five minutes." | — | tile tools on cardboard: trowel, spacers, cutter, top-down, neutral daylight | queued |
| Jan 4 | 5 | Reel | Behind the Wall | Photo timeline (insurance proof) | "Boiler cupboard cleared out for the new year? Photograph the pipework while it's dry." | Tape · v1 a-major | boiler cupboard close-up, copper pipe runs and grey lagging, frost on a small side window, one LED work lamp | queued |
| Jan 11 | 1 | Reel | Behind the Wall | Photo timeline | "Rewiring the house: photograph every wall before it is closed." | Blueprint · v4 d-major | chased plaster walls with cable in the channels, work-lamp shadows, grey | queued |
| Jan 11 | 2 | Carousel | In Order | Tasks (permit checklist) | "Taking out a kitchen wall? Check these before anyone swings a hammer." | — | wall with pencil crosses marking an opening (no writing), dust sheet, daylight | queued |
| Jan 11 | 3 | Reel | Running Total | Time tracking | "Saturday in the garage: where did the eight hours go?" | Level · v2 g-min | garage workbench with a half-built shelf unit, frosted window, sawdust | queued |
| Jan 11 | 4 | Carousel | Spreadsheet vs | Why not a spreadsheet | "Why the renovation spreadsheet breaks around week three." | — | dining table at dawn with folded printouts and a pencil, cold light | queued |
| Jan 11 | 5 | Reel | Before/After | Slideshow | "Stairs stripped back to the pine over the holidays? Show it as a slideshow." | Tape · v3 e-min | 1930s staircase half stripped, paint curls on the treads, then waxed pine, low sun through a hall window | queued |
| Jan 18 | 1 | Reel | Price Tag | Items: price, shop, note | "Tiles you like in the shop? Snap them, add the price, the shop and a note." | Blueprint · v0 c-major | tile-shop sample wall (no signage), cool fluorescent, a gloved hand holding one tile | queued |
| Jan 18 | 2 | Carousel | Running Total | Running total (hidden costs) | "1930s house, lath and plaster: the surprises to budget for." | — | lath-and-plaster wall opened up, horsehair plaster crumbs, dusty warm light | queued |
| Jan 18 | 3 | Reel | Before/After | Side-by-side before/after | "Box room to home office: before and after, side by side." | Level · v5 c-min | small box room with a desk lamp, then birch shelving at blue hour | queued |
| Jan 18 | 4 | Carousel | In Order | Tasks per phase | "Bathroom renovation order: the sequence that saves time and money." | — | bathroom walls in grey-blue waterproofing membrane, bright daylight | queued |
| Jan 18 | 5 | Reel | Running Total | Payments split | "Plasterer paid in cash, electrician by card. Log both against the landing." | Tape · v1 a-major | upstairs landing freshly skimmed, plaster-pink drying patches, hawk and bucket on a dust sheet, overcast north light | queued |
| Jan 25 | 1 | Reel | Running Total | Running total (52% of budget) | "Kitchen at 52% of the budget. Is that on track?" | Blueprint · v4 d-major | new kitchen doors leaning on a wall before hanging, midday light, ink-dark cabinets | queued |
| Jan 25 | 2 | Carousel | In Order | Tasks (living through it) | "Living at home during the kitchen work: what to set up first." | — | temporary kitchen on a folding table in a dining room, dust-sheet doorway, warm | queued |
| Jan 25 | 3 | Reel | Running Total | iPhone + iPad (iCloud sync, Pro) | "Attic plan on the iPad downstairs, on the iPhone up the ladder." | Level · v2 g-min | attic hatch with a ladder, figure from behind climbing, skylight beam | queued |
| Jan 25 | 4 | Carousel | Running Total | Running total by phase | "Basement conversion: what the money goes on, phase by phase." | — | basement stud framing under LED work lights, cool white | queued |
| Jan 25 | 5 | Reel | Paper Trail | Notes (the tiler's number, the grout colour) | "Sticky notes on the fridge for the bathroom job? Move them onto the project." | Tape · v3 e-min | half-tiled shower wall, blank sticky note and a carpenter's pencil on a tile, grout bucket, raking work lamp | queued |
| Feb 1 | 1 | Reel | Paper Trail | Project sharing (Pro) | "Partner at work, tiler on site: everyone sees the same task list." | Blueprint · v0 c-major | bathroom tiling in progress, grout float resting on a bucket, morning light | queued |
| Feb 1 | 2 | Carousel | Season | Tasks (spring kickoff) | "Renovating in April? Get the quotes in February." | — | brick house front in late-winter frost, bare climbing rose, clear sky | queued |
| Feb 1 | 3 | Reel | Behind the Wall | Photo timeline | "Bathroom floor up: photograph the waterproofing before the tiles cover it." | Level · v5 c-min | floor membrane around a drain, top-down, cool tones | queued |
| Feb 1 | 4 | Carousel | Before/After | Photo timeline | "Small bathroom, same footprint: before, during, after." | — | tiny bathroom, then terrazzo floor and a wall-hung basin, soft daylight | queued |
| Feb 1 | 5 | Reel | Running Total | Budget vs actual (Pro) | "Garden office for the spring: budget against actual, before the overrun arrives." | Tape · v1 a-major | garden office shell lined in OSB, rain on the single window, workshop lamp, offcuts on the floor | queued |
| Feb 8 | 1 | Reel | Running Total | Budget first | "Deck rebuild planned for May: the budget starts now." | Blueprint · v4 d-major | old weathered deck under light snow, grey sky, top-down | queued |
| Feb 8 | 2 | Carousel | Price Tag | Share in from Safari, Amazon or IKEA | "Kitchen bits from three websites and the hardware store: one list, one total." | — | plain cardboard flat-packs in an empty kitchen, daylight | queued |
| Feb 8 | 3 | Reel | In Order | Tasks per phase | "Windows replaced in March? What to do the week before the fitters come." | Level · v2 g-min | old sash windows with condensation, cold morning light | queued |
| Feb 8 | 4 | Carousel | Paper Trail | Receipts + items | "Presidents' Day appliance sale: log the price, the shop and keep the receipt." | — | new appliance in plain packaging in a hallway, cool daylight | queued |
| Feb 8 | 5 | Reel | Behind the Wall | Photo timeline | "Underfloor heating going in? Photograph the pipe loops before the screed covers them." | Tape · v3 e-min | kitchen-diner floor, pipe loops clipped to insulation boards, top-down, flat cool daylight | queued |
| Feb 15 | 1 | Reel | Before/After | Side-by-side before/after | "Garden shed to home gym: before and after, side by side." | Blueprint · v0 c-major | shed interior, rubber floor tiles, low late-winter sun | queued |
| Feb 15 | 2 | Carousel | Running Total | Running total + contingency | "Halfway through the kitchen and the contingency is gone. Now what?" | — | kitchen subfloor with a rotten joist exposed, hard work light | queued |
| Feb 15 | 3 | Reel | Paper Trail | PDF export (Pro) | "Selling the house this spring? Hand the buyer a PDF of the renovation." | Level · v5 c-min | renovated front door and porch, potted bulbs, early-spring morning | queued |
| Feb 15 | 4 | Carousel | In Order | Tasks per phase | "Spring renovation: the 6 phases you can't skip." | — | brick house with scaffolding against a clear blue late-February sky | queued |
| Feb 15 | 5 | Reel | Price Tag | Items with a price, by phase | "Laundry room shelves: boards, brackets, screws. Each one adds its price to the total." | Tape · v1 a-major | small laundry room, bare wall with a pencil level line, pine boards leaning, cold window light, yellow tape measure | queued |
| Feb 22 | 1 | Reel | Price Tag | Items with a price | "Bathroom fittings from five shops: every one on one list, with its price." | Blueprint · v4 d-major | boxed taps and a shower head on a bare floor, spring light | queued |
| Feb 22 | 2 | Carousel | In Order | Tasks (timeline) | "How long a kitchen renovation takes, phase by phase." | — | kitchen during first-fix, open ceiling, cables hanging, neutral light | queued |
| Feb 22 | 3 | Reel | Running Total | Running total | "Loft conversion, month two: is it still on budget?" | Level · v2 g-min | new dormer timber frame with sky behind, clear morning light | queued |
| Feb 22 | 4 | Carousel | Season | Budget first (outdoor) | "Patio for the summer: set the budget while it's still cold." | — | frosty garden, stacked paving slabs, pale low sun | queued |
| Feb 22 | 5 | Reel | In Order | Tasks per phase | "New garden fence in the spring: posts, then panels, then stain." | Tape · v3 e-min | garden boundary with new posts in fresh concrete, a string line, muddy lawn, soft overcast spring light | queued |

Plan totals (by week-of month): 71 posts — Oct 5, Nov 20, Dec 14, Jan 16,
Feb 16. Reels 34, carousels 37. All `queued`.

- Reel skin · music: skins rotate Tape → Blueprint → Level; music follows the
  Home Stories order v3, v0, v5, v1, v4, v2 (§5), so no variant repeats within
  6 consecutive reels. If a row is swapped or skipped, keep both orders and
  check the last 6 reels in `marketing-post looks`.
- Every post ends with "Download Home Stories free"; carousels may add "Save
  this for your next project" (§3 lists the other allowed CTAs).
- The Look column is a starting point, not a script: the nightly job still
  checks `marketing-post looks` and changes anything that repeats a recent
  post. Hooks may be tightened; the room + problem must stay. Reels open on a
  new moment of the matching real app footage (§5), cut around the new b-roll.
- Numbers in hooks ($25,000, $8,000, $12,000, $900 over, 52%, eight hours)
  are the scenario, not a statistic; never present them as facts about users
  or prices. "$25,000" and "52% of budget" are the site's own example project.
- Hooks name dates only when the date is in the calendar hooks table and is
  verified there.
- Pro features (PDF export, sharing, iCloud sync, reminders, the
  budget-vs-actual chart) are labelled "(Pro)" or "with Pro" in the caption
  every time.
- The nightly job may swap a row only per a §7 verdict, and must log the swap
  in §8.
- **Status** (spark#136): `queued` → `built <date> <postId>` (created,
  scheduled) → `posted <date> <postId>`. The nightly job builds the first
  `queued` row whose week has started (Week of <= today), one row per night,
  within §4's `Feed posts per week` over any 7 days (spark#255), and writes
  its status here. Rows leave this table once their post is published
  (spark#138).
- Extend the plan by ~4 weeks when fewer than 4 weeks of `queued` rows remain
  (next: March 2027 — the spring renovation season peak, Easter weekend
  projects, outdoor deck/patio builds), using the calendar hooks table; log it
  in §8.
- Every planned week holds §4's `Feed posts per week` rows (fewer only where
  §4's ramp sets a lower week), in §4's format mix; extend the plan with that
  many rows per week.

## 7. 7-day review procedure

1. Every night (no longer only Mondays), step 4 of the social job (`social_metrics.py report
   --app home-stories --mark`) lists the posts whose 7-day Postiz results do
   not yet have a §8 learnings-log row. Judge each once, the night it
   appears; it is marked reviewed and not listed again.
2. For each post, use the Postiz numbers the report gives (lifetime totals at
   7 days): IG views/reach/likes/comments/saves/shares/reposts, FB
   plays/reactions, and the post's reach vs the app's median.
3. Read Umami (site `home-stories.12f.dk`) for the 7 days after publish:
   referrers `instagram.com` / `l.instagram.com` and `facebook.com` /
   `lm.facebook.com`, plus the `appstore-click` and `download` events. There
   is no `src` tag yet (§2), so record these as funnel context only; they are
   not tied to a single post.
4. Use the report's **reach = IG reach + FB plays/views** and
   **eng = likes + comments + saves + shares + reposts + reactions** (both platforms).
5. Verdict:
   - **PASS**: reach ≥ 5, or saves ≥ 1, or shares ≥ 1.
   - **FAIL**: reach ≤ 1 and eng = 0.
   - **HOLD**: anything else.
   - **NO-DATA**: the report shows no data for the post (missing in Postiz).
     Do not judge the post.
6. Actions:
   - PASS: keep the series + format; add one more post of that series (new
     room, new look) to §6 within 2 weeks.
   - HOLD: no change.
   - FAIL: rewrite the next planned §6 row of the same series and format
     with a sharper room + problem hook (style 1–5 in §3).
   - Rotate out: a series+format combo that FAILs 2 reviews in a row is
     replaced in next week's plan by the best PASS combo.
   - Saves are the carousel signal; reach is the reel signal. Weigh them so
     when comparing formats.
   - The §4 cadence floor always holds.
7. Re-baseline: when the median reach of the last 8 reviewed posts is ≥ 20,
   propose new thresholds in §9 for Robert. Do not change them without his
   approval.
8. Append one row per post to §8, using this template:

   ```
   | YYYY-MM-DD | <post id> "<hook>" (<format>, <series>) | reach/eng/saves/shares, x median · IG reach · FB plays · Umami 7d ig/fb referrals, store taps | PASS/HOLD/FAIL/NO-DATA | <change made, or "none"> |
   ```

   Once a week Claude writes a dated "What works" block at the top of §8
   (`<!-- what-works: DATE -->`); never edit or remove it by hand.

## 8. Learnings log

Append-only. Newest at bottom. Never edit or delete rows.

| Date | Post | Numbers | Verdict | Change |
|---|---|---|---|---|
| 2026-10-15 | CREATED: this file (spark#140) | no baseline: look ledger empty, platform history not read | — | §1–§9 written; §6 = 71 queued rows, week of Oct 19, 2026 – week of Feb 22, 2027 (34 reels, 37 carousels). First §7 review due the Monday after the first post is 7 days old. |
| 2026-10-15 | 6ad0ae0918e5f5564886 "Guest bathroom done before Thanksgiving? The order the trades need." (carousel, In Order) | built and scheduled 2026-10-21T22:00:00Z; 9 slides (2 fresh photos + 7 text); Gate 1 pass; Claude design task 20261015-1226 + review PASS round 1 | built | First post of the new plan. Angle = sequence, not budget (every backfilled 2026-08 post is a budget/scope angle). Photo A needed 5 re-renders: Flux kept adding a toilet/sink and a legible "0" on an outlet plate; final take is an empty stud-walled room. Funnel 7d flat (0 landings, 1 store tap) — post kept product-focused. |
| 2026-10-16 | 6ad1ad4e342b4b90aa3c "Kitchen wall open, pipes showing? Photograph it before the plasterboard goes up." (reel, Behind the Wall) | built and scheduled 2026-10-21T22:00:00Z; 20 s five-scene cut (real photo-timeline footage grid + week view, 2 fresh LTX clips); Tape skin, Archivo 800, music v3 e-min, clips low; TPK -1.5 dBTP / -14.6 LUFS; Gate 1 pass; Claude design 20261016-0611 + review PASS round 1. Angle = proof/insurance, product-focused (funnel 7d flat: 0 social landings, 1 store tap). Note: 6ad0ae09 (Oct 19 #1 built) is gone from Appwrite (404) — superseded by published 6ad0e248, so no slot clash. Fresh-shoot rule held (new stills/clips, different light/mood); no --allow-similar. |
| 2026-10-19 | 6ad59a2011add2b1e1f0 "Kitchen budget $25,000. The overrun doesn't announce itself." (reel, Running Total) | built and scheduled 2026-10-28T22:00:00Z; 20.5 s four-scene cut (real budget footage t=9.5 s budget screen + t=4.0 s item entry → overview, non-overlapping windows; 2 fresh LTX clips from stills hs-social-20261019-s1/s2); Blueprint skin Archivo 700, music v0 c-major (§5 order, reel #2); machine checks PASS (-14 LUFS, -1.4 dBTP, hook at 0.0 s, accent #4c93ff measured, one CTA); Gate 1 pass; Claude design 20261019-0542 + review PASS round 2 (round 1 FAIL: marketing.md pending, fixed). Funnel 7d flat (0 social landings, 0 store taps) — post kept product-focused on the real budget screen. | built | Fresh look: 1980s semi-detached kitchen mid-install, honey birch-ply carcasses, low late-afternoon pale-gold sun (differs from recent morning terracotta / cool-grey overcast / bright daylight). Scene-3 on-screen text shortened to ≤6 words ("Mark it. Log it." + sub "Keep it apart."); materials/labour/contractor sub dropped from the footage scene (footage splits by status, not cost type — kept in captions verbatim). |
| 2026-10-20 | 6ad6e740c5fd326abca7 "Three quotes for one bathroom, and no two cover the same work." (carousel, Paper Trail) | built and scheduled 2026-10-28T22:00:00Z (Wednesday, the app's best slot); 9 slides (7 fresh garage photos + 2 text, bar layout); look: garage, cold fluorescent (green-white), teal-grey; Gate 1 pass; Claude design 20261020-0536 + review PASS round 2 (round 1 FAIL: §6/§8 pending by pipeline order, slide-9 body cut to 2 sentences, stray period removed). Funnel 7d flat (0 social landings, 0 store taps, 25 pageviews / 15 visitors) — kept product-focused on the free documents feature. | built | Tape-measure photo slide re-shot twice (Flux drew legible tape numbers and a STANLEY logo) and swapped for a blank yellow sticky-note flat-lay; hook slide re-shot once (one sheet instead of three, warm light). Oct 28 slot: the design's Oct 28 conflict was stale — the Oct 26 #1 reel was published 2026-10-19T16:46Z and the live schedule showed no upcoming posts, so the Wednesday slot was taken. |
| 2026-10-21 | 6ad83caa21351d832401 "Wet leaves in the gutters, grey drizzle, and the cold months on the way." (carousel, Season) | built and scheduled 2026-10-28T22:00:00Z (Wednesday, the app's best slot; inside the Oct 26 row week); 9 slides (7 fresh autumn walk-round photos + 2 text, centered layout); look: 1960s brick exterior, wet russet/ochre leaves and moss, fine drizzle, pale low sun-break, pewter sky, warm russet/moss mood; Gate 1 round 1 pass; Claude design 20261021-0540 + review PASS round 2 (round 1 FAIL: post + marketing.md pending by pipeline order; prune of the published Oct 26 #2 row flagged — verified 6ad6e740 published, publishedAt 2026-10-20T04:02Z, both platforms published, so no slot clash). Funnel 7d flat (0 social landings, 0 store taps; 27 pageviews / 18 visitors) — kept product-focused on the free tasks feature. | built | Hook tightened (the row hook's "weeks away" dropped — first-frost timing is unverified, §9). Platform shape confirmed from the two most recent published carousels: photo slides store only the prompt string, so the hook headline lives in the first line of the caption and the value text slide sits mid-deck (slide 4); CTA slide 9. No re-renders: all 7 photos passed the vision check on the first pass (no legible text, faces, phones or brands; a faint illegible ladder label on P1 is within the rules). Minor brief deviations kept: P3 side wall + eaves instead of the gable end, P4 hose hanging loose (tape on the tap body), P5 sticky note on the sill, P7 no foam lagging. Slot 2026-10-28T22:00Z free per the live schedule (no upcoming posts). |
| 2026-10-22 | 6ad0e248e92723a98c95 "Guest bathroom done before Thanksgiving? The order the trades need." (carousel, In Order) | IG r/l/c/s/sh 0/0/0/0/0 (impressions 0) · FB r/l/c/s/sh all null · Umami 7d (10-15 → 10-22): 0 ig / 0 fb referrals, 0 store taps (28 pageviews / 18 visitors, top referrer google.com) | NO-DATA | none — re-review next Monday: metrics stale (metricsUpdatedAt 2026-10-15T16:00Z, >24 h) and all FB fields null, so the post is not judged. Published 2026-10-15T14:34Z, both platforms; replacement for 6ad0ae09 (2026-10-15 row). |
| 2026-10-25 | 6add985cd602d5364089 "1970s hallway carpet up, oak boards down: before and after, side by side." (reel, Before/After) | built and scheduled 2026-11-04T22:00:00Z; 22.5 s five-scene cut (real footage-photos.mp4 side-by-side Before & After view, t=19.5–23.5 — fresh window, non-overlapping with the 8.5–13 and 14.5–19 the earlier reels used; 2 fresh LTX drift clips from stills s1_00002 / s3_00006; stills s2_00004, s4_00002); Level skin Archivo 600, music v5 c-min (§5 order, 3rd reel); machine checks PASS (−14 LUFS, −1.4 dBTP, hook at 0.0 s, accent #3fbf8f measured, one CTA); Gate 1 pass; Claude design 20261025-0539 + review PASS round 2 (round 1 FAIL: hallway consistency — after 3 re-shoot rounds Flux could not hold one hallway, so the design fallback applied: on-screen "Same angle." dropped, scenes read Day one. / Carpet up. / Then the oak. / Two weeks later.; the side-by-side claim stays only over the real footage and in the captions as the verbatim app claim). Funnel 7d flat (0 social landings, 0 store taps; 25 pageviews / 21 visitors) — kept product-focused on the real side-by-side before/after feature. | built | Built 8 days ahead of the Nov 2 week start (nightly pace: the week is the next queued row and the platform schedule is free). Reel look: 1970s narrow hallway, beige carpet day one → bare dusty subfloor → oak plank stack → finished pale oak; cool blue-white daylight through front-door glass, pale oak and pine (differs from the recent brick-exterior drizzle, garage fluorescent, kitchen pale-gold and terracotta, bathroom overcast-greys). Note: platform published it 2026-10-25T06:01Z, ahead of its 2026-11-04 slot — publish-social consumed the ready post early; row pruned from §6 2026-10-26. |
| 2026-10-26 | 6ad0e248e92723a98c95 "Guest bathroom done before Thanksgiving? The order the trades need." (carousel, In Order) | re-review (Monday): IG r/l/c/s/sh 0/0/0/0/0 (impressions 0) · FB r/l/c/s/sh all null · Umami 7d (10-19 → 10-26): 0 ig / 0 fb referrals, 0 store taps (25 pageviews / 21 visitors, top referrer google.com) | NO-DATA | none — metrics still stale (metricsUpdatedAt 2026-10-15T16:00Z, >9 days old; collect-metrics has not touched the doc since one cycle after publish) and FB fields still null, so the post is not judged. Third NO-DATA; if metrics stay stale next Monday, stop re-reviewing this doc and flag the collector to Robert in §9. |
| 2026-10-26 | 6adee1296e33fe385376 "Bathroom refresh: where the money went. Materials, labour, contractor." (carousel, Running Total) | built and scheduled 2026-11-04T22:00:00Z; 9 slides (2 fresh photos + 7 text, poster layout); look: 1990s shower room mid-refresh, sage-green tiles on bare cement board, low soft winter morning sun through a frosted side window, warm sage/cream/cement tones (differs from the recent hallway cool blue-white, brick-exterior drizzle, garage fluorescent, kitchen pale-gold, terracotta and the bright/cool-grey bathrooms); Gate 1 pass; Claude design 20261026-0551 + review PASS round 2 (round 1 FAIL: marketing.md pending by pipeline order; slide-9 body cut to 2 sentences, photo-A record prompt matched to the render, §8 table blank line removed). Funnel 7d flat (0 social landings, 0 store taps; 25 pageviews / 21 visitors, top referrer google.com) — kept product-focused on the free payments-split feature. | built | Photo A re-rendered once (Flux put legible numbers on the sticky note); tape-yellow note absent from photo A's final take (dropped per §3 where it fights the scene; present in photo B); look line adapted to the renders (soft warm morning light, not the design's rose-peach); comment-driver question added to both captions. Platform note: the last five ready posts all published hours-to-days ahead of their slots; the 2026-11-04 slot is valid and the live schedule is free, but early publish is likely. |
| 2026-10-27 | 6ae038362543c1ece700 "Found the sink online at midnight? Save it to the bathroom project, price included." (reel, Price Tag) | built and scheduled 2026-11-05T22:00:00Z (the design\'s Nov 4 22:00Z slot was held by 6adee1296e33fe385376 at design time; the live schedule showed no other upcoming posts and the row\'s week is Nov 2–8, so Nov 5 22:00Z was kept); 20 s four-scene cut (real footage-items.mp4 trim 7 s: new-item form with name/shop/price entry, then fresh LTX push-in clip of the boxed basin, then fresh notepad/gloved-hand still, then footage-items.mp4 trim 13 s: items list with prices — footage windows unused by any earlier reel); Tape skin Archivo 800, music v1 a-major (§5 order, 4th reel); machine checks all PASS (−14 LUFS, −1.5 dBTP, hook at 0.0 s, accent #ffc300, one CTA, new visual every 4 s); Gate 1 pass; Claude design 20261027-0559 + review PASS round 2 (round 1 FAIL: captions did not open with the hook, reel did not open on the footage, one clip used twice, marketing.md pending by pipeline order — all fixed; clip volumes lowered to bring the true peak from −0.8 to −1.5 dBTP). Funnel 7d flat (0 social landings, 2 store taps; 15 pageviews vs 25) — kept product-focused on the free items/share-a-product feature. | built | Fresh look: 1990s hallway at night, one warm work-lamp tungsten source, deep amber shadows, boxed basin + notepad/hand stills (differs from the recent hallway cool blue-white daylight, garage fluorescent, shower sage morning sun, brick drizzle, kitchen pale gold, terracotta). Boxed-basin still took 2 re-renders (Flux drew an installed sink, then a legible "4.2" shipping label); notepad still passed first take; LTX clip frame-checked clean. Note: recent ready posts have published hours-to-days ahead of their slots — early publish likely. |
| 2026-10-27 | 6ad59a2011add2b1e1f0 "Kitchen budget $25,000. The overrun doesn't announce itself." (reel, Running Total) | §7 review (first Monday due): IG r/l/c/s/sh 1/0/0/0/0 (impressions 1) · FB r null / reactions 0 / comments 0 / shares 0 · Umami 7d (10-20 → 10-27): 0 ig / 0 fb referrals, 2 store taps (15 pageviews / 13 visitors, top referrer google.com) | NO-DATA | none — metrics stale (metricsUpdatedAt 2026-10-19T18:00Z, ~8 days old; collect-metrics last touched the doc one cycle after publish, same pattern as the 6ad0e248 re-reviews) and FB fields still null. Rerun next week; not judged. |
| 2026-10-27 | 6ad6e740c5fd326abca7 "Three quotes for one bathroom, and no two cover the same work." (carousel, Paper Trail) | §7 review (first Monday due): IG r/l/c/s/sh 0/0/0/0/0 · FB r/react/c/s/sh all null · Umami 7d (10-20 → 10-27): 0 ig / 0 fb referrals, 2 store taps (15 pageviews / 13 visitors, top referrer google.com) | NO-DATA | none — metrics stale (metricsUpdatedAt 2026-10-20T06:00Z, ~7 days old) and FB fields still null, so the post is not judged; rerun next week. |
| 2026-10-27 | 6ad1ad4e342b4b90aa3c "Kitchen wall open, pipes showing? Photograph it before the plasterboard goes up." (reel, Behind the Wall) | §7 review (due window: published 2026-10-19T13:35Z) | NO-DATA | none — the Appwrite post doc is gone (404 document_not_found on read, 2026-10-27), so there are no metrics to judge. Same doc-loss pattern as 6ad0ae09 (Oct 15 row, superseded per the §8 2026-10-16 row). Flagged: two post docs are missing from Appwrite without a deletion trail — Robert to check the platform (see §9). |
| 2026-10-28 | 6ae1832c157b8b29601b "Attic conversion: what has to happen before the insulation goes in." (carousel, In Order) | built and scheduled 2026-11-04T22:00:00Z; 9 slides (2 fresh attic photos + 7 text, bar layout — the rotated text-slide layout marketing-post chose); look: 1950s terraced-house attic, bare pale-pine rafters and collar ties, one roof-window shaft of cold clear-sky white morning light with dust in the beam, slate-blue shadows, pale pine and old grey boards, first-fix grey cable run + copper stub on a rafter in photo B; Gate 1 pass; Claude design 20261028-0540 + review FAIL round 1 (marketing.md pending by pipeline order) then PASS round 2. Funnel 7d flat (0 social landings, 2 store taps; 11 pageviews / 11 visitors) — kept product-focused on the free tasks feature. | built | Photo A re-rendered once (Flux added a step ladder and a warm wall-window light instead of a cold roof-window shaft); photo B passed the second take (copper stub + grey cable; the tape-yellow note was absent and a green tape marker remained — kept per §3, raw marker, no brand). Slide serialised to ≤2048 by shortening the two record prompts (renders unchanged). FB caption: /downloads free-downloads line added and "week three / six weeks later" reworded (Claude review minors). Slot 2026-11-04T22:00Z free per the live schedule (no upcoming posts). Platform note: recent ready posts have published hours-to-days ahead of their slots — early publish likely. |

| 2026-10-31 | 6ae5b2632005abbb597e "Thanksgiving guests in under three weeks and the bathroom is $900 over. Where did it go?" (reel, Running Total) | built and scheduled 2026-11-11T22:00:00Z; 20 s four-scene cut (real budget footage-budget.mp4 0.5-4.0 s — the fresh window, ending where the 6ad59a20 window 4.0-9.0 s starts, so no frame overlap; fresh LTX push-in clip from still hs-social-20261031-s2; fresh stills hs-social-20261031-s3 tap close-up and hs-social-20261031-s4c flat-lay, tape numbers out of focus per §3); Blueprint skin Archivo 700, music v4 d-major (§5 order, 5th reel); machine checks all PASS (20.00 s, -14.1 LUFS, true peak -1.4 dBTP, limiter 1.7 dB, hook at 0.0 s, accent #4c93ff, one CTA, every scene ≤4 s); Gate 1 pass; Claude design 20261031-0553 + review PASS round 3 (rounds 1-2 FAIL: footage window extended into the 6ad59a20 4.0-9.0 window — S1 trimmed back to 0.5-4.0 and the 1.0 s moved to the end card; true peak above the -1.4 ceiling — v4 is ~2.4 dB quieter than the other beds, so the pipeline gain pushed its fast transients past this ffmpeg build's 5 ms limiter and the raw bed delivered 0.0 dBTP; the delivered bed (v4bed-D.wav) is the same music.mjs v4 d-major melody with a level pass: body +2.5 dB and a 1 ms pre-limiter at -6 dBFS on the fastest transients, music.mjs left untouched; delivered -1.4 dBTP); scheduled 2026-11-11T22:00Z (Wednesday, best slot, ≥20 h from the last published 2026-10-28T05:17Z). Funnel 7d: 0 attributed social landings (no /go/ hop yet), 4 store taps (3 appstore-click, 1 download) — post kept product-focused on the real running-total footage. | built | S4 no longer reuses footage-budget.mp4 9.5-13.5 (already burned by 6ad59a20) — fresh flat-lay still instead. S1 sub is room-neutral ("Three weeks to go.") because the footage demo project is a kitchen renovation while the hook is a guest bathroom; the running-total demo is carried by the real footage, the bathroom narrative by the fresh b-roll. v4 d-major kept per §5 rotation despite the level pass (variant rotation is mandatory; the pass is a per-post delivery fix, not a change of the committed bed). |
| 2026-11-02 | §7 review (Monday) — published posts 7–13 days old (+1-day grace): 6add985c (Oct 25 reel, 8 days), 6adee1296 (Oct 26 carousel, 7 days), 6ae03836 (Oct 27 reel, grace), 6ae1832c (Oct 28 carousel, grace) | IG r/l/c/s/sh 96/0/0/0/0 (6add985c) · 0/0/0/0/0 (6adee1296, 6ae03836, 6ae1832c) · FB all null · Umami 7d (Oct 26 – Nov 2): 0 attributed social landings, 4 store taps (3 appstore-click, 1 download), 23 pageviews / 22 visitors, top referrers google.com, facebook.com, m.facebook.com (2 each) | NO-DATA (4/4) | none — metrics stale for every doc (metricsUpdatedAt 5–8 days old, last touched one cycle after publish; FB fields null), so no post is judged; rerun next Monday. 6add985c's IG reach 96 is the strongest number in the log so far but its doc is stale, so it is not judged per §7 rule 5. Also: tonight builds Nov 9 #2 (Price Tag carousel, Black Friday tool deals), the first row of the Nov 9 week. |
| 2026-11-01 | §7 review (Monday) — published posts 7–13 days old: 6ad0e248 (Oct 15/19 carousel), 6ad59a20, 6ad6e740 (Oct 19/20 reels), 6ad1ad4e (Oct 16 reel), 6adee1296 (Oct 26 carousel, published within 6 days), 6ae03836 (Oct 27 reel, published within 5 days), 6ae1832c (Oct 28 carousel, published within 4 days) | collect-metrics has not updated the doc metrics since one cycle after publish for every doc (metricsUpdatedAt ~Oct 15–20, days to >11 days old; FB fields null), so no doc has current numbers to judge; 6ad1ad4e's doc is gone (404, 2026-10-27) | NO-DATA (7/7) | none — re-review next Monday; third stale-metrics round for 6ad0e248, so if it is still stale then the collector failure goes to Robert in §9 (flag already there, §9 2026-10-26 row). Umami 7d (Oct 25 – Nov 1): 0 attributed social landings, 4 store taps (3 appstore-click, 1 download), 23 pageviews / 23 visitors, top referrers facebook.com, m.facebook.com, google.com (2 each). Also: plan_prune removed the published Nov 9 #1 row (6ae5b2632005abbb597e); no §6 row due tonight — the week of Nov 9 starts in 8 days (>7), the next due week is Nov 16. |
| 2026-11-02 | 6ae81bbfea12c717bbd7 "Black Friday tool deals: put the price on the project before it goes in the cart." (carousel, Price Tag) | built and scheduled 2026-11-11T22:00:00Z (Wednesday, the app's best slot; inside the Nov 9-15 week, ≥20h from the last published 2026-10-31T09:30Z, no upcoming posts); 9 slides (2 fresh shed photos + 7 text); look: 1930s brick garden-shed workshop, overcast grey-white north light from one small frosted window, moss-green and rust with steel grey, straight-on hook photo + true top-down flat-lay payoff (deliberately moved off the row's garage start point and off the Oct 20 cold-fluorescent garage look per #133); Gate 1 pass; Claude design 20261102-0559. Funnel 7d (0 attributed social landings, 4 store taps, 23 pageviews / 22 visitors) — kept product-focused on the free items feature. | built | Photo A re-rendered once (take 1 had garbled tool shapes on the pegboard wall); photo B re-rendered twice (take 1 drew a legible STANLEY on the tape measure, take 2 was a high-angle shot with wall — final take is a clean top-down flat-lay with no tape measure; the design's chisel set + plane came out as files + clamp, clean shapes, kept). Slide serialised 1822 chars (≤2048); IG 783 chars, FB 1352 (rewrite). No --allow-similar. Expect early publish per the last six ready posts. |
| 2026-11-03 | 6ae980785cc5c49ec996 "Change order on the kitchen. Where is the original quote?" (reel, Paper Trail) | built and scheduled 2026-11-11T22:00:00Z (Wednesday, the app's best slot; live schedule at build time: no upcoming posts, last published 2026-11-02T05:16Z — ≥20 h; the Nov 9 #2 carousel at the same slot had published early on Nov 2, so it was free); 20.00 s four-scene cut: S1 real footage-projects.mp4 1.0–5.0 s (My Project Stories list → kitchen project dashboard, Budget Overview + Time Log + Tasks — a fresh window never used by an earlier reel; "Amazon" in the items list first appears at 5.1 s, outside the window, verified frame by frame) with the hook at 0.0 s, S2 fresh LTX push-in clip from still s2 (rainy 2000s kitchen, birch-ply worktop, blank papers), S3 fresh still s3 (folded papers + bulldog clip, zoom), S4 fresh still s4 (top-down flat-lay, pencil crosses, yellow sticky note); Level skin Archivo 600, music v2 g-min (§5 order, reel #6); machine checks all PASS (−14.0 LUFS, −1.4 dBTP, limiter 1.2 dB, hook at 0.0 s, accent #3fbf8f measured, one CTA); Gate 1 pass; Claude design 20261103-0538, review round 2 (round 1 FAIL: footage scene order, true peak, marketing.md pending — all fixed). Funnel 7d (0 attributed social landings, 2 store taps, 22 pageviews / 21 visitors) — kept product-focused on the project dashboard. | built | **footage-notes.mp4 is unusable**: its demo types a legible "Farrow & Ball" paint brand into the note at ~1.7 s and shows it in the search results through 17.5 s, so every window ≥1.7 s breaks the no-brands rule (verified frame by frame with vision across the whole 17.7 s take); the design's 9.5–13.5 s window was contaminated. Replaced with footage-projects.mp4 1.0–5.0 s and kept the design's scene-1-on-footage rule; on-screen text over the footage is the hook only (no result claim — the dashboard shows budget + tasks, not the quote). Music: raw v2 bed −19.6 LUFS vs v0/v3 −19.1 (within 1.5 dB of the median, no pass needed for body), but the final mix hit −1.3 dBTP (end-card transient, 0.1 over the −1.4 ceiling); delivered bed assets/home-stories/hs-pt-20261103/v2bed-D.wav (v2 melody, +2.5 dB body, 1 ms pre-limiter at −6 dBFS, music.mjs untouched) at track.gain −1.0 dB and LTX clip volume 0.2 → delivered −1.4 dBTP. Stills s2/s3/s4 all passed first take; LTX clip frame-checked 0–5 s (stable push-in, no drift/text/faces/brands). IG 657 chars (hook first, claim-sheet lines verbatim, CTA last); FB 924 chars rewrite (/downloads line, App Store link, 5 hashtags, no calendar tag — Black Friday is Nov 27, not this row's angle). Note for future Paper Trail reels: a notes recording without the paint-brand text is needed (footage-projects dashboard shown here, not notes). |
| 2026-11-04 | 6aeabd58347d8f08f04f "Kitchen renovation, week three: budget_v7_final_FINAL.xlsx." (carousel, Spreadsheet vs) | built and scheduled 2026-11-11T22:00:00Z (Wednesday, the app's best slot; inside the Nov 9–15 week, no upcoming posts, ≥20 h from the last published 2026-11-03T06:46Z); 9 slides (2 fresh photos + 7 text, poster layout); look: 1900s terraced back kitchen-diner, one hard midday winter sun through a tall sash window, crisp window-bar shadows, dark-stained pine table + stripped cooking wall, ochre plaster / bottle-green skirting / ink-dark table (deliberately off the row's night-tungsten start point and off all 12 recent looks per #133); Gate 1 pass; Claude design 20261104-0537 + review round 2 (round 1 FAIL: marketing.md pending by pipeline order). Funnel 7d (0 attributed social landings, 2 store taps — 1 appstore-click + 1 download, 25 pageviews / 24 visitors) — kept product-focused on the site's own spreadsheet-vs-app comparison. | built | Slide-1 filename moved from headline to body: the unbreakable token "budget_v7_final_FINAL.xlsx." (1266 px) exceeds the 864 px headline budget and the renderer word-wraps on spaces only, so it would clip; at the body font size it renders fully. Headlines on slides 4/7/8 shortened to fit. Photo A needed 2 renders (take 1 drew an Apple logo on the laptop lid and liney printouts; take 2 clean: logoless laptop, blank printouts, window-bar shadows). Photo B passed first take. No --allow-similar. Expect early publish per the last six ready posts. |
| 2026-11-09 | §7 review (Monday) — published posts 7–13 days old: 6ae81bbfea12c717bbd7 (Nov 2 carousel, 7 days), 6ae980785cc5c49ec996 (Nov 3 reel, 6 days +1-day grace) | IG r/l/c/s/sh 0/0/0/0/0 (both) · FB all null (6ae81bbf) / r null, 0 reactions (6ae98078) · Umami 7d (Nov 2–9): 0 social landings, 0 store taps, 14 pageviews / 9 visitors, top referrer facebook.com=2 | NO-DATA (2/2) | none — both docs stale (metricsUpdatedAt 2026-11-02/03, one cycle after publish, ~6–7 days old; FB fields null for the carousel), so neither post is judged; rerun next Monday. Same stale-metrics pattern flagged in §9. |
| 2026-11-09 | 6af15ce4de6d168abb7e "Living-room floorboards up: shoot the joists before they disappear again." (reel, Behind the Wall) | built and scheduled 2026-11-18T22:00:00Z (Wednesday, the app's best slot; inside the Nov 16–22 week, live schedule free at build time, ≥20 h from the last published 2026-11-04T05:16Z); 18.5 s four-scene cut (real footage-photos.mp4 5.0–8.5 s project photo-timeline grid + dated task list, then 24.0–28.0 s side-by-side Before & After screen — both fresh windows, the IKEA/Home Depot/Lowe's item list at ~13.3 s avoided; fresh LTX push-in clip c1 from still s1, still s3 top-down joist flat-lay); Tape skin Archivo 800, music v3 e-min (§5 order, reel #7); machine checks all PASS (18.50 s, −13.9 LUFS, −1.0 dBTP after scene-2 clip volume 0.42, limiter 1.5 dB, hook at 0.0 s, accent #ffc300 measured, one CTA, every scene ≤4 s); Gate 1 pass (round 2: S4 on-screen text claimed a same-room same-angle match over the kitchen demo footage — replaced with the verbatim photo-timeline claim; FB caption's invented "for the next ten days" removed). Funnel 7d flat (0 social landings, 0 store taps) — kept product-focused on the real photo-timeline feature. | built | Not reviewed by Claude: OAuth session expired (claude-consult exit 2, non-transient auth failure) — Gate 1 carried the review. Built 7 days ahead of the Nov 16 week start (nightly pace: the week is the next queued row, the platform schedule is free). Fresh look: 1970s living room, floorboards up, bare joists + grey cable run + copper stub, soft overcast north-window light, pale pine and old oak (differs from the recent kitchen/shower/garage/attic/shed/bathroom looks; no living-room scene in the last 12). Scene-2 clip volume set 0.42 (~−7.5 dB) to bring the true peak from −0.7 to −1.0 dBTP (the v3 bed's transient ceiling); music.mjs untouched. s4 still (finished room) rendered but not used — the real footage carries the payoff. No --allow-similar. Expect early publish per the last six ready posts. |
| 2026-11-10 | 6af2a13c5f8ff86948ec "The living room gets painted before the holidays: the order that saves a second coat." (carousel, In Order) | built and scheduled 2026-11-18T22:00:00Z (Wednesday, the app's best slot; live schedule free at build time, last published 2026-11-09T05:46Z, >=20 h); 9 slides (2 fresh photos + 7 text, bar layout); look: 2000s living room mid-paint then repainted — one flat-white primer wall vs a soft warm greige finished wall, same honey-oak trim and window, flat overcast white daylight shifting to warm late-afternoon sun, dust sheet + yellow masking tape in the before shot, straight-on 28mm chest height (off the Nov 9 1970s floorboards-up overcast look and off all 12 recent looks per #133); Gate 1 pass; Not reviewed by Claude (OAuth session expired, exit 2, non-transient auth failure) — Gate 1 carried the review. Funnel 7d: 0 attributed social landings, 0 store taps, 16 pageviews / 11 visitors — kept product-focused on the free tasks feature. | built | Both photos passed the vision check first take (no legible text, faces, phones, brands or garbled objects); text slides verified full-text in the dry-run previews. Slide serialised 1728 chars (<=2048); IG 732 chars, FB 1422 (rewrite). Scheduled 2026-11-18T22:00Z inside the Nov 16-22 week. No --allow-similar. Expect early publish per the recent ready posts. |

| 2026-11-11 | 6af3fb10b63431032e95 "Weekend deck rebuild: how many hours did it really take?" (reel, Running Total) | built and scheduled 2026-11-18T22:00:00Z (Wednesday, the app's best slot; live schedule free at build time, last published 2026-11-10T04:51Z, >=20 h); 18.5 s four-scene cut (real footage-tasks.mp4 6.0-10.0 s - dashboard Time Log Overview into the Log Time / Start Timer action sheet; a fresh window, footage-tasks never used by an earlier reel; verified frame by frame: no modal before 6.0, no Amazon/brand in window, demo project is a kitchen so on-screen text kept room-neutral; fresh LTX push-in clip c1 from still s1 at volume 0.4; fresh stills s2 (gloved hand + blurred tape measure) and s3 (finished deck, cold low sun)); Blueprint skin Archivo 700, music v0 c-major (§5 order, reel #8 - v0 last used in reel #2, no repeat within 6); machine checks all PASS (18.50 s, -14.1 LUFS, -1.3 dBTP, limiter 1.1 dB, hook at 0.0 s, accent #4c93ff measured, one CTA, every scene <=4 s); Gate 1 pass (round 1: s2 take 1 had legible tape numbers - re-rendered blurred; every clip/still/end-card frame vision-checked clean); Not reviewed by Claude (OAuth session expired, exit 2, non-transient auth failure) - Gate 1 carried the review. Funnel 7d flat (0 social landings, 0 store taps, 19 pageviews / 12 visitors) - kept product-focused on the real time-log footage. | built | Fresh look: winter backyard deck build, low cold winter sun with long blue shadows, frost on the lawn, figure from behind, yellow tape measure as the only warm note (no winter backyard or low-sun outdoor scene in the last 12 looks; off all recent overcast-interior / night-tungsten / fluorescent looks per #133). IG 825 chars, FB 1384 (rewrite). s1/s3 stills and c1 passed the vision check first take. No --allow-similar. Expect early publish per the recent ready posts. |
| 2026-11-12 | 6af5457e8591bb4736b3 "Nursery before the baby arrives: the budget, item by item." (carousel, Running Total) | built and scheduled 2026-11-18T22:00:00Z (Wednesday, the app's best slot; live schedule free at build time, no upcoming posts, >=20 h from the last published 2026-11-11T05:31Z); 9 slides (2 fresh photos + 7 text, centered layout); look: 1950s nursery mid-renovation, one wall half-painted sage with a crisp masking line, new light-wood crib, bare pale-pine floor, one warm low late-afternoon winter sun raking across the floor with dust in the beam, small yellow masking-tape strip the only accent; slide 8 a true top-down flat-lay of sage muslin bedding, lid-on paint pail and a roll of plain masking tape on the floorboards in the same warm low light; Gate 1 pass; Not reviewed by Claude (OAuth session expired, exit 2, non-transient auth failure) - Gate 1 carried the review. Funnel 7d flat (0 social landings, 0 store taps, 24 pageviews / 21 visitors) - kept product-focused on the free items + running-total feature. | built | Both photos passed the vision check (photo A first take; photo B re-rendered once - take 1 drew a legible STANLEY brand + 25' on the tape measure, so it was swapped for a plain masking-tape roll as the tape-yellow note, per the no-brands rule; final take clean). Slide serialised <=2048 (record prompts trimmed, renders unchanged); IG 864 chars, FB 1195 (rewrite). No --allow-similar. Expect early publish per the recent ready posts. |
| 2026-11-16 | 6afac3d23d26aec9d586 "Black Friday: three tools in the cart. Each one belongs to a project total." (reel, Price Tag) | built and scheduled 2026-11-18T22:00:00Z (Wednesday, the app's best slot; live schedule free at build time, >=20 h from the last published 2026-11-12T05:06Z); 17.0 s four-scene cut (real footage-tasks.mp4 10.5-12.5 s - kitchen project dashboard Budget Overview donut (Budget $25,000 / Spent $12,950) + Time Log, a fresh window: the burned Nov 11 window is 6.0-10.0 s and Amazon first appears at 13.0 s, both outside it, verified frame by frame; the design's footage-budget.mp4 window was dropped - every window of that take is burned per the ledger (0.5-4.0, 4.0-9.0, 9.5-13.5) and footage-items.mp4 4.0-5.5 s is a spinner + photo picker); fresh LTX push-in clip c1 from still s2 (plain kraft boxes, workbench), stills s3 (lid-half-open foam box) and s4 (top-down flat-lay, pencil/blank tag/yellow sticky note), all vision-checked clean); Level skin Archivo 600, music v5 c-min; machine checks all PASS (17.00 s, -13.9 LUFS, -1.3 dBTP, limiter 1.4 dB, hook at 0.0 s, accent #3fbf8f measured, one CTA, every scene <=4 s); Gate 1 pass (round 2: FB caption's invented tool types and 'on sale' removed); Claude design 20261116-0628, review round 3 (rounds 1-2 FAIL: footage window - footage-budget.mp4 fully burned per the ledger, S1 swapped to the fresh footage-tasks.mp4 10.5-12.5 s window, re-rendered and frame-checked; scene-1 sub set to the hook-only line; look line corrected to 'real project dashboard (Budget Overview)') - remaining items were the pipeline steps (create the post, then this marketing.md update), done after the round cap. Funnel 7d flat (0 social landings, 0 store taps, 34 pageviews / 31 visitors) - kept product-focused on the items/running-total feature. | built | Fresh look: 1990s home garage workbench, new tools in plain unmarked kraft boxes on a honey-plywood bench, one overhead LED strip light in neutral-warm white with fine sawdust in the beam, matte-black and kraft-brown with raw pine and a tape-yellow note (off all 12 recent looks per #133; reel opens on the real project dashboard). Stills s2/s3/s4 and clip c1 passed the vision check first take. IG 615 chars, FB 929 (rewrite). No --allow-similar. Expect early publish per the recent ready posts. |
| 2026-11-17 | §7 review (Monday) — published 7–13 days old: 6aeabd58347d8f08f04f (Nov 4 carousel, 13 days, Spreadsheet vs), 6af15ce4de6d168abb7e (Nov 9 reel, 8 days, Behind the Wall), 6af2a13c5f8ff86948ec (Nov 10 carousel, 7 days, In Order) | IG r/l/c/s/sh 0/0/0/0/0 (all three, impressions 0) · FB r/react/c/s/sh all null · Umami 7d (Nov 10–17): 0 attributed social landings, 1 store tap (appstore-click=1), 35 pageviews / 31 visitors, top referrers search.brave.com / google.com / homerenovationtipsandtricks.com (1 each) | NO-DATA (3/3) | none — all three docs stale (metricsUpdatedAt 06:00 on the publish day, 7–13 days old, last touched one cycle after publish; FB fields null), so no post is judged; rerun next Monday. Same stale-metrics pattern flagged in §9. Also: tonight builds Nov 23 #2 (Before/After carousel, guest room finished for Thanksgiving). |
| 2026-11-17 | 6afbe72e15dc842d7d83 "Guest room finished in time for Thanksgiving. Do you still have the photo of day one?" (carousel, Before/After) | built and scheduled 2026-11-25T22:00:00Z (Wednesday, the app's best slot; inside the Nov 23–29 week, before the Nov 26 Thanksgiving moment, >=20 h from the last published 2026-11-16T09:01Z, no upcoming posts); 9 slides (2 fresh guest-room photos + 7 text, poster layout); look: 1930s semi-detached guest room, bare pink skim plaster to finished clay-pink limewash, oat linen bed, bare autumn branch in a jug, cool soft snow-morning light from one tall sash window, clay-pink / oat / oiled-oak palette, straight-on 28mm chest height; Gate 1 pass; slide serialised 1417 chars (<=2048); IG 804 chars, FB 1228 (rewrite); Funnel 7d flat (0 attributed social landings, 1 store tap, 35 pageviews / 31 visitors) - kept product-focused on the photo-timeline / before-after / slideshow features. | built | Look moved off the row's warm-dusk start point (too close to the Oct 31 warm wall-light dusk look and the Nov 12 warm low late-afternoon sun) to cool soft snow-morning light - no recent look used it (no sage, greige, dusk-lamp glow or warm low sun in the last 12). Photo A (before) and photo B (after) are the same room shot straight-on square-on at chest height (window left, bed centred) so the start/finish pair matches; photo B re-shot once (take 1 was a corner two-point view). Both photos vision-checked clean (no legible text, faces, phone screens, brands or garbled objects); the small tape-yellow note is a masking-tape strip on the sill in photo A. No --allow-similar. Claude design 20261117-0620 + review round 2 (round 1 FAIL: only the pipeline-order items - create the post and update this file). Expect early publish per the recent ready posts. |
| 2026-11-18 | 6afd2d66ab3f3d256b4e "Bought tiles on Black Friday? Keep the receipt with the project, not in a drawer." (carousel, Paper Trail) | built and scheduled 2026-11-27T22:00:00Z (Black Friday evening, the §6 "Post by Nov 27" moment; inside the Nov 23-29 week, live schedule free at build time, no upcoming posts, >=20 h from the last published 2026-11-17T05:48Z; Wed Nov 25 22:00Z left free for the Nov 23 #4 reel); 9 slides (2 fresh photos + 7 text, bar layout); look: 1960s bungalow dining nook, oiled-oak console under a bay window, high-key warm-white midday light through a sheer curtain from the left, deep aubergine-plum wall, oat and terracotta tile samples beside a blank folded receipt, straight-on 35mm chest height + one top-down flat-lay (moved off the row start point and off the recent clay-pink/cool snow-morning, warm-low-sun and dusk looks per #133); Gate 1 pass; Claude design 20261118-0534 + review round 1 FAIL (pipeline-order items + em-dash claims) then PASS pending round 2. Funnel 7d flat (0 attributed social landings, 1 store tap, 32 pageviews / 30 visitors, top referrers google.com=3, brave=1) - kept product-focused on the free documents feature. | built | Photo A passed the vision check first take; photo B re-rendered once (take 1 drew legible receipt text and a Staedtler-branded pencil; final take clean: blank receipt, plain tiles, no text/brands/faces/phone). Em dashes restored in the "not in a drawer" and /downloads claim lines per the review. Slide serialised 1423 chars (<=2048); IG 837 chars, FB 1024 (rewrite with the /downloads line and the App Store link). No --allow-similar. Expect early publish per the recent ready posts. |
| 2026-11-19 | 6afe87fb2ff778d15846 "Bathroom gutted, plumber on Tuesday, tiler on Friday. Who goes first?" (reel, In Order) | built and scheduled 2026-11-25T22:00:00Z (Wednesday, the app's best slot; inside the Nov 23-29 week; the Nov 17 and Nov 18 rows disagree on whether the guest-room carousel 6afbe72e holds that slot - it published early on 2026-11-17T05:48Z, so the live schedule check before create settled it as free: no upcoming posts, >=20 h from the last published 2026-11-18T05:03Z); 18.00 s five-scene cut (real footage-tasks.mp4 3.5-5.5 s - new-task form typing "Call the electrician", a fresh window: the burned windows are 6.0-10.0 and 10.5-12.5 s, verified frame by frame, no brand names; fresh LTX push-in clip c1 from still s1 at volume 0.4; fresh still s2 take 2 (copper stubs on a stud wall, zoom); real footage-tasks.mp4 19.9-22.0 s - task list, plays clean with no overlay; fresh still s3 top-down flat-lay, zoom); Tape skin Archivo 800, music v1 a-major (reel #9 - v1 last used in reel #4, no repeat within 6); machine checks all PASS (18.00 s, -13.9 LUFS, -1.3 dBTP, limiter 1.6 dB, hook at 0.0 s, accent #ffc300 measured, one CTA, every scene <=4 s); Gate 1 pass; Claude design 20261119-0550 + review round 1 FAIL (S4 text over real footage - removed and re-rendered; FB caption blanket claim - softened) then round 2 PASS pending (marketing.md pipeline order). Funnel 7d flat (0 attributed social landings, 1 store tap, 19 pageviews / 18 visitors, top referrers google.com / search.brave.com) - kept product-focused on the real tasks feature. | built | Fresh look: 1980s upstairs bathroom gutted to bare pine studs and concrete floor, copper supply stubs and capped waste pipe, cold blue-grey side-window daylight mixed with one neutral-white yellow-bodied LED work lamp from the right, copper / raw pine / cement-board grey / steel, doorway-framed straight-on 28mm chest height (off the row's single-source start point and off the Oct 31 bathroom dusk-warm look and all 12 recent looks per #133 - no recent look used cold-daylight mixed work-lamp in a bathroom). s2 re-rendered once (take 1 drew a tape measure whose brand resembled STANLEY; take 2 clean, no tape measure). Hook headline shortened to "Bathroom gutted. Who goes first?" + sub "Plumber on Tuesday. Tiler on Friday." (full hook leads both captions). s1/s3 and clip c1 passed the vision check first take. No --allow-similar. Expect early publish per the recent ready posts. |
| 2026-11-23 | §7 review (Monday) — published 7–13 days old: 6afac3d23d26aec9d586 (Nov 16 reel, 7 days, Price Tag), 6af5457e8591bb4736b3 (Nov 12 carousel, 11 days, Running Total), 6af3fb10b63431032e95 (Nov 11 reel, 12 days, Running Total), 6af2a13c5f8ff86948ec (Nov 10 carousel, 13 days, In Order), 6af15ce4de6d168abb7e (Nov 9 reel, 14 days, Behind the Wall) | IG r/l/c/s/sh 0/0/0/0/0 (all five, impressions 0) · FB r/react/c/s/sh all null · Umami 7d (Nov 16–23): 0 attributed social landings, 2 store taps (appstore-click=2), 113 pageviews / 105 visitors (vs 34 pageviews / 31 visitors prev 7d, up ~3x, organic) | NO-DATA (5/5) | none — all five docs stale (metricsUpdatedAt 06:00–10:00 on the publish day, 7–14 days old, last touched one cycle after publish; FB fields null), so no post is judged; rerun next Monday. Same stale-metrics pattern flagged in §9. Also: tonight builds Nov 30 #1 (Running Total reel, Cyber Monday flooring order) — the week of Nov 30 starts in 7 days, due at the nightly pace (Nov 2 row built Nov 3, same rule). |
| 2026-11-23 | 6b03d5ddca146d569b69 "Cyber Monday flooring order for the hallway: will it still come in on budget?" (reel, Running Total) | built and scheduled 2026-11-30T22:00:00Z (Cyber Monday itself, the §6 "Post by Nov 27" moment — the Claude design moved it off Nov 25 22:00Z because that is inside the Nov 23 week, not the Nov 30 week; Wed Dec 2 22:00Z would be post-holiday; live schedule free at build time, no upcoming posts, last published 2026-11-19T05:31Z, >=20 h); 20.00 s five-scene cut (four media scenes + end card: real footage-tasks.mp4 16.0-19.5 s - settled dashboard (Time Logged graph + Tasks list, budget footer Total Spent $12,950; the Budget Overview donut sits above the resting frame), a fresh window: burned footage-tasks windows are 3.5-5.5, 6.0-10.0, 10.5-12.5 and 19.9-22.0 s, and the items list with "Amazon" appears at ~13.3 and ~15.5 s, both outside it, verified frame by frame; fresh LTX push-in clip c1 from still s2 at volume 0.4; fresh still s3 top-down flat-lay (blank tag + pencil + blank yellow note, zoom); fresh still s4 the same hallway with the pale-oak floor laid (zoom)); Blueprint skin Archivo 700, music v4 d-major via the level-passed bed v4bed-D.wav (bed: track, clips: true, hits: false; v4 last used in reel #5, no repeat within 6); machine checks all PASS (20.00 s, -14.1 LUFS, -1.4 dBTP, limiter 1.7 dB, hook at 0.0 s, accent #4c93ff measured, one CTA, every scene <=4 s); Gate 1 pass; Claude design 20261123-0611 + review round 1 FAIL (marketing.md pending by pipeline order + FB caption paraphrase note - fixed in round 2). Funnel 7d: 0 attributed social landings, 2 store taps, 113 pageviews / 105 visitors (up ~3x on the prior week, organic) - kept product-focused on the running-total feature. | built | **footage-budget.mp4 is fully burned** (every window 0.5-4.0, 4.0-9.0 and 9.5-13.5 s used by 6ad59a20 and 6ae5b263 per the ledger), so the design's S1 window was impossible; the Nov 16 precedent applied - fresh footage-tasks.mp4 16.0-19.5 s window, hook-only on-screen text (nothing on screen claims more than the footage shows). Look moved off the row's winter-blue daylight start point (burned by the Oct 31 look #12, same setting) to the design's stairwell rooflight top-light + petrol-teal hallway; the before/after pair (s2 boxes stacked / s4 floor laid) is the same hallway held across two renders (both passed the vision check first take; the Oct 25 consistency fallback not needed). LTX c1 frames 0-3 s checked clean (camera level, no text/faces/phones; slight box-edge softening late in the clip, acceptable for a 4 s push-in). IG 804 chars, FB 1344 (rewrite with the /downloads line and the App Store link). No --allow-similar. Expect early publish per the recent ready posts. |

| 2026-11-24 | 6b0517c71f432bdcefe6 "Hosting Christmas with the kitchen half done: what has to work by Dec 24." (carousel, Season) | built and scheduled 2026-12-02T22:00:00Z (Wednesday, the app's best slot; the design's 2026-12-03 22:00Z is a Thursday and was corrected; inside the Nov 30 – Dec 6 week; live schedule free at build time, no upcoming posts, last published 2026-11-23T06:01Z, >=20 h; Nov 30 #1 6b03d5dd at 2026-11-30T22:00Z is >20 h away); 9 slides (2 fresh photos + 7 text); look: 1950s semi-detached kitchen mid-refit, bare pine studs under one warm amber string-light strand, temporary dark-stained plywood work surface, deep blue dusk through the bare window, amber-and-blue palette, straight-on 28mm chest height (moved off the row's warm-tungsten start point and off look 11's pale-birch-ply rain-day kitchen per #133); Gate 1 pass; Claude design 20261124-0539 + review round 1 FAIL (pipeline-order only: post not yet created and marketing.md pending) | built | One product message only (tasks); slides 4/5 unverified claims (trades' break, lead times) removed per the review; masking-tape strip as the small tape-yellow note (no tape measure — Flux has drawn STANLEY/numbers on it before). Photo A passed the vision check first take (bare pine studs, dark-stained ply worktop, one amber string-light strand, deep-blue dusk, two small masking-tape strips, no text/faces/brands); photo B re-rendered once (take 1 kept the back wall mid-renovation, take 2 is the finished room in the same framing). Slide serialised <=2048; IG 884 chars, FB 1006 (rewrite with the /downloads line and the App Store link). Funnel 7d: 0 attributed social landings, 1 store tap, 122 pageviews / 114 visitors (prev 35/31, up ~3x, organic), top referrer facebook.com=1, no /go/ hop — kept product-focused on the free tasks feature. No --allow-similar. Expect early publish per the recent ready posts. |
| 2026-11-25 | 6b0670d8966fef76e10c "The contractor wants the plan by Monday. Hand over a PDF." (reel, Paper Trail) | built and scheduled 2026-12-02T22:00:00Z (Wednesday, the app's best slot; inside the Nov 30 - Dec 6 week - the week starts Mon Nov 30, 5 days from tonight, due at the nightly pace; live schedule free at build time, no upcoming posts, >=20 h from the last published 2026-11-24T05:03:54Z); 20.00 s five-scene cut (real footage-tasks.mp4 22.0-25.0 s - the fresh clean dashboard window: Time Logged graph + Tasks list + $12,950 footer, no brands, no modal, verified frame by frame; the burned windows are 3.5-5.5, 6.0-10.0, 10.5-12.5, 16.0-19.5 and 19.9-22.0 s; footage-notes unusable (Farrow & Ball brand), footage-budget fully burned, footage-projects 5.0+ shows Amazon/Wayfair item brands - so the hook rides the footage and the PDF claim rides the new b-roll); fresh LTX push-in clip c1 from still s1 at volume 0.2; fresh stills s2 (top-down flat-lay), s3 (gloved hand + blank kraft folder) and s4 (boots + toolbox corner), all vision-checked clean first take; Level skin Archivo 600, music v2 g-min via the level-passed bed v2bed-D.wav (copied from hs-pt-20261103; v2 last used in reel #6, no repeat within 6; reel #10); machine checks all PASS (20.00 s, -14 LUFS, -1.3 dBTP, limiter 1.2 dB, hook at 0.0 s, accent #3fbf8f measured, one CTA, every scene <=4 s); contact sheet + impact strips vision-checked clean (no text overlap, no faces/brands, no black frames); Gate 1 pass; Claude design 20261125-0600 + review round 1 FAIL (both captions paraphrased the claim-sheet PDF line - fixed to the verbatim line in both) then round 2 PASS; funnel 7d (0 attributed social landings, 1 store tap, 124 pageviews / 116 visitors vs 32/30 prev, organic up ~3x, top referrer facebook.com=1) - kept product-focused on the PDF export (Pro) feature. | built | No --allow-similar. Expect early publish per the recent ready posts. |
| 2026-11-26 | 6b07bb79dcc1d1c131e4 "Damp, bare basement to den: the timeline in photos." (carousel, Before/After) | built and scheduled 2026-12-02T22:00:00Z (Wednesday, the app's best slot; inside the Nov 30 - Dec 6 week - the week starts Mon Nov 30, 4 days out, due at the nightly pace; live schedule free at build time, no upcoming posts, last published 2026-11-25T05:31Z, >=20 h); 9 slides (2 fresh photos + 7 text, poster layout); look: 1960s basement, bare damp concrete-block walls with salt bloom and a dehumidifier, then a finished den; one bare cool-white bulb hanging from the joists, hard overhead light with deep falloff; concrete grey / bone-white limewash / walnut and cognac; straight-on 24mm chest height, same spot both shots (moved off the row's warm-bare-bulb start point - close to the Nov 19 yellow LED and the Nov 12 warm low sun - to cool-white per the design); Gate 1 pass; Claude design 20261126-0535 + review round 1 FAIL (pipeline order: post not yet created, marketing.md pending) then round 2 PASS; Funnel 7d flat (0 attributed social landings, 1 store tap, 134 pageviews / 119 visitors vs 19/18 prev, ~3x organic, no /go/ hop) - kept product-focused on the free photo-timeline / side-by-side / slideshow features. | built | Photo A (before) clean first take; photo B (after) re-rendered once (take 1 off-level vs A on the side-by-side check; take 2 matched: same level, post right third, doorway left, joists and bulb aligned); both vision-checked clean (no legible text, faces, phones or brands; dehumidifier unmarked; the small tape-yellow note is a masking-tape strip on the post in photo A); record prompts trimmed, slides serialised 2026 chars (<=2048), renders unchanged; IG 769 chars, FB 1085 (rewrite with the /downloads line and the App Store link). No --allow-similar. Expect early publish per the recent ready posts. |
| 2026-11-27 | No §6 row due tonight - no post built | first queued row is Dec 7 #1 (week starts Mon Dec 7, 10 days out, >7); all 4 rows of the Nov 30 week built Nov 23-26 and published (last: 6b07bb79dcc1d1c131e4 published 2026-11-26T05:03Z); schedule: no upcoming posts, no failed posts; funnel 7d (0 attributed social landings, 1 store tap, 133 pageviews / 118 visitors vs 27 prev) | - | none - plan_prune removed the published Nov 30 #4 row (6b07bb79dcc1d1c131e4) from §6; next due row is Dec 7 #1 (due Mon Nov 30, 7 days before the week start) |
| 2026-11-28 | No §6 row due tonight - no post built | first queued row is Dec 7 #1 (week starts Mon Dec 7, 9 days out, >7; due Mon Nov 30); schedule: no upcoming posts, no failed posts; plan_prune: nothing to remove; funnel 7d (0 attributed social landings, 1 store tap, 93 pageviews / 82 visitors vs prev 71/66) | - | none - next due row is Dec 7 #1 (due Mon Nov 30, 7 days before the week start) |
| 2026-11-29 | No §6 row due tonight - no post built | first queued row is Dec 7 #1 (week starts Mon Dec 7, 8 days out, >7; due Mon Nov 30); schedule: no upcoming posts, no failed posts; plan_prune: nothing to remove; funnel 7d (0 attributed social landings, 0 store taps, 76 pageviews / 65 visitors vs prev 90/82) | - | none - next due row is Dec 7 #1 (due Mon Nov 30, 7 days before the week start) |
| 2026-11-30 | §7 review (Monday) — published 7–14 days old: 6afbe72e15dc842d7d83 (Nov 17 carousel, 13 days, Before/After), 6afd2d66ab3f3d256b4e (Nov 18 carousel, 12 days, Paper Trail), 6afe87fb2ff778d15846 (Nov 19 reel, 11 days, In Order), 6b03d5ddca146d569b69 (Nov 23 reel, 7 days, Running Total), 6b0517c71f432bdcefe6 (Nov 24 carousel, 6 days + 1-day grace, Season) | IG r/l/c/s/sh all null (docs' instagram fields null) · FB r/react/c/s/sh all null · Umami 7d (Nov 23–30): 0 attributed social landings, 0 store taps, 56 pageviews / 45 visitors (vs prev 7d 113 pageviews / 105 visitors, down ~2x) | NO-DATA (5/5) | none - all five docs stale (instagram/facebook metrics fields null, metricsUpdatedAt 6-13 days old, last touched 1-2 cycles after publish; FB fields null), so no post is judged; rerun next Monday. Same stale-metrics pattern flagged in §9. Also: tonight builds Dec 7 #1 (Running Total reel, several projects + priorities). |
| 2026-11-30 | 6b0d1c459c1db0bd8009 "Kitchen, bathroom, garden fence: three projects, sorted by priority." (reel, Running Total) | built and scheduled 2026-12-09T22:00:00Z (Wednesday, the app's best slot; inside the Dec 7-13 week; live schedule free at build time, no upcoming posts, no failed posts, >=20 h from the last published 2026-11-26T05:03:50Z); 16.50 s four-scene cut + end card (real footage-tasks.mp4 0.0-1.8 s - the My Project Stories list with High/Medium priority flags then the kitchen dashboard; the design's footage-tasks 0.0-3.5 s is not clean (context menu at 1.9 s, New Task sheet at 3.0 s) and the footage-projects ladder has no >=2.0 s clean list window (0.0-1.0 s only; 1.0-5.0 s burned Nov 3; 5.0+ shows Amazon/Wayfair), so cut at the verified clean boundary; frame-verified at 0.0/0.5/1.0/1.5/1.6/1.7/1.8/1.9 s: no brands, no modals; footage has no audio track); fresh LTX push-in clip c1 (scaffolded gable, pre-dawn blue hour, cool white windows) at volume 0.25 - all 8 frames 0-3.5 s vision-checked clean; fresh stills s2 (fence, gloved hand + yellow tape, straight-on level) and s3 (kraft-folder flat-lay, true top-down); Tape skin Archivo 800 upper, music v3 e-min (reel #11 - v3 last used in reel #7, no repeat within 6) via the delivered bed v3bed-F.wav (the music.mjs v3 bed, dur 16.5, endFrom 13.5, with an 8 dB dip over the 13.46-13.65 s end-card hit - the raw bed's -1.4 dBTP endFrom-cut hit would deliver -0.3 dBTP at the 16.5 s pipeline gain; music.mjs untouched); machine checks all PASS (16.50 s, -13.9 LUFS, -1.4 dBTP, limiter 1.6 dB, hook at 0.0 s, accent #ffc300 measured, one CTA, new visual 2/4/4/3.5 s); contact + phone + impact sheets vision-checked clean (cuts clean, headlines complete, end card clean with the designed loop-clear, no faces/legible text/brands in any b-roll frame); Gate 1 pass; Claude design 20261130-0544 + review round 1 FAIL (pipeline order - post doc still a dry run, marketing.md pending; credit string corrected to the delivered -1.4 dBTP; /downloads line made verbatim) then round 2 PASS; funnel 7d (0 attributed social landings, 0 store taps, 56 pageviews / 45 visitors vs prev 113/105, no /go/ hop) - kept product-focused on the real several-projects + priorities feature. | built | s1 exterior re-rendered once (take 1 lit windows warm amber; the design's look line is neutral/cool white - take 2 used). s2 fence still has a slight low angle and the s3 flat-lay a slight camera angle (verticals straight, no dutch; logged). No --allow-similar. Expect early publish per the recent ready posts. |
| 2026-12-01 | 6b0e51e7e046481f047d "Bathroom budget $8,000: materials, labour and contractor, kept apart." (carousel, Running Total) | built and scheduled 2026-12-09T22:00:00Z (Wednesday, the app's best slot; inside the Dec 7-13 week; live schedule free at build time, no upcoming posts, no failed posts, >=20 h from the last published 2026-11-30T07:01:05Z - the Dec 7 #1 reel 6b0d1c45 was built for that slot on Nov 30 and published early, so it was free); 9 slides (2 fresh photos + 7 text, bar layout); look: 1960s family bathroom mid-retile at night, one hard halogen floodlight against a black window, rust-terracotta tile on bare cement render and a raw concrete floor, copper and brass fittings top-down flat-lay, rust / copper / cement grey / black (moved off the row's hard-top-light start point - close to 6b07bb79's basement concrete + hard overhead light and 6afe87fb's gutted bathroom - to the night halogen / rust-terracotta look per #133, the only night scene in the last 12 looks); Gate 1 pass; Claude design 20261201-0539 + review PASS round 1 (minor: slide-3 headline was 5 words - extended to "Materials: everything that physically goes in" and the dry-run preview re-verified unclipped). Funnel 7d (Nov 24 - Dec 1: 0 attributed social landings, 0 store taps, 57 pageviews / 47 visitors vs prev 122/114, no /go/ hop) - kept product-focused on the free payments-split feature. | built | Photo A re-rendered once (take 1 had a stamped "3/4"/"BRASS" on the brass valve and a labelled light fixture in frame; final take is a clean unmarked top-down flat-lay with no visible fixture); photo B passed first take; both vision-checked clean (no legible text, brands, faces or phones; tape-yellow sticky note small and blank). Slides serialised 1455 chars (<=2048, record prompts trimmed); IG 802 chars, FB 792 (rewrite with the /downloads line and the App Store link). No --allow-similar. Expect early publish per the recent ready posts. |
| 2026-12-02 | 6b0fb4fbd3c6883ba86d "Opening the chimney breast? Photograph it now, before the insurer asks." (reel, Behind the Wall) | built and scheduled 2026-12-09T22:00:00Z (Wednesday, the app's best slot; inside the Dec 7-13 week; live schedule free at build time, no upcoming posts, no failed posts, >=20 h from the last published 2026-12-01T05:03:41Z); 20.00 s five-scene cut (real footage-photos.mp4 9.0-11.0 s - project photo grid + dated time entries, a fresh window: the burned windows 5.0-8.5, 19.5-23.5 and 24.0-28.0 s untouched, the items list with Lowe's/IKEA/Home Depot enters at ~11.5 and ~13.3 s, both outside it, verified frame by frame at 9.0/10.0/11.0/11.5; fresh LTX push-in clip c1 from still s1 at volume 0.4, 25-frame contact sheet ALL CLEAN; fresh stills s2 (opened cavity, copper flue, blank yellow tag), s3c (true top-down flat-lay), s4 (boarded-back plasterboard), all vision-checked clean; Blueprint skin Archivo 700, music v0 c-major via the delivered bed v0bed-A.wav - music.mjs v0 with an 8 dB dip on the 17.44-17.72 s end-card hit, the raw bed delivered -0.6 dBTP at the pipeline gain, now -1.4 dBTP, music.mjs untouched; v0 last used 6 reels ago (Nov 11), no repeat within 6); machine checks all PASS (20.00 s, -14.1 LUFS, -1.4 dBTP, limiter 1.3 dB, hook at 0.0 s, accent #4c93ff measured, one CTA, new visual 2/4/4/4/3.5 s); Gate 1 pass; Claude design 20261202-0625 + review PASS round 1 (minor: §6/§8 pipeline order); funnel 7d (Nov 25 - Dec 2: 0 attributed social landings, 0 store taps, 58 pageviews / 48 visitors vs prev 124/116) - kept product-focused on the free photo-timeline feature. | built | look: 1940s brick terrace chimney breast opened up mid-job, sooty brick-red courses and a copper flue pipe under one warm tungsten work lamp set low on the floor, amber dust in the beam; straight-on 28mm chest height plus one true top-down plywood flat-lay; brick red, soot black and raw plasterboard, with one small yellow tag/tape note (off all 12 recent looks per #133 - no brick/chimney scene and no warm tungsten work-lamp light in the last 12). S3/S5 on-screen text use the design's revised lines ("Every photo is dated / and pinned to the project." - the verbatim site line; "Photographed before it's covered. / Ready for the next trade."). s3 flat-lay needed 3 renders (s3 and s3b had perspective, s3c is true top-down); s1/s2/s4 passed the vision check first take; contact + phone + impact sheets vision-checked (cuts clean, headlines complete, end card clean, no faces/legible text/brands in any b-roll frame; the "faded" strip frames are the template's post-cut fade-ins). IG 772 chars (693 excl. hashtags), FB 904 (rewrite with the App Store link and the share ask). No --allow-similar. Expect early publish per the recent ready posts. |
| 2026-12-03 | 6b10f68be94580bf7297 "Site closing up for the holidays, tools already in crates on the step: finish, order and photograph before they go." (carousel, Season) | built and scheduled 2026-12-09T22:00:00Z (Wednesday, the app's best slot; inside the Dec 7-13 week; live schedule free at build time, no upcoming posts, >=20 h from the last published 2026-12-02T06:16Z); 9 slides (2 fresh photos + 7 text, centered layout); look: 1980s detached house doorstep at midday, sand-ochre rendered wall, deep spruce-green door + small plain evergreen wreath, two plain timber tool crates + rolled dust sheet on the step, flat soft overcast light with no hard shadow, ochre / spruce green / galvanised grey, straight-on 28mm chest height, payoff a true top-down flat-lay on raw plywood; Gate 1 pass; Claude design 20261203-0534 + review round 1 FAIL (pipeline order + minor hook/photo mismatch - hook re-phrased to match the doorstep photo) then round 2 PASS (minors: row detached from the table by a blank line - moved under the 2026-12-02 row; hook keeps the concrete site + problem with no room name - accepted, logged here) | built | Funnel 7d (Nov 26 - Dec 3): 0 attributed social landings, 1 store tap (download), 56 pageviews / 53 visitors (vs prev 134/119) - kept product-focused on the verbatim tasks / items / photo-timeline claims. Deviations: the hook is a statement matched to the slide-1 doorstep photo (the row hook's question form has no room and the design's "Kitchen half-fitted" did not match the photo - changed per the review, logged here); slide-4/5 body lines use " - " where the claim sheet uses an em dash (kept consistent per the design); photo B (flat-lay) re-rendered once (take 1 had a legible 3M brand + barcode on the masking-tape core and was off-angle; swapped in a blank yellow sticky note and a true top-down brief - the slide-8 record prompt is the final brief). Photo A clean first take; both photos vision-checked. Slides serialised 1755 chars (<=2048); IG 717 chars, FB 1060 (rewrite with the App Store link). No --allow-similar. Expect early publish per the recent ready posts. |
| 2026-12-04 | No §6 row due tonight - no post built | first queued row is Dec 14 #1 (week starts Mon Dec 14, 10 days out, >7); all 4 rows of the Dec 7 week built Dec 1-3 and published (last: 6b10f68be94580bf7297 published 2026-12-03T05:04Z); schedule: no upcoming posts, no failed posts; funnel 7d (0 attributed social landings, 2 store taps - 1 appstore-click + 1 download, 55 pageviews / 52 visitors vs prev 133/118) | - | none - plan_prune removed the published Dec 7 #4 row (6b10f68be94580bf7297) from §6; next due row is Dec 14 #1 (due Mon Dec 7, 7 days before the week start) |
| 2026-12-05 | No §6 row due tonight - no post built | first queued row is Dec 14 #1 (week starts Mon Dec 14, 9 days out, >7; due Mon Dec 7, 7 days before the week start); §7 review not due (Saturday, last run Mon 2026-11-30); schedule: no upcoming posts, no failed posts; funnel 7d (0 attributed social landings, 2 store taps - 1 appstore-click + 1 download, 65 pageviews / 62 visitors vs prev 90/79) | - | none - plan_prune: nothing to remove (Dec 7 week rows already pruned Dec 3-4); next due row is Dec 14 #1 (due Mon Dec 7) |
| 2026-12-06 | No §6 row due tonight - no post built | first queued row is Dec 14 #1 (week starts Mon Dec 14, 8 days out, >7; due Mon Dec 7, 7 days before the week start); §7 review not due (Sunday, last run Mon 2026-11-30, next Mon 2026-12-07); schedule: no upcoming posts, no failed posts; funnel 7d (0 attributed social landings, 2 store taps - 1 appstore-click + 1 download, 64 pageviews / 62 visitors vs prev 76/65) | - | none - plan_prune: nothing to remove (Dec 7 week rows already pruned Dec 3-4); next due row is Dec 14 #1 (due Mon Dec 7) |
| 2026-12-07 | §7 review (Monday) - published 6-13 days ago: 6b0670d8 (Nov 25 reel, 12 days, Paper Trail), 6b07bb79 (Nov 26 carousel, 11 days, Before/After), 6b0d1c45 (Nov 30 reel, 7 days, Running Total), 6b0e51e7 (Dec 1 carousel, 6 days + 1-day grace, Running Total) | IG r/l/c/s/sh 0/0/0/0/0 (6b0670d8, 6b07bb79, 6b0e51e7) · 9/3/0/0/0 (6b0d1c45, impressions 9) · FB all null (6b07bb79, 6b0e51e7) / r null, reactions 0 (6b0670d8, 6b0d1c45) · Umami 7d (Nov 30 - Dec 7): 0 attributed social landings, 2 store taps (appstore-click=1, download=1), 69 pageviews / 67 visitors (vs prev 56/45, up ~23%, organic), top referrer chatgpt.com=2 | NO-DATA (4/4) | none - all four docs stale (metricsUpdatedAt Nov 25 - Dec 1, 6-12 days old, last touched 1-2 cycles after publish; FB fields null), so no post is judged; rerun next Monday. Same stale-metrics pattern flagged in §9. Also: tonight builds Dec 14 #1 (Before/After reel, reading corner side-by-side) - the week of Dec 14 starts Mon Dec 14, exactly 7 days out, due at the nightly pace (Dec 7 week rows built Dec 1-3, same rule). |
| 2026-12-07 | 6b16480b7107d3b1e2df "Reading corner, bare plaster to deep green: before and after, side by side." (reel, Before/After) | built and scheduled 2026-12-16T22:00:00Z (Wednesday, the app's best slot; inside the Dec 14-20 week; live schedule free at build time - no upcoming posts, no failed posts, >=20 h from the last published 2026-12-03T05:04:31Z); 17.0 s five-beat cut (real footage-photos.mp4 17.9-19.4 s - the real Before & After side-by-side screen, fresh window: the design's 17.0-19.5 s window was corrected after the first render (frame 0 still showed the 'Before/After Comparison' modal; boundary frame-checked 17.1-17.9 s: modal animating through 17.7, screen stable from 17.9); burned windows 5.0-8.5, 9.0-11.0, 19.5-23.5 and 24.0-28.0 untouched, brand items list ~1.5-2.5 and ~11.5-14 s avoided); fresh LTX push-in clip c1 from still s1 (vol 0.2), fresh stills s2 (bottle-green nook) and s3 (top-down flat-lay); Level skin Archivo 600, music v5 c-min (reel #13 - v5 last used reel #4, 9 reels ago) via delivered bed v5bed-A.wav (music.mjs v5, dur 17.0, endFrom 13.5, 8 dB dip on the 13.44-13.72 s end-card hit - the raw bed's hit measured -0.01 dBTP in the 13.5-17.0 s segment; music.mjs untouched); machine checks all PASS (17.00 s, -14 LUFS, -1.4 dBTP, limiter 1.4 dB, hook at 0.0 s, accent #3fbf8f measured, one CTA, new visual 1.5/4/4/4 s); contact + impacts sheets and frame 0 (full res) vision-checked clean (impacts 'green clipped' flag was a 360px-tile artifact - verified clearly legible at full res); Gate 1 pass; Claude design 20261207-0552 + review PASS round 1. Funnel 7d (Nov 30 - Dec 7: 0 attributed social landings, 2 store taps, 69 pageviews / 67 visitors, up ~23% organic) - kept product-focused on the real side-by-side feature | built | Deviations: footage window 17.9-19.4 (see numbers); S1 scene 1.5 s (Nov 30 1.8 s precedent); s1/s2 before-after pair - same window position, seat, beam, floor; the after shot shows finished trim + upgraded seat (kept; on-screen text is non-matching per the Oct 25 rule); clip volume 0.3 -> 0.2 (true peak -0.8 over the -1.0 ceiling). IG 665 chars, FB 1075 (rewrite with the /downloads line and the App Store link). No --allow-similar. Expect early publish per the recent ready posts |
| 2026-12-08 | 6b178d4cd60e3dc5248b "A pipe bursts in January: what the insurer will want from your kitchen renovation." (carousel, Paper Trail) | built and scheduled 2026-12-16T22:00:00Z (Wednesday, the app's best slot; inside the Dec 14-20 week; live schedule free at build time - no upcoming posts, no failed posts, >=20 h from the last published 2026-12-07T06:01:07Z); 9 slides (2 fresh photos + 7 text, poster layout); Gate 1 pass (all product lines verbatim-checked against the claim sheet and the site's insurance blog, llms-full.txt re-read the same day); Claude design 20261208-0541 + review PASS round 1 (the only minor was pipeline order). Funnel 7d (0 attributed social landings, 2 store taps - 1 appstore-click + 1 download, 69 pageviews / 67 visitors vs prev 57/47) - kept product-focused on the free photo-timeline + documents feature. | built | Look line adapted to the render: photo A's torch beam rendered bright/neutral (not the row's cold blue), the cabinet is pale birch-ply with white PEX + brass and a concrete-grey floor - still fresh (under-sink cabinet scene never used, single floor-level source, neutral slate palette vs the recent amber/rust/green/pink looks; no recent look used). Slide 6 keeps the site blog line "won or lost on evidence you create before damage happens" (verbatim, advice about evidence, not an outcome promise - per the design's risk note). Both photos passed the vision check first take (no legible text, brands, faces or phones; the small tape-yellow note is a spirit level in both). Slides serialised 1604 chars (<=2048, record prompts trimmed); IG 888 chars, FB 1260 (rewrite with the share ask and the App Store link). No --allow-similar. Expect early publish per the recent ready posts. |
| 2026-12-08 | cmxf74pgb0013uw7rtn89xf0l "The paint code for the hallway. Where did you write it down?" (reel, Price Tag) | Postiz, 2026-12-16T22:00Z (Wednesday, Dec 14-20 week, free at build time; Dec 14 #1 6b16480b still "built" but in no schedule). 17.5 s (template grid; recent 16.5-20 s). footage-notes 0.85-2.65 s + 7.85-9.65 s (F&B burned 2.8 s/10.5 s; edge frames clean). Fresh shoot (s2/s3 re-rendered: brand text on tin). Machine PASS -14/-1.3. Tape + v1 a-major built-in bed. Terracotta putty/snow light (Dec 1 clash). IG 861/FB 1292 | built | plan_prune: removed published Dec 14 #2 (6b178d4c) |
| 2026-12-09 | cmxfncysv001duw7reww4c9ow "Kitchen finished. Where's the day-one photo?" (carousel, Before/After) | Postiz 2026-12-16T22:00Z (Wed, Dec 14–20 week; schedule empty at build; last pub 2026-12-08T22:46Z). 9 slides (2 fresh photos + 7 text, poster). Look: 1920s galley, navy shaker/walnut/brass finished, warm under-cabinet strip, pre-dawn window, kettle steam; mint-laminate day-one twin, overcast. Vision-clean, 0 re-renders. IG 891, FB 868 + link/share, slides 1804/2048. Funnel 7d: 0 social landings, 2 store taps, 70 pv/67 vis (prev 58/48). Gate 1 pass; Claude 20261209-0535 PASS r2 | built | hook "10 photos" count dropped (fresh-shoot rule); "Dated photos…" unquoted in IG caption (claim sheet, not site); no --allow-similar |
| 2026-12-10 | No §6 row due tonight - no post built | first open row is Dec 14 #5 (In Order reel, half bath under stairs); week of Dec 14 starts Mon Dec 14 and has not started - not due (next due row Dec 14 #5, due Mon Dec 14); schedule: 2 upcoming (cmxfncysv IG/FB 2026-12-16T22:00Z), no failed, none queued on the 12F platform; next allowed feed post 2026-12-10T05:00Z; funnel 7d: 0 social landings, 1 store tap, 75 pv / 72 vis (prev 56/53); §7 review not due (next Mon 2026-12-14) | - | none - plan_prune: nothing to remove |
| 2026-12-11 | No §6 row due tonight - no post built | first open row is Dec 14 #5 (In Order reel, half bath under stairs); week of Dec 14 starts Mon Dec 14 - not due (next due row Dec 14 #5, Mon Dec 14); schedule: 1 upcoming post (Dec 14 #4 carousel, IG+FB 2026-12-16T22:00Z), no failed, none queued on 12F platform; next allowed feed post 2026-12-11T05:00Z; funnel 7d: 0 social landings, 0 store taps, 78 pv / 75 vis (prev 55/52); §7 review not due (next Mon 2026-12-14) | - | none - plan_prune: nothing to remove |
| 2026-12-14 | cmxmty0gj0006uw99tgk6tvck "Half bath under the stairs still a shell, and family arrive for Christmas. Plumber, then tiler, then paint." (reel, In Order) | Postiz 2026-12-14T21:00Z; 20.00 s, Blueprint v4 d-major level-passed bed, true peak -1.2 dBTP (normalised mix; house builds -1.3); footage-tasks 12.5-13.9 s (1.4 s, only clean span: 1.9-3.5 modal, Amazon ~14.0 s; frame-checked); fresh shoot s2-c1/s3/s4/s5 (LTX take 2, scene 4 zoom not pan); funnel flat -> product-focused; IG 746, FB 1222 | built | Claude 20261214-0536, review r2 PASS (r1: peak/length); no --allow-similar |
| 2026-12-15 | cmxo7yiwn000huw99377hvfd5 "The kitchen is done and someone asks what it cost. One number." (carousel, Running Total) | Postiz 2026-12-15T21:00Z; 10 slides (photo 1, text 2-8, photo 9, CTA 10; total on text 8, photo slides can't take headlines), 1855/2048; look: finished kitchen at night set for dinner, pale ash/matte black/speckled stone, candles + tungsten bulb, black window; fresh shoot, vision-clean, 0 re-renders; funnel 7d: 0 social landings, 0 taps, 83 pv/79 vis (prev 69/67), product-focused; IG 739, FB 544 | built | Gate 1 pass; Claude 20261215-0533 review r2 (r1: pre-create ordering; r2: $ shell-eaten in note only, verified intact); built early per due rule (first queued row, Week of Dec 21 <= today+7); no --allow-similar |
| 2026-12-17 | cmxr3yoqu0013uw99thm6slvi "Shed restored. The 'before' is the part nobody believes." (reel, Before/After) | built + scheduled 2026-12-17T21:00:00Z (first §4 slot after 18:00Z, 23 h gap); 20.0 s reel: footage-photos 24.0-26.5 s (B&A swipe screen, fresh window), LTX c1 weathered overcast shed, still s2 rotted lintel, LTX c2 oxide-red shed, paraffin glow, stills s5 flat-lay / s6 wide; Level, v2 g-min (6 back); machine + Gate 1 + Claude 20261217-0541 PASS. Funnel 7d: 1 store tap, 104 pv. | built | 29.5 s -> 20.0 s for the 20.5 s v2 bed; s4 dropped. No --allow-similar. |
| 2026-12-18 | cmxf74pgb0013uw7rtn89xf0l "The paint code for the hallway. Where did you write it?" (reel, Paper Trail) | reach 3 / eng 0 / saves 0 / shares 0, baseline only 0 earlier results · IG reach 2 · FB plays 1 · Umami 7d 0 social landings, 1 store tap | HOLD | none |
| 2026-12-18 | cmxsifg9x0004uw8t5scx93hw "Kitchen planned for 2027? Number before the first quote." (carousel, Running Total) | built + scheduled 2026-12-18T21:00Z (first slot after 17:00Z gate, 24 h gap, 5 in 7 d); 9 slides (flat-lay photo + 6 text + payoff photo + CTA), payload 2376→<2048; look: walnut-bench plan flat-lay, hard low cold-white winter sun; payoff straight-on stripped 1930s semi kitchen, same sun band; 2 re-renders (tape numbers, corner angle); funnel flat (0 social landings, 1 store tap) → product-focused | built | Gate 1 pass; Claude 20261218-0536 PASS r1; no --allow-similar |
| 2026-12-21 | cmxwue5zd000buw8tqqqo19yn "The 2027 list: bathroom, attic, fence." (reel, Running Total) | Postiz 2026-12-21T21:00Z, built early (first queued row, Week of Dec 28 <= today+7); 20.5 s, Tape v3 e-min, delivered bed dip 17.50-17.69 s, -13.9 LUFS / -1.4 dBTP / limiter 1.5 dB; footage-projects 7.8-10.3 s (detail screen; 10.3 s+ scrolls into 'Amazon'; crop-verified brand-free); fresh attic shoot, snow-skyllight blue-white; s4 re-render (tape numbers); on-screen running total + payments (Nov 30: unlimited/flags); funnel flat (0 landings, 1 tap) -> product-focused | built | Gate 1 pass; Claude 20261221-0536 r2 PASS (r1: pre-create ordering, FB share-CTA removed); no --allow-similar |

## 9. Open questions & watch items

- **No social attribution** (owner: Robert) — the site has no `/go/?src=`
  hop (`/go/` is 404) and links carry no `src`, so IG/FB visits show only as
  referrers and store taps cannot be tied to social. Add the hop the sister
  sites use (Travel Stories `docs/social-source-links.md`) and point the IG
  bio at `/go/?src=instagram`?
- **Baseline and look ledger** (owner: Hermes) — `marketing-post looks --app
  home-stories` is empty. If the platform holds older Home Stories posts, run
  `marketing-post ledger-backfill --app home-stories` once before the first
  build, so the freshness check sees them, and add a BASELINE row to §8 (best
  and worst past posts) like the sister apps.
- **Brand record vs site** (owner: Robert) — the record lists "iCloud
  collaboration with family/contractors" and "PDF export for contractor
  sharing" as differentiators next to "free to start", but the site says both
  are Pro. Posts follow the site; consider updating the record. Its
  targetAudience percentages (35%, 24%, 80%) are not used in posts.
- **Post language** (owner: Robert) — the brand record has no language field;
  its tone, hashtags and CTAs are English, so posts are English. The site
  runs in 16 languages and the app in 50. Keep English-only?
- **Market focus** (owner: Robert) — the site and the brand record use US
  dollars and the plan leans on US moments (Thanksgiving, Black Friday,
  Presidents' Day). The only published review is from Denmark. Check the
  IG/FB audience by country and swap rows if it is concentrated elsewhere.
- **CTAs in the brand record** (owner: Robert) — ctaOptions also has "Start
  tracking your renovation today", "What room are you renovating? Comment
  below", "Link in bio" and a bare "download". §3 uses "Download Home Stories
  free" plus four situational ones; decide whether to add the others and
  whether to remove the bare "download" from the record.
- **Real footage coverage** (owner: Hermes) — check that each footage take
  shows what its rows need (e.g. side-by-side before/after in
  `footage-photos.mp4`, sharing in any take) before building those reels; if
  a take does not show it, do not say it on screen, and tell Robert a new
  recording is needed.
- **Stories (IG/FB)?** (owner: Robert) — the brand record wants daily
  Stories; the pipeline is feed-only. Decide after the week of Nov 16.
- **`optimize-guidelines` is dormant** (owner: Robert): decide whether to
  enable once §8 has ≥ 4 weeks of logs.
- **Unverified moments** (owner: Hermes) — first-frost timing, the trades'
  holiday break and Presidents' Day sales are patterns, not dated facts;
  their hooks name no date beyond the computed holiday.
- **Log growth** (owner: Robert): decide archiving when §8 passes ~60 rows.
