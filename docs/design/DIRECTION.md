# farfolio design direction

## Current direction (2026-12-27): the work is the first screen

Jiv's note: not bland, start from a real reference. A client must see what he builds, and the results, before scrolling.
This replaces the dark 3D look described under "History".

**References (behaviour only, no code copied)**
- Surya Aditya (surya-aditya.com): one flat ground per scene, two type sizes far apart.
- The Content Architecture (contentarchitecture.dev): results printed as a receipt.
- Lama Lama (lamalama.com): a floating dark pill for navigation that reads over any scene.
- Oui Will (ouiwill.com): product media at full size, and the `cubic-bezier(0.33, 0, 0.017, 1)` rise.

**Signature:** the receipt. His strongest results are about money counted and money saved, so they print as an
itemised receipt on load. It hangs from the top edge on desktop and feeds out of a slot on a phone.

**Rules**
- Grounds are named tokens in `tailwind.config.js`: `sun` is Jiv (hero, contact); each product has its own, taken
  from the product. General Sans for everything, Departure Mono only for the receipt and code.
- Product pictures are captures of the live product, never mock-ups, never upscaled. They live in `public/work/`.
- Every result is its own scene with a picture drawn from its number (Jiv: big numbers, motion, a visual per result, never small lines
  in a dark box): a $600 bar that collapses to 2%, 100 squares, 45 clinic tiles, 4,100 dots. With reduced motion they are simply finished.
- No 3D, no scroll library. Motion is CSS; `animation-timeline: view()` where supported, otherwise things are in place.
- No stock icon set on the page. Words do the work.

**Claims.** Every number comes from the resume (`src/data/profile.js`). Checked against the live thing on 2026-12-27
and removed: Austin McClain "live listings" and "MLS feed" (his listings page shows 0 listings), and "published as
@ayahay/knowledge-base-sdk" (not on npm; the public GitHub repo is what we link).

**To refresh a product picture:** capture the live site at 1440x900 (scale 3) and 390x844 (scale 3), then
`cwebp -q 82 -resize 1920 0`, plus a 960 px `-s` version. `gassure.mp4` is the old recording cropped to the phones.

**Everything is on the page (2026-12-27, Jiv: "some things are not displayed at all").** Order: hero, win, work, results,
experience, certificates, about, contact. Nothing important may live only in the CV dialog.
- Win: 196 dots, one lit. Says "1st of 196 teams", as his GitHub readme does; the resume's "top prize" is the same win.
- 11 vehicle sales: 11 parked cars. No $400K here (it is an estimate) and never the dealership's name.
- Experience: bars to scale by month from `experience` in `profile.js`; `highlight` is the line shown.
- Certificates: the issuers' own badge art, each linked to its Credly page. Data: `src/data/certifications.js` (CV uses it too).
- Projects left out after opening them live: airport booking form (no maps key), TradeLogic (shows people's emails),
  Night Shift HQ (behind a login). weewoo has no link because its site only handles email confirmations.

**Generated art (2026-12-27, Jiv: use any tool that makes it better, never fake proof).** Art sits only where there is no real screen:
the parked cars and the paper monster in Contact, in `public/art/`. Prompts are in `docs/design/art/`; made with Codex image
generation on a green ground and keyed out. Never generate a screenshot, badge, award, client photo or quote.
References opened for this pass (behaviour only): Gumroad (a character that breaks out of its shape on yellow, one giant
number alone), PostHog (a character leaning on a card), Oui Will (one physical object at full size), Brittany Chiang (work history).

## Resume (2026-12-28)

Jiv: "I wanted to polish that version of the resume, not change it entirely", then "basically the resume part". `/resume` is his own CV
from before 2026-12-27 (commit `8061365`): dark sidebar with photo, Contact, Hobbies, Skills; then About Me, Experience, Awards,
Education, Certifications. Only spacing, alignment, type and phone readability may change, and facts his resume has. No new layout,
no big numbers. The rest of the site is not part of that request and stays as it is.

On a phone (under 768px) it is the design Jiv approved on 2026-12-28, `src/components/cv/PhoneCV.jsx`, styled after cv.jarocki.me
(Bartosz Jarocki, MIT): photo top right, icon buttons, short copy from `phone` in `src/data/cv.js`, certifications closed at the end.
The sizes are the design's own. Font: IBM Plex Mono (OFL). The PDF is a separate one-page file: this layout prints on 3 pages.

## History

## Decision (2026-11-04)

Keep the existing design system and make it better. Three alternative directions were built as live
prototypes (a Cebu jeepney route board, a Teenage Engineering spec sheet, a Swiss poster) and shown to
Jiv; the answer was: "the portfolio already has a design pattern of its own, i just want it to be
better". The prototypes and their reference captures were discarded, not merged.

So the look is unchanged: near-black page (`#010103`), General Sans, the `black-*` / `white-*` greys in
`tailwind.config.js`, bordered `grid-container` cards, the 3D hero (monitor, Labubu, sword, laser,
React logo), the 3D project monitor, and the macOS-window contact form. Anything new reuses those
tokens and classes.

Correction (2026-11-04, later): the first pass added an on-page Experience section and replaced the
monitor's screen recordings with generated number cards. Jiv did not ask for either ("put the projects on
my resume into the existing My Selected Projects section"). Both were removed; the section is the
original again, with the resume projects added in front of the student projects.

## What changed, and why

| Area | Change | Why |
| --- | --- | --- |
| Content | One source, `src/data/profile.js`, built from the 2026-10-05 resume; the page and the CV modal both read it | The site was missing the last six months of work and showed old student projects |
| Projects | AutoApply, weewoo, Ayahay SDK and GAssure added in front of the five student projects, same 3D monitor, each with a real screen recording in `public/textures/project/` (see Media below); the link is hidden for private projects | They are on the resume |
| CV modal | Real dialog: Escape and backdrop close, focus in and back, scroll lock released on unmount; Experience entries are flat (no card, no pills) | Accessibility, and the "cleaner Experience" request |
| Navbar | Fixed `setIsNavbarOpen is not a function` thrown on every mobile menu tap; solid background; links close the drawer | Real runtime bug |
| About | `memo(Globe)` moved out of render (copying the email re-created the WebGL globe); cards no longer widen the page 100px on phones; reduced-motion honoured | Real bugs |
| Motion | `transition-all` replaced on pressables, 500ms hover shortened to 200ms, `hoverOnlyWhenSupported`, reduced-motion rules | Craft pass |

## Interaction contract for this page

- The project pager is the original one (arrows at the bottom of the card). It was not changed.

## Content rules

- Project copy in `myProjects` (`src/constants/index.js`) comes from the resume bullets in `src/data/profile.js`.
  The GCash hackathon is "top prize" in the CV and "1st of 196 teams" on the page (same win).
- One line is Jiv's wording, not the resume's: the one-line summary (`person.summary`).
- `alsoShipped` is public work that is not on the resume; keep it to one line each.
- No phone number on the page beyond what the CV modal already showed.

## Media (monitor screen recordings)

Each is a 1920x1080, 30fps, H.264, silent loop under 1.4 MB, in `public/textures/project/`. All are real
screens, none show personal data:

| File | What it shows | How it was made |
| --- | --- | --- |
| `autoapply.mp4` | The public landing page (autonomousapply.com) scrolling down and back | `playwright-cli video-start` on the live site |
| `weewoo.mp4` | The Map, Chat, Circle and You tabs on two phones, offset in time | weewoo's `tool/preview/app_preview.dart` (a fabricated session, no real accounts or locations), built for web and recorded at 430x932 |
| `ayahay-sdk.mp4` | The public `knowledge-base-sdk` repo page and README | `playwright-cli` on github.com, sped up 1.3x |
| `gassure.mp4` | The buyer and seller escrow flow, request to "Transfer Completed" | The CAT5 prototype run locally with its simulated wallets, sped up 1.6x |

To redo one: record with `playwright-cli -s=<name> video-start <file>.webm --size 1920x1080` (open the
browser at the final viewport size first, or the recorder crops it), then
`ffmpeg -i x.webm -an -c:v libx264 -crf 27 -pix_fmt yuv420p -r 30 -movflags +faststart out.mp4`.

## Screenshots

`before/` is the site on 2026-11-04 before any change. `after/` holds states from the first pass (some of
them show the removed Experience section and number-card screens).

## Client-ready pass (2026-12-27)

Jiv handed the site over ("this code base is yours to manage"). The look above stays. What changed:

- CV: full screen on a phone, with its bar outside a scroller that does not bounce (iOS used to pull the
  CV away from its close button). Phone order is contact, work, skills. "Products I Own" is back because
  the CV is now opened on its own at `/resume`.
- Projects: only work a client should judge him by. The five class projects are in git before this commit.
- Each project needs `<name>.mp4` and a still `<name>.jpg`; the still shows when a phone refuses autoplay.
- 3D scenes live in `src/components/scenes/` and load when near the screen, so text and buttons come first.
- Fonts, icons and textures are served from `public/`, not from other sites. Model credits: `public/credits.txt`.

## Front and back pass (2026-12-28)

References: GOV.UK (error text between label and box, the form works without JavaScript), Stripe and Vercel
(the whole page is in the HTML, structured data), Cloudflare and GitHub (security headers).

- Scenes start in their finished state in the HTML and are wound back once JavaScript runs (`useSeen`), so a
  search engine reads "11", never the "0" a count starts from.
- The 404 page reuses the paper monster. The favicon is a J on the sun yellow.
- Phone and desktop first screens each download only their own pictures (`Shot` in `Hero.jsx`).

**References rule (Jiv, 2026-12-28):** award winners (Awwwards and similar) and sites proven by years of wide use. Opened next to
this site that day: Lama Lama (Awwwards Site of the Month), Jesper Landberg, Metalab and Opal (Site of the Day). Taken from
Lama Lama: the menu shows which part of the page you are in.

**The rule covers whole sites and single components (Jiv, 2026-12-28).** A new or changed part gets a row here first.
Award dates are from each site's Awwwards page.

| Part | Reference | Why it counts |
| --- | --- | --- |
| Scenes, one flat colour each | Surya Aditya | Site of the Day, 23 Apr 2023 |
| Receipt | The Content Architecture | Site of the Day, 15 Dec 2026 |
| Product screens at full size, entrance motion | Oui Will | Site of the Day, 24 Jun 2017 |
| Menu pill, lit section | Lama Lama | Site of the Day, 20 Jul 2026, then Site of the Month |
| Contact form errors | GOV.UK Design System, error message | Government standard, in wide use for years |
| Resume | Jiv's own CV, commit `8061365` | His pick; polish only |
| Paper monster, giant single numbers | Gumroad, PostHog | Widely used products |
| Work history | Brittany Chiang | Widely copied developer portfolio; no award found |
| Certificate wall, footer | none yet | Pick one before the next change to them |

Where to look: sites at `awwwards.com/websites/sites_of_the_month/`, single parts at `awwwards.com/awwwards/collections/`,
and how the big design systems build one part at `component.gallery/components/`.
