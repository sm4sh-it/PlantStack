# Changelog

## [3.9.10] - 2026-12-25
### Fixed
- **Consistent Calendar-Day Due Logic & Status API (`lib/plantCare.ts`, `app/api/plants/status/route.ts`, `app/page.tsx`, `scripts/check-plant-care.mjs`)**: Unified due-date evaluation across Dashboard filters, batch watering, plant cards, and `GET /api/plants/status` on calendar-day boundaries (`isWaterDue`, `isPlantDue`, `getMinDaysLeft`), marked `/api/plants/status` as `force-dynamic`, sorted overdue responses most-overdue-first, and fixed optional care routines with `null` timestamps so they are no longer treated as permanently overdue.

### Changed
- **Dependency & Type Maintenance (`package.json`, `package-lock.json`)**: Updated `lucide-react` (`1.95.0` → `1.96.0`), `minimatch` (`11.0.22` → `11.0.23`), `@types/adm-zip` (`^0.6.0`), and `@types/node` (`^22`, aligned with the Node.js `22.24.0` container runtime) while keeping `0` `npm audit` vulnerabilities.

## [3.9.9] - 2026-12-22
### Security
- **Next.js `15.5.31` Security Release (`package.json`, `package-lock.json`)**: Upgraded `next` from `15.5.29` to `15.5.31` (December 2026 LTS security patch addressing middleware duplicate-query-parameter authorization bypass, streaming Route Handler `HEAD` DoS, App Router cross-origin prefetch XSS, Server Action redirect credential exposure, and Image Optimization DoS vectors).
- **Alpine Base-Image Refresh & Dependency Patches (`Dockerfile`, `package-lock.json`)**: Updated the pinned `node:22.24.0-alpine` SHA256 digest to the latest Alpine rebuild (`sha256:83d923b3...`) and applied compatible patch/minor updates (`eslint-config-next` `15.5.31`, `lucide-react` `1.95.0`, `@types/react` `19.3.4`, `minimatch` `11.0.22`), maintaining `0` production and dev `npm audit` vulnerabilities.

## [3.9.8] - 2026-12-13
### Security
- **Node.js `22.24.0` Container Runtime (`Dockerfile`)**: Updated the SHA256-pinned `node:22-alpine` base image to Node.js `v22.24.0` (including December 2026 HTTP/2, TLS, OpenSSL `3.5.10`, `llhttp`, and `Undici` security fixes).
- **Zero-CVE Dependency & Override Updates (`package.json`, `package-lock.json`)**: Updated security overrides (`cross-spawn` `7.1.2`, `postcss-selector-parser` `6.1.6`, `minimatch` `11.0.13`, `glob` `14.0.9`) and compatible packages (`react`/`react-dom` `19.3.1`, `sharp` `0.35.6`, `recharts` `3.11.3`, `lucide-react` `1.91.0`), resolving all production and dev `npm audit` findings (`0` vulnerabilities).

### Added
- **5 Carnivorous Houseplants (`lib/houseplants.ts`)**: Added *Mexican Butterwort (Pinguicula)*, *Cape Sundew (Drosera capensis)*, *Tropical Pitcher Plant (Nepenthes)*, *North American Pitcher Plant (Sarracenia)*, and *Venus Flytrap (Dionaea muscipula)* with 21 bilingual synonyms (108 houseplants / 187 built-in offline catalog species total).

### Fixed & Changed
- **Zero-Fertilizer Species Handling (`app/api/openplantbook/detail/route.ts`, `components/PlantForm.tsx`)**: Preserved `fertilizer_interval_days: 0` as `null` / empty input instead of falling back to 14 days so carnivorous plants do not trigger unintended fertilizing reminders.
- **README Showcase Gallery & Repo Hygiene (`README.md`, `docs/screenshots/`, `.gitignore`, `.dockerignore`)**: Refreshed the README preview gallery with current Light/Dark, room-grouped, list-view, chart, settings, and Home Assistant screenshots while excluding screenshots and internal design drafts from Docker builds and Git.

## [3.9.7] - 2026-12-07
### Added
- **Returning-User Empty State & Persistent Plant History (`prisma/schema.prisma`, `app/api/plants/route.ts`, `app/api/settings/route.ts`, `app/api/backup/import/route.ts`, `app/page.tsx`, `lib/i18n.ts`)**: Added `AppConfig.hasEverCreatedPlant` plus `archivedCount` and `hasPlantHistory` detection in `GET /api/settings`, distinguishing true first-time setups (with a calm hint to Settings and Help) from empty dashboards after archiving or deleting plants (including a direct link to `/archive` when archived plants exist).
- **17 Additional Offline Houseplants (`lib/houseplants.ts`)**: Expanded the built-in houseplant catalog with new Philodendron/Thaumatophyllum, Anthurium, Agave, Caladium, Alocasia, Ficus, Macodes, Gynura, and Acer entries.

### Changed & Improved
- **Tabbed Help Center & Typography Upgrade (`components/HelpTabs.tsx`, `app/help/page.tsx`)**: Replaced the long single-page layout on `/help` with 4 accessible ARIA tabs (*Setup & Plants*, *Daily Care & Diary*, *Backup & Security*, *Home Assistant & API*) supporting keyboard arrow navigation and deep-link hashes (`#setup`, `#plants`, `#care`, `#backup-security`, `#home-assistant`), upgraded body copy from `text-xs` to readable `text-[15px]`/`text-base` prose, added a 3-mode placement comparison and shortcut reference, and updated seasonal care docs to reflect the 5 percentage step buttons.
- **Settings-First Onboarding Modal (`components/OnboardingModal.tsx`, `lib/i18n.ts`)**: Updated onboarding copy to reflect the built-in offline catalog and automatic default room, guiding new users to configure Settings first, and fixed dark-mode button/header contrast (`text-text-onBrand`) and 44 px touch targets.
- **Open Plantbook Interval & Light Derivation (`lib/openplantbook.ts`, `app/api/openplantbook/detail/route.ts`)**: Added `enrichOpenPlantbookDetail` to derive practical sunlight tiers, watering intervals, and fertilizer cadences from Open Plantbook Lux, soil moisture, and EC ranges.

## [3.9.6] - 2026-12-05
### Added
- **Optional Light, Climate & Watering Details (`prisma/schema.prisma`, `components/PlantForm.tsx`, `components/PlantDetailsModal.tsx`, `lib/plantCare.ts`, `/api/plants`, `/api/backup/import`)**: Combined the optional 4-tier sunlight selector (*Shade*, *Partial Shade*, *Bright, indirect*, *Full Sun*) with manual `minTemp`, `maxTemp`, `minHumidity`, and custom watering/substrate notes (`wateringInfo`) inside a collapsible *Light, Climate & Care Details (optional)* panel. Template selections pre-fill these values, and `PlantDetailsModal` prioritizes real user or catalog data instead of guessing defaults (`18–24 °C`, `> 50 %`, `Bright, indirect`), showing `—` when unset.
- **Accessible Form Info Popovers (`components/InfoTooltip.tsx`, `components/PlantForm.tsx`)**: Added an interactive hover/tap `<InfoTooltip>` popover component across plant form fields so helpful guidance stays tucked away cleanly on both desktop and mobile.

### Changed & Improved
- **Survival Coordinates, Light Scoring & Y-Axis Calibration (`lib/sunlight.ts`, `lib/sunlightCatalog.ts`, `app/statistics/page.tsx`, `components/StatisticsClient.tsx`)**: Replaced English-only substring matching with a unified resolver prioritizing explicit overrides, structured catalog tiers + logarithmic Lux spread (`lib/houseplants.ts`, `lib/crops.ts`), Open Plantbook Lux ranges, negation-safe DE/EN text parsing, and exact catalog name fallbacks. Calibrated the Y-axis around a 10.5-day midpoint so succulents/cacti reliably sit in *Cactus Vibes*, switched scatter jitter to deterministic quadrant-safe FNV-1a hashing, fixed *Gothic Garden* shade detection and *The Garden Vibe* light radar normalization, and cleaned up scatter tooltips and edge axis labels.
- **Bilingual Catalog Origins (`lib/houseplants.ts`, `lib/crops.ts`, `app/api/openplantbook/detail/route.ts`)**: Localized plant and crop origin metadata for both German and English responses.
- **Plant Form Ergonomics & Details Header Cleanup (`components/PlantForm.tsx`, `components/PlantDetailsModal.tsx`, `lib/i18n.ts`)**: Standardized required `*` markers with a `* Required` footer legend, simplified photo upload copy (`Plant Photo` without technical Dropzone/WebP hints), removed the inline room `+` button (linking to Settings when no rooms exist), shortened placement labels (`Indoor` / `Open Air` / `Covered`) to fit cleanly on one row, removed the bright dark-mode divider line inside the collapsible panel, and removed the redundant top pet-toxicity pill in `PlantDetailsModal` (keeping *Pet Safety* in *Botanical Insights*).
- **Settings Polish & Weather Expert Mode Fixes (`app/settings/page.tsx`, `app/api/settings/route.ts`, `app/api/plants/route.ts`)**: Removed the redundant seasonal watering range slider and duplicate header badge (retaining the 5 percentage buttons and interval preview), removed the developer `lib/i18n.ts` hint under Language, and fixed manual weather coordinates (comma-to-dot normalization, `-90..90` / `-180..180` validation with inline errors, `0`-coordinate handling, stale `locationName` clearing, and immediate `lastWeatherSync` cache invalidation).

## [3.9.5] - 2026-12-03
### Added
- **Expanded Local Houseplant Catalog (`lib/houseplants.ts`)**: Added **49** new houseplants (expanding the offline houseplant catalog from 37 to **86** species — **165** local catalog plants total including 79 crops — and adding the `cactus` category), complete with bilingual names, synonyms, care intervals, lighting/temperature/humidity ranges, pruning/propagation tips, and pet-safety info.

### Changed & Improved
- **Consistent Page Width (`app/settings/page.tsx`, `app/help/page.tsx`, `app/about/page.tsx`)**: Aligned Settings, Help, and About pages to the global `max-w-7xl` layout width while keeping readable inner prose/description widths (`max-w-2xl` / `max-w-4xl`).
- **Larger No-Photo Logo Placeholders (`components/PlantCard.tsx`, `components/PlantDetailsModal.tsx`)**: Enlarged `/logo-green.svg` placeholders on dashboard plant cards (`w-28 h-28 sm:w-32 sm:h-32`) and inside the plant details modal (`w-28 h-28 sm:w-36 sm:h-36`), while preserving the compact list-view thumbnail size.
- **Statistics Tooltips & Badge Modal Overlay (`components/StatisticsClient.tsx`)**: Fixed *Survival Coordinates* mouseover tooltip stacking above edge axis labels (and removed card `overflow-hidden`), moved `BadgeInspectionModal` outside the `space-y-8 animate-in` wrapper so `fixed inset-0` covers the full viewport without top/edge gaps, and unified its backdrop to `bg-black/65` matching the dashboard modals.

## [3.9.4] - 2026-11-29
### Added
- **Integrated Help & User Guide (`app/help/page.tsx`, `components/Navbar.tsx`, `app/layout.tsx`, `components/OnboardingModal.tsx`)**: Added a dedicated bilingual (`/help`, EN/DE) handbook ordered by the first-time setup flow (Settings & Weather → Adding Plants → Daily Care, Shortcuts & Diary → Backups & Security → Home Assistant & API), linked via a header `?` utility button, the footer, and the onboarding welcome modal.
- **Home Assistant Integration Guides (`docs/home-assistant.md`, `docs/home-assistant.de.md`)**: Created comprehensive English and German step-by-step guides with tables of contents, REST sensor/command YAML snippets, dashboard cards, Zigbee button / NFC tag / soil-moisture auto-watering recipes, and troubleshooting, embedded directly into `/help#home-assistant` and packaged in the Docker runner (`Dockerfile`).
- **One-Click Plant UUIDs & Smart Home Export (`components/PlantDetailsModal.tsx`, `app/settings/page.tsx`, `lib/clipboard.ts`)**: Replaced the redundant active indicator in the plant details footer with a subtle copyable `ID: <uuid>` chip, and added a collapsible *Smart Home & Plant IDs* section in Settings (placed before *Backup & Restore*) with per-plant copy buttons plus client-side CSV and JSON exports.

### Changed & Improved
- **Prominent Home Assistant Docs (`README.md`)**: Highlighted bidirectional Home Assistant support under Key Features and moved the *Home Assistant & Smart Home Integration* section directly below *Quick Start (Docker Compose)* with links to both guides.

## [3.9.3] - 2026-11-28
### Added
- **Bidirectional Alphabetical Sorting (`app/page.tsx`, `lib/i18n.ts`)**: Upgraded alphabetical sort to toggle between `A-Z` (`ArrowDownAZ`) and `Z-A` (`ArrowDownZA`) on repeated clicks with locale-aware sorting (`localeCompare`).

### Changed & Improved
- **Unified Mobile-First Dashboard Toolbar (`app/page.tsx`, `lib/i18n.ts`)**: Consolidated search, filter chips, sort controls, and grid/list toggle into a single responsive toolbar without horizontal scrolling, tightening mobile spacing so plants appear higher on screen.
- **Contextual Batch-Watering Banner (`app/page.tsx`)**: Moved the conditional "Water all due" action out of the header controls into a slim single-row banner above the toolbar, cleanly separating care actions from display controls.
- **Hybrid Icon Sort Bar & Dynamic Environment Filters (`app/page.tsx`)**: Added semantic Lucide icons (`Clock`, `Map`, `ArrowDownAZ`/`ArrowDownZA`) showing icon plus active label on mobile and full labels on desktop; `Indoor` and `Outdoor` filter chips now render dynamically only when both plant types exist (with automatic filter reset).
- **WCAG AA Contrast & Accessibility Polish (`app/page.tsx`)**: Updated active filter and watering buttons to semantic `text-text-onBrand` and `bg-status-warning` tokens for reliable light/dark contrast, added `sr-only` search label, `aria-pressed` states, and `aria-hidden="true"` on decorative icons.
- **Statistics Section Header Pins (`components/StatisticsClient.tsx`, `public/images/badges/stat_activities.webp`, `stat_badges.webp`)**: Enlarged `StatHeaderPin` display dimensions (`w-11`/`w-14` up to `sm:w-12`/`sm:w-16`, `80x80` image size) and refreshed the `stat_activities.webp` and `stat_badges.webp` enamel pin assets.

## [3.9.2] - 2026-11-26
### Added
- **Seasonal Watering Adjustment (`lib/seasonal.ts`, `app/settings/page.tsx`)**: Replaced the fixed winter dormancy toggle with a configurable seasonal watering slider (Nov–Feb adjustment factor) persisted in `AppConfig`.
- **Cached WebP Thumbnails & Bulk Media Optimizer (`/api/settings/optimize-images`, `lib/imageClient.ts`)**: Added client-side photo compression before upload, automatic max-1400px WebP resizing with `ETag` caching, cached thumbnail serving for cards/lists/modal strips, and a one-click optimizer for existing uploads in Settings.
- **Statistics Section Header Pins (`public/images/badges/stat_*.webp`)**: Added 6 matching Cloisonné enamel header pins across Badges & Milestones, The Thirsty Ones, Top Origins, Survival Coordinates, The Garden Vibe, and Activities.

### Changed & Improved
- **Statistics Visual Polish & Zero-Outline Fix (`components/StatisticsClient.tsx`)**: Added full-width background tracks (`--bg-surface-subtle`) and direct value labels to horizontal bar charts, replaced system emojis in the yearly activity summary with Lucide icons, and removed inner `border-border-hairline` / invalid `/40` modifiers on badge, teaser, and mystery cards to eliminate bright fallback outlines in dark mode.
- **Dashboard & Modal Cleanup (`app/page.tsx`, `components/PlantForm.tsx`, `components/PlantDetailsModal.tsx`)**: Removed the duplicate header "Add Plant" button (keeping the dock `+` action), aligned form label spacing, and refined the studio details layout.

## [3.9.1] - 2026-11-26
### Added
- **Compact Dashboard List View (`components/PlantRow.tsx`, `app/page.tsx`)**: Added a `[Grid | List]` view toggle (`localStorage`-persisted) with slim rows, thumbnail, room badge, 1-click watering, and dynamic secondary care pills (fertilize, pest, fungus) rendered only when due or overdue.
- **Offline Houseplant Catalog & Resilient Lookup (`lib/houseplants.ts`, `lib/openplantbook.ts`)**: Added a curated local houseplant catalog (with ASPCA pet-toxicity indicators and synonym normalization) as a 0 ms offline-first search tier with 3.5 s timeout fallback for Open Plantbook.
- **Keyboard Search Shortcut & Focus Rings**: Pressing `/` on the dashboard jumps directly to the search bar; added consistent `:focus-visible` outlines across interactive controls.

### Changed & Improved
- **Offline-Safe Local Fonts (`next/font/google`)**: Replaced external Google Fonts CSS `@import` with locally bundled *Plus Jakarta Sans* variable font (`app/layout.tsx`, `app/globals.css`, `tailwind.config.ts`) for zero-CLS rendering and 100% offline Docker compatibility.
- **Modal Ergonomics & WAI-ARIA**: Added `Escape`-key dismissal (respecting nested lightbox/dropdown priority), backdrop click-to-close, body scroll lock, and `role="dialog"` / `role="alertdialog"` semantics across `PlantDetailsModal`, `PlantForm`, `ConfirmModal`, and `OnboardingModal`.
- **Card & Visual Polish**: Enforced a 1-badge alert rule on plant card photos (moving location and environment chips cleanly into the card body), removed the non-functional mobile sheet handle, and reduced unnecessary `backdrop-blur` overdraw.
- **i18n Completeness (`lib/i18n.ts`)**: Localized `About`, `OnboardingModal`, and the dashboard `Timeline` / `Zeitstrahl` sort toggle.

## [3.9.0] - 2026-11-25
### ⚠️ Breaking Changes & Migration Notes
- **Scoped `?token=` Query Auth (`PLANTSTACK_STATUS_TOKEN`)**: Passing the master `PLANTSTACK_API_SECRET` in URL query parameters (`?token=`) is no longer accepted. Home Assistant, MagicMirror, and dashboard integrations using `?token=` must switch to `Authorization: Bearer` / `X-API-Key` headers or configure a dedicated read-only `PLANTSTACK_STATUS_TOKEN` (strictly scoped to `GET /api/plants/status`).
- **One-Time Browser Re-Login**: Session cookies were upgraded to HMAC-signed, rotating `v1.` tokens with server-side logout revocation. Existing browser sessions are invalidated once after updating and require signing in again.
- **Reverse Proxy Configuration**: Behind an HTTPS reverse proxy (Nginx, Caddy, Traefik), set `PLANTSTACK_TRUST_PROXY=true` and/or `PLANTSTACK_PUBLIC_ORIGIN=https://your-domain` so CSRF origin validation and forwarded client-IP rate limiting (`X-Forwarded-For` / `X-Real-IP`) work reliably.

### Security
- **Auth, Session & CSRF Hardening**: Signed rotating session tokens, dual-runtime logout revocation, constant-time secret comparison, hardened login redirect sanitization, authenticated `/api/images/*` delivery (`Cache-Control: private`), Origin/Fetch-Site CSRF protection, and login/API rate limiting.
- **Media & Backup Hardening**: Automatic EXIF/GPS metadata stripping with orientation-preserving `.rotate()` WebP re-encoding (`sharp`), CSPRNG filenames, reference-safe orphan cleanup, upload quota/TTL limits, 150 MB backup upload cap (HTTP 413), and pre-extraction ZIP validation (`lib/zipPreflight.ts`).
- **Container Least-Privilege & Pre-Migration Snapshots**: Removed `sudo`, `umask 000`, and `chmod -R 777`; `docker-entrypoint.sh` narrows `/app/data` repair to `node:node` (`750`/`640`), drops root via `su-exec node`, and saves up to 3 pre-migration SQLite snapshots under `/app/data/backups/`.
- **Slim Docker Runner & Supply-Chain Hardening**: Trimmed runner image to Next.js standalone + Prisma runtime (`796 MB` -> `348 MB`), switched `Dockerfile` to `npm ci` with SHA256-pinned `node:22-alpine`, patched runtime dependencies (`next@15.5.29`, `sharp@0.35.5`, `adm-zip@0.6.1`, 0 prod `npm audit` vulnerabilities), added weekly Dependabot updates (`.github/dependabot.yml`), and hardened `.github/workflows/release.yml` (SHA-pinned actions, multi-arch build gate before release publish, `:latest` scoped to full releases).
- **Defense-in-Depth**: Added `Content-Security-Policy-Report-Only`, tightened middleware public route boundaries, restricted verbose Prisma query logs to `NODE_ENV=development`, and required explicit `PLANTSTACK_API_SECRET` declaration in `docker-compose.yml` while keeping `${PLANTSTACK_BIND_ADDR:-0.0.0.0}:9666:3000` LAN default.

## [3.8.2] - 2026-09-23
### Added
- **Photoshop AI Batch Automation Tool (`scripts/photoshop_batch_badges.jsx`)**: ExtendScript for 1-click batch background removal using Adobe Sensei AI. Flawlessly segments complex interior cutouts (e.g. circular anniversary wreath in `methusalem_t2` or scissor finger loops in `pruneMaster`) while preserving fine white enamel details.

### Changed
- **Enhanced Background Removal & Shadow-Eating Pipeline (`scripts/process-pins.js`)**:
  - Upgraded flood-fill algorithm with adaptive neutral grey shadow-gradient tracking (`minC > 85..115`, `diff < 16`), removing >98% of drop shadow residues directly up to the metal rim.
  - Implemented 2-pass edge defringing to eliminate white border halos.
  - Added 16px breathing room padding (480px contain on 512×512 canvas) to prevent boundary clipping on interactive hover effects.
  - Hybrid pipeline support: automatically detects pre-cutout transparent images (e.g. from Photoshop) and converts them to optimized WebP without re-flooding.
- **Asset Clean-Up & Map Synchronization (`components/StatisticsClient.tsx`, `public/images/badges/`)**:
  - Removed obsolete unversioned placeholders (`botanyNerd.webp`, `rainmaker.webp`, `worldTour.webp`, `mystery.svg`).
  - Synchronized `BADGE_IMAGES` to strictly map all 44 active Cloisonné enamel pins.

## [3.8.1] - 2026-09-22
### Fixed
- **Badge Inspection Lightbox Opaque Surface (`StatisticsClient.tsx`)**: Replaced invalid Tailwind opacity-modifier syntax (`bg-surface/98`) on CSS hex-variables with solid, fully opaque `bg-surface` (`#FFFFFF` in light mode, `#151C17` in dark mode) paired with `card-elevation` and `shadow-2xl`. Resolved complete background transparency in light mode where modal contents appeared uncontained over blurred background layers.
- **Sub-Element & Tooltip Surface Normalization**: Swapped nested `bg-surface-subtle/80`, `bg-surface/90`, and chart tooltip `bg-surface/95` to solid semantic tokens (`bg-surface-subtle`, `bg-surface`, `hover:bg-surface-hover`), ensuring solid contrast and legibility across all display environments.
- **Harmonized Modal Backdrop**: Aligned the lightbox backdrop overlay with standard PlantStack dialogs (`bg-black/60 dark:bg-black/75 backdrop-blur-md`).

## [3.8.0] - 2026-09-22
### Added
- **Level-Up Progression System for Badges (`lib/badges.ts`)**:
  - Replaced static badges with 8 dynamically escalating progression chains:
    - 💧 **Regenmacher** (`rainmaker`): 5 Tiers (50x, 100x, 250x, 500x, 1.000x gegossen) von *Tropfen-Pate* bis *Herr der Gezeiten (Max Level)*.
    - 🌿 **Botanik-Nerd** (`botanyNerd`): 4 Tiers (10, 20, 35, 50 aktive Pflanzen) von *Pflanzensammler* bis *Botanischer Gartenpalast (Max Level)*.
    - 🌍 **Weltreise** (`worldTour`): 3 Tiers (4+, 8+, 15+ Herkunftsländer) von *Weltenbummler* bis *Kosmopolit (Max Level)*.
    - 🏠 **Räume** (`rooms`): 3 Tiers (3+, 6+, 10+ Standorte) von *Gärtnerwohnung* über *Villa mit Wintergarten* bis *Pflanzenschloss (Max Level)*.
    - 🪴 **Umtopf-Pate** (`repotMaster`): 3 Tiers (3x, 10x, 25x umgetopft) von *Frische Erde* bis *Umtopf-Meister (Max Level)*.
    - ✂️ **Meister-Gärtner** (`pruneMaster`): 3 Tiers (5x, 15x, 30x Formschnitt) von *Formschnitt* über *Bonsai-Adept mit Hasami-Schere* bis *Gartenbaumeister mit Lorbeerkranz (Max Level)*.
    - ⏳ **Methusalem** (`methusalem`): 4 Tiers (180 Tage, 365 Tage / 1 Jahr, 730 Tage / 2 Jahre, 1.825 Tage / 5 Jahre) von *Grüner Überlebender* über *Vier-Jahreszeiten-Jubiläum* bis *Uralter Wächter (Max Level)*.
    - 🌱 **Artenvielfalt** (`diversity`): 4 Tiers (5+, 10+, 20+, 35+ Arten) von Bronze über Silber und Gold bis zur Platin-Krone der Biodiversität.
  - Höhere Stufen ersetzen jeweils elegant die Vorstufe im selben Slot.
  - Dynamischer Live-Fortschrittsbalken mit Zielanzeige (`Ziel: Stufe II`, Zähler z. B. `45/100`) und goldener Meisterstufen-Auszeichnung (`★ Meisterstufe erreicht`).
- **Botanical Enamel Pins Art Collection (`public/images/badges/`)**:
  - 44 maßgeschneiderte Cloisonné Hard Enamel Pins mit polierten Metallstegen, haptischem Schattenfall und organischen Konturen.
  - Strikte Anti-Kitsch-Regel: Reine Emaille- und Edelmetall-Oberflächen ohne künstliche Strass- oder Diamanteneffekte.
  - Enthält auch geheime Rezepte & Entdeckungen: *Pizza Margherita*, *Wedges*, *Gin-Tonic*, *Mittelmeer-Mix*, *Jungle (4x Monstera)*, *Rainforest*, *Desert*, *Drama Queen*, *Gothic Garden*, *IT-Support*, *Die Verlorenen (Pet Sematary)*, *Serial Killer*, *Geisterschloss* und versiegelte *Mystery-Schlösser*.
- **Interactive Lightbox Inspection Modal (`BadgeInspectionModal` in `StatisticsClient.tsx`)**:
  - Großansicht jedes Abzeichens per Klick oder Tastatur (`Enter`/`Space`) auf Desktop und Mobile.
  - Hochauflösende 512×512px Master-Darstellung (skaliert auf bis zu 288×288px) für gestochen scharfe Details auf Retina-/HiDPI-Displays.
  - Transluzenter Hintergrund mit Weichzeichner (`bg-black/80 backdrop-blur-md`), Schließen per `X`-Button, Klick ins Leere oder `Escape`-Taste.
  - Integrierter Body-Scroll-Lock während der Inspektion.
  - Visueller Hover-Tipp mit Lupe (`ZoomIn`) auf jeder Karte.
- **Automated Pin Processing Pipeline (`scripts/process-pins.js`)**:
  - CLI-Pipeline (`npm run process-badges`) zum automatischen Freistellen (Flood-Fill Alpha Maske mit Farbtoleranz und Alphablending) und Generieren optimierter 512×512 WebP-Pins aus `_work/badges_raw/`.
  - Automatische Synchronisation der TypeScript-Bildzuordnungen (`BADGE_IMAGES`).

### Changed
- **Asset-Auflösung**: Master-Pins von 256×256px auf 512×512px High-DPI WebP verdoppelt.
- **Projektstruktur-Bereinigung**: Vereinigung der Arbeitsordner `_Work` und `_work` in einen einheitlichen, git-ignorierten Ordner `_work/`.
- **Docker & Git Configuration**:
  - `.dockerignore` und `.gitignore` aktualisiert, sodass statische Badge-Assets (`public/images/badges/**`) zuverlässig in Docker-Images und Git-Releases enthalten sind, während dynamische Nutzer-Uploads (`public/images/*`) ausgeschlossen bleiben.

## [3.7.0] - 2026-09-12
### Added
- **1-Click Pruning & Repotting in Detail Modal (`PlantDetailsModal.tsx`)**: Added dedicated 1-click action buttons for pruning (✂️ *Beschneiden*) and repotting (🪴 *Umtopfen*) exclusively inside the plant details modal.
- **Dual-Storage Retention Architecture (`prisma/schema.prisma`)**: Implemented persistent timestamps directly on the `Plant` model (`lastPruned`, `lastRepotted`) combined with chronological `PlantEvent` entries (`PRUNE`, `REPOT`), guaranteeing that long-term care actions are never displaced by frequent routine watering.
- **Care Log Quick Status Chips & Pagination**: Added sticky status chips at the top of the Care Log for immediate visibility of the last pruning and repotting dates, alongside a dynamic "Show more" / "Show less" toggle for viewing up to 50 events.
- **Extended Relative Time Formatter**: Enhanced `formatRelativeTime` to naturally format weeks (`vor 3 Wochen`), months (`vor 8 Monaten`), and years (`vor 1 Jahr`) for long-term care tracking.
- **Long-Term Event Protection during Reset (`/api/statistics/reset-stats`)**: Routine care statistic resets now selectively clear routine watering/fertilizing/pest logs while preserving long-term pruning and repotting events and timestamps.
- **Backup & Restore Integration (`/api/backup`)**: Full export/import support for `lastPruned` and `lastRepotted` timestamps.

## [3.6.1] - 2026-09-11
### Added
- **Gamification Teaser Progress Bars (`StatisticsClient.tsx`)**: Added animated live mini progress bars (`h-1.5 rounded-full`) and ratio counters (e.g. `2 / 3`) to teaser achievement cards to gamify and encourage collection milestones.
- **Dedicated Water Confirm Dialog Variant (`ConfirmModal.tsx`)**: Added a dedicated `water` variant with blue droplet styling and soft-tint backgrounds for the batch watering dialog.

### Changed
- **Anti-Outline & Zero-Wireframe Standard Alignment (`app/page.tsx`)**: Removed remaining border strokes from active indoor and outdoor filter chips in favor of unified, accessible soft-tint fills (`bg-brand-subtle text-brand font-bold`).
- **Borderless Achievement Cards (`StatisticsClient.tsx`)**: Replaced harsh stroke borders and dashed frames on mystery, teaser, and unlocked badges with calm, borderless soft-tints (`bg-surface-subtle`).
- **Empty State Border Harmonization**: Replaced prominent dashed wireframe boundaries (`border-dashed border-border-strong`) with calm, subtle hairline elevation (`border border-border-hairline card-elevation`) across empty states on Dashboard (`app/page.tsx`), Archive (`app/archive/page.tsx`), and Settings locations (`app/settings/page.tsx`).
- **Borderless Floating Navigation (Zero White Lines in Dark Mode)**: Replaced hard hairline border strokes at the bottom of the Desktop/Mobile header and top of the mobile bottom dock with natural surface elevation and soft ambient shadows (`dark:shadow-[0_4px_20px_rgba(0,0,0,0.25)]`), resolving distracting white divider lines on OLED/dark displays.
- **Modal Section Hierarchy Reorder (`PlantDetailsModal.tsx`)**: Reordered the content flow so that detailed Botanical Insights immediately follow quick environmental indicators, placing personal user notes directly before the historical care log.
- **Brand Identity Logo Consistency**: Replaced generic leaf icons in `PlantCard.tsx`, `PlantDetailsModal.tsx` (photo placeholder), and `app/about/page.tsx` with the official PlantStack vector logo (`/logo-green.svg`).
- **Borderless Dialog Icon Tiles (`ConfirmModal.tsx`)**: Eliminated harsh white border contours around modal icon containers in dark mode.
- **Desktop 3-Dots Menu Sizing (`PlantCard.tsx`)**: Increased the desktop touch/click target of the plant card action menu from `w-7 h-7` to `w-8 h-8` (32×32px) for improved desktop ergonomics while preserving compact 28px styling on mobile.

## [3.6.0] - 2026-09-11
### Added
- **Unified 5-Point Icon-Only Dock (Desktop & Mobile)**: Aligned desktop and mobile navigation into an identical, highly ergonomic 5-point dock architecture:
  - 🌱 `Sprout` for Dashboard & Plant Collection
  - 📈 `TrendingUp` for Statistics, Vitality curves & Badges
  - ➕ Central `Plus` Quick-Action to add plants
  - 👻 `Ghost` for Archived & Composted plants
  - ⚙️ `Settings` for system preferences, weather & security
- **Collapsible Care Log Accordion (`PlantDetailsModal.tsx`)**: The care log history is now collapsed by default (`careLogOpen: false`) with a clear item counter badge (`X Einträge`), subtle animated chevron indicator, and single-click toggle to keep the modal compact and focused.
- **Deep Botanical Parameters & Environmental Separation**: Cleanly disentangled the quick environmental indicators (light type, temperature, ambient humidity, prune interval) from rich botanical profile insights (exact lux ranges, soil moisture %, outdoor sowing calendars, and companion planting recommendations).

### Changed
- **2x2 Routine Grid in Botanical Studio Modal**: Care routines (water, fertilizer, pest, fungus) on desktop are now laid out in a spacious, balanced 2x2 grid (~270px width) mirroring mobile ergonomics and eliminating awkward empty spaces.
- **Elimination of Confusing Checkmark Icons**: Removed the ambiguous bottom-right checkmark icons from care routine cards to avoid false impressions of "already completed" tasks, putting full visual focus on actionable status pills and timestamps.
- **Icon Modernization**: Replaced generic layout and bar chart icons with botanical-native `Sprout` (🌱) for dashboard collection and `TrendingUp` (📈) for growth insights across `Navbar.tsx` and `StatisticsClient.tsx`.
- **Text-Free Minimalist Navigation**: Completely removed redundant text labels under navigation icons, maximizing vertical screen real estate on mobile (~54px height) while providing full accessibility with 48x48px touch targets, clean `aria-label` tags, and native browser tooltips.
- **High-Contrast Dock Opacity & Ambient Shadows**: Elevated dock background opacity to 98% (`bg-surface/98 backdrop-blur-2xl`) combined with a soft ambient shadow (`shadow-lg`), eliminating icon visual bleed-through when scrolling past saturated foliage images or dense plant cards.

## [3.5.8] - 2026-09-10
### Fixed
- **Docker Volume Permission Reconciliation & Self-Healing Architecture**: Resolved SQLite write permission conflicts (`attempt to write a readonly database`) on persistent data volumes (`/app/data`) across all container management platforms (Docker Compose, Portainer, Dockhand, Synology Container Manager). Implemented a resilient startup entrypoint (`docker-entrypoint.sh`) with permissive umask (`000`), automated permission self-healing (`chmod -R 777 /app/data`), and passwordless `sudo` fallback for unprivileged runners (UID 1000) to guarantee seamless, zero-touch upgrades for existing installations.

## [3.5.0] - 2026-09-09
### Added
- **Optional Access Protection & Authentication Gate**: Added configurable password/API secret protection (`PLANTSTACK_API_SECRET`). Supports a clean Botanical lock screen for web browsers with a persistent session, while keeping open LAN mode as zero-friction default for local setups.
- **Seamless Local HTTP & HTTPS Support**: Session handling and routing automatically detect protocol context, operating reliably across local unencrypted LAN environments (`http://192.168.x.x:9666`) and HTTPS reverse-proxy deployments.
- **Smart Home & Automation Token Integration**: Machine-to-machine integrations (Home Assistant, ESP32, MagicMirror) can authenticate to `/api/plants/status` via `?token=` parameter, Bearer tokens, or API keys.
- **Settings Session Management**: Active sessions can now be viewed and ended directly from the Settings page.

### Changed
- **Media Upload Pipeline Hardening**: Added strict binary signature (magic bytes) verification, MIME validation, and file size boundaries across all image upload handlers.
- **Backup Archive Safety & Integrity**: Enhanced backup import with strict pre-validation, extraction boundaries, and path traversal defenses prior to database operations.
- **Container Runtime & Multi-Stage Optimization**: Hardened Next.js standalone multi-stage production build with explicit OpenSSL libraries and consolidated Alpine runtime layers.
- **HTTP Security & Rate Limiting**: Enforced standard HTTP security headers, proxy-compatible request validation, and in-memory rate limiting for third-party catalog lookups.

## [3.4.0] - 2026-09-09
### Added
- **Dark Mode SVG Color Adaptability**: Recharts SVG graph elements in `StatisticsClient` now bind directly to CSS color tokens (`var(--care-water)`, `var(--brand)`, and `var(--border-hairline)`). Chart bars and scatter points dynamically transition from deep moss green to vibrant emerald and sky blue in dark mode.
- **Optimistic Touch Feedback for All Routines**: Instant visual feedback (`Behandelt ✓`, `Gegossen ✓`, `Gedüngt ✓`) is now rendered directly inside mobile action buttons upon touch for all four care disciplines.
- **Secondary Pages Design Alignment**: Modernized `Archive` ("The lost ones" with subtle hover-lift), `Settings` (5 clean `card-elevation` sections with hairline dividers), and `About` (dynamic Markdown release parsing).

### Changed
- **Accessible FAB Focus & Dark-Mode Scrims**: Mobile Floating Action Button (`+`) now uses `focus:ring-offset-surface` to eliminate harsh white focus rings in dark mode.
- **Seamless Modal Transitions**: `ConfirmModal` and `OnboardingModal` now feature high-contrast, backdrop-blurred (`backdrop-blur-md`) layers with zero harsh border strokes.
- **Zero-Refresh Internal Navigation**: Converted footer links and modal buttons to native Next.js `<Link>` instances for instant client-side routing.

## [3.3.0] - 2026-09-08
### Added
- **Zero-CLS Floating Autocomplete**: OpenPlantbook search suggestions in `PlantForm` now float in an absolute z-index dropdown (`absolute top-full z-30 mt-1 shadow-2xl`), entirely eliminating Cumulative Layout Shifts during plant creation.
- **Interactive Drag & Drop Dropzone**: Replaced standard file pickers with an accessible drag-and-drop dropzone featuring dashed hairline boundaries, drag-over highlights, and an integrated thumbnail preview with replace and delete actions.
- **Gamification & Insights Revamp**: Added 4 prominent KPI metric cards on `card-elevation` surfaces (Active Plants, Estimated Water, Survival Rate, Oldest Plant), 6 mystery/teaser badge slots, rounded horizontal Recharts bars (`radius: [0, 6, 6, 0]`), and floating borderless tooltips.
- **Comprehensive Routine Tracking in Stats**: Monthly and annual activity counters now fully aggregate pest treatments (`BUG`) and fungus applications (`FUNGUS`) alongside water and fertilizer.

### Changed
- **44px Form Field Standards**: All inputs, selects, and action buttons in `PlantForm` now strictly adhere to 44px touch targets (`h-11`) and 8px border radii (`rounded-lg`).
- **Semantic Care Inputs**: Routine interval inputs now illuminate in their specific care color rings on focus (Blue for Water, Amber for Fertilizer, Purple for Pest, Teal for Fungus).

## [3.2.0] - 2026-09-08
### Added
- **Mobile 5-Slot Thumb-Zone Navigation**: Introduced an ergonomic bottom navigation bar on mobile viewports (<768px) with 5 dedicated slots: *Dschungel* (`/`), *Statistiken* (`/statistics`), a prominent central Floating Action Button `+` for instant plant creation, *Archiv* (`/archive`), and *Settings* (`/settings`).
- **Zero-Layout-Shift Desktop Topbar**: Applied `scrollbar-gutter: stable` to the desktop header, preventing subtle horizontal shifts when switching between scrollable and static pages.
- **Dual-Ergonomics Plant Cards (`PlantCard.tsx`)**:
  - *Desktop*: 60% hero photo, dark-scrim photo badges (`bg-neutral-900/80 text-white`), and a flat single-row 4-pill quick-action strip.
  - *Mobile*: 44px prominent primary urgency touch-button directly in the thumb zone, with secondary care intervals neatly displayed beneath.
- **Botanical Studio Modal (`PlantDetailsModal.tsx`)**:
  - *Desktop (md+)*: 2-column studio layout featuring 42% visual hero and photo timeline on the left, and 58% care profiles, environmental parameters, and history on the right.
  - *Mobile (<md)*: 2-tab bottom sheet separating "Pflege & Details" from "Tagebuch & Historie" with 100% WCAG AAA readability (plant titles and botanical names sit cleanly on surface background below photo).

### Changed
- **Streamlined Modal Footers**: Eliminated the redundant, ambiguous "Pflegen" bulk button from the modal footer in favor of precise 1-click routine triggers.
- **Actionable Pest Terminology**: Standardized pest routine naming to "Bekämpfen" (Treat / Combat) to reflect active treatments (e.g., neem oil, soap spray) rather than passive inspection.

## [3.1.0] - 2026-09-07
### Added
- **Botanical Modernism Design System 2.0**: Completely transitioned the design architecture to semantic CSS tokens (`--bg-canvas`, `--bg-surface`, `--bg-surface-subtle`, `--text-primary`, `--border-hairline`) documented in `DESIGN_GUIDE.md` and interactive showcase `public/design-guide.html`.
- **Strict Care Color Continuity**: Established permanent, immutable color families across all components:
  - *Water*: Deep Blue (`--care-water` / `#0D638F` in light, `#38BDF8` in dark)
  - *Fertilizer*: Amber (`--care-fertilizer` / `#995B00` in light, `#FBBF24` in dark)
  - *Pest Protection*: Purple (`--care-bug` / `#7E22CE` in light, `#C084FC` in dark)
  - *Fungus Protection*: Teal (`--care-fungus` / `#0F766E` in light, `#2DD4BF` in dark)
- **Harmonized Radius Hierarchy**: Replaced arbitrary pill shapes with strict semantic radii: 6px (`rounded-md`) for badges/tags, 8px (`rounded-lg`) for buttons/inputs, 12px (`rounded-xl`) for cards, and 16px/24px (`rounded-2xl`/`3xl`) for modals.

### Changed
- **Zero-Wireframe / Anti-Outline Standard**: Completely removed all harsh white and neon border strokes (`border-white`, `border-white/20`) and nested card-in-card boxes, establishing visual hierarchy through whitespace, subtle hairline dividers, and soft tint fills.

## [3.0.0] - 2026-09-06
### Added
- **Full Backup & Restore (ZIP / JSON)**: Self-hosters can now create complete 1-click backups containing all database records (`data.json`) and uploaded plant photos directly from the Settings page. Backups can be restored transactionally with automatic volume file synchronization.
- **Growth Photo Diary (Photo History)**: Added a multi-photo growth timeline for each plant. Users can document repotting, new leaves, or seasonal progress with timestamped photos, notes, and an integrated high-resolution lightbox.
- **Care History Timeline (Pflege-Protokoll)**: Plant details now showcase a chronological, visual timeline of all recent care activities (watering, fertilizing, pest, fungus, and planting events) with relative and exact timestamps.
- **Intelligent Winter Dormancy (Dormancy Mode)**: Added seasonal dormancy logic for winter months (November to February). When enabled, watering intervals are automatically lengthened by 50% and fertilizing is safely paused to prevent root rot and overwatering.

## [2.10.0] - 2026-09-03
### Added
- **PWA (Progressive Web App) Support**: Added complete `public/manifest.json`, Web App icons, theme color definitions for dark and light modes, and iOS standalone full-screen web app capabilities.
- **Botanical Modernism Confirm Dialog (`ConfirmModal`)**: Replaced all native, blocking `window.confirm()` dialogs across the app (archive, deletion, batch actions, settings resets) with an accessible, high-contrast, backdrop-blurred modal component.
- **Subtle Feedback Banners & Toasts**: Replaced all native `window.alert()` calls across `PlantForm`, `Settings`, and `Archive` with fluid inline error banners and floating feedback toasts.

### Changed
- **Accessible 44×44px Touch Targets**: Enlarged all action buttons on `PlantCard` (`Droplet`, `Sparkles`, `Bug`, `ShieldAlert`) to guarantee comfortable one-handed operation directly at the flowerpot.
- **4-Tier Gentle Urgency**: Replaced binary overdue styling with a 4-tier visual hierarchy (*Overdue* terracotta badge, *Due Today* amber badge, *Due Soon* soft amber, and *In Schedule* subtle neutral).
- **Dynamic Care Layout in `PlantCard`**: Replaced rigid empty slots (`<div />`) with a fluid flex layout rendering only active care intervals.
- **Harmonized Localization**: Eliminated mixed-language string outputs (`2 d late` is now cleanly localized as `2 Tage überfällig` in German and `2 days overdue` in English).

## [2.9.0] - 2026-08-31
### Added
- **Inline Location Creation**: Rooms can now be created on-the-fly directly inside the `PlantForm` modal via a dedicated `+` button without interrupting the creation flow.
- **Automatic Default Room Initialization**: Clean installations now automatically seed a default location ("Wohnzimmer" / "Living Room") on initial setup, preventing onboarding errors.
- **Dashboard Search & Filter Controls**: Added a real-time search field (filtering by name, botanical name, alias, and room) alongside fast filter chips (`Alle`, `Fällig`, `Drinnen`, `Draußen/Balkon`).
- **Batch Watering Action**: Header action button to water all currently due plants simultaneously with one click.
- **Care Action Undo Toast**: Non-intrusive floating toast notifications with an instant "Undo" button to safely revert accidental taps.
- **Snooze Functionality**: Added a "Postpone 2 days" option in the plant card menu to delay watering without distorting history when soil is still moist.

## [2.8.0] - 2026-08-28
### Fixed
- **Weather Interval Stability (4h-Jitter Fix)**: Weather tiers (`weatherRainTier`, `weatherHeatTier`, `weatherFrostWarning`) are now permanently cached in `AppConfig`. Outdoor and balcony plant intervals remain stable across all requests instead of resetting on non-sync requests.
- **Plant Edit Data Loss**: Fixed a bug in `PUT /api/plants/[id]` where `placement` (Drinnen/Draußen/Balkon) and `plantType` (Zierpflanze/Nutzpflanze) were omitted during update, ensuring edits are properly persisted.
- **Botanical Detail Matching**: `PlantDetailsModal` now prioritizes the plant's stored `apiId` directly instead of executing ambiguous free-text searches on custom plant nicknames.

### Changed
- **Comprehensive Care Event Logging**: `PlantEvent` records now capture `BUG` and `FUNGUS` treatments in addition to watering and fertilizing for complete care history tracking.
- **Dependency & Type Harmonization**: Upgraded `lucide-react` to official React 19 peer support and aligned `@types/react` and `@types/react-dom` to `^19.0.0`.

## [2.7.2] - 2026-05-19
### Changed
- **i18n Translation Update**: Fully mapped all newly added features and UI elements into the central translation dictionary. This includes specific translations for the Plant Modal (Environment, Room, Classification) and accurate translations for the Statistics Radar Chart axes.
- **i18n Settings Sweep**: Replaced all remaining hardcoded UI texts in the Settings panel with translation variables, ensuring 100% localization support for alerts and confirmation dialogs.

## [2.7.1] - 2026-05-19
### Changed
- **Weather Logic Multipliers**: Drastically increased the heat reduction multipliers for "Draußen" and "Balkon" to 40% (Tier 1) and 70% (Tier 2).
- **Garden Vibe Chart Polish**: Stripped numbers, axes ticks, and tooltips from the Radar Chart to create a purely abstract, visual representation of the garden.
- **Plant Modal UI**: Refined the grid layout for the "Add Plant" modal, splitting "Umgebung" and "Raum" into side-by-side columns and adding custom tooltips.
- **Empty State UX**: The dashboard's "empty state" placeholder icon is now fully interactive and launches the "Add Plant" modal.
- **Footer**: Updated the global footer text and automatically linked it to the `package.json` version.

## [2.7.0] - 2026-05-18
### Added
- **Advanced Statistics Revamp**: Implemented a major layout overhaul on the Statistics page. The "survival coordinates" section is now a dynamic dual-chart responsive grid featuring two stunning data visualizations.
- **Garden Vibe Radar Chart**: Added an all-new 6-axis Radar Chart visualization summarizing the average profile of your entire garden based on Durst, Lichthunger, Pflegeleichtigkeit, Artenvielfalt, Nutzgarten-Anteil, and Freiluft-Faktor.
- **Database Expansion**: Added new `plantType` (Zierpflanze vs Nutzpflanze) and `placement` (Drinnen, Draußen, Balkon) fields to the core database model to better classify your jungle.
- **Smart Add Plant UI**: Added the new classification dropdowns to the Add Plant modal with smart default selections based on the data origin (OpenPlantbook vs Local Crops).

### Changed
- **Balcony Weather Logic**: Completely overhauled the weather-based watering logic. "Balkon" plants now ignore rain entirely but aggressively reduce their watering interval in high heat (>25°C & >30°C) using a new tiered, percentage-based approach. "Draußen" plants also utilize the new percentage tiers for heat and rain thresholds.
- **Fadenkreuz Scatter Plot**: Redesigned the Matrix into a clean, borderless "Fadenkreuz" (crosshair) aesthetic with absolute edge labels.
- **Jitter Engine**: Implemented an automated random coordinate offset (jitter) to the Scatter Plot data. Plants with identical needs no longer hide behind each other, forming organic data clusters instead.
- **Focus Rings Removed**: Unwanted browser focus outlines on Recharts elements have been entirely suppressed.

## [2.6.3] - 2026-05-18
### Changed
- **About Page Layout**: Slightly widened the content area on desktop for better readability while perfectly maintaining the mobile experience.
- **Chart Contrast & Formatting**: Explicitly boosted text legibility for the chart axes in Dark Mode and removed unwanted focus/click outlines on interactive elements. Adjusted the "survival coordinates" layout to utilize more horizontal space on smaller screens.

## [2.6.2] - 2026-05-11
### Fixed
- **Dashboard Visibility**: Fixed a bug where archived plants would still erroneously show up on the main Dashboard instead of being exclusively listed in the "The lost ones" archive.

## [2.6.1] - 2026-05-11
### Added
- **OpenPlantbook Integration**: Improved support and mapping for the external API.
### Changed
- **UI & Formatting**: Renamed "Pet Sematary" to "The lost ones" and updated the "Green Thumb Matrix" to "survival coordinates". 
- **Matrix Improvements**: The Y-Axis now features proper vertical, multi-line labels ("Wasser Junkie" & "Kaktus Vibes") and the scatter points translate raw sunlight data (like `Full_Sun`) into readable localized terms.

### Shoutout / Special Thanks
Huge shoutout to slaxor505 for adding the 'Origin' field to the OpenPlantbook API! (https://github.com/slaxor505/OpenPlantbook-client)

## [2.6.0] - 2026-05-10
### Added
- **Gamification "New Season"**: You can now reset your Gamification Badges via the Settings menu without deleting your plants. This starts a "New Season", meaning only plants and watering activities added *after* the reset will count towards unlocking new badges!
- **Statistics Wipe**: Added a dedicated button to clear your watering history and activity logs, leaving your plants and unlocked badges intact.
- **Privacy & Data Section**: Introduced a new settings category to safely manage and reset your data.

## [2.5.0] - 2026-05-09
### Added
- **Gamification Expansion**: Introduced new badges: Castle, Haunted Castle, Diversity Tiers (Bronze, Silver, Gold), and Mediterranean Mix!
- **Survival Rate**: Track your success with the new Survival Rate metric on the Statistics page.
- **Enhanced Localizations**: "Water" mapping has been changed to "Conditions" (Bedingungen). Sun exposure levels are now properly translated to the active language.
- **Green Thumb Matrix**: The scatter plot now properly lists axis labels (e.g. Schattenparker -> Sonnenanbeter) and is fully compatible with Light and Dark Mode.
- **Dynamic Pruning Rules**: Plant pruning rules dynamically update to match the active language setting instead of staying locked to the language used when creating the plant.
### Changed
- **Archive Icon**: The Archive nav icon has been changed to a Ghost.
- **Footer**: The application footer now prominently displays the current app version.
- **Statistics Layout**: Charts and action logs have been re-arranged for better UX. Action logs now show the Monthly Breakdown along with the Yearly Total.

## [2.4.0] - 2026-05-03
### Added
- **Gamification & Statistics**: Introduced a brand new Statistics page! You can now track how much water your jungle consumes, view your top thirsty plants, and earn fun Badges like "Rainmaker" and "Botany Nerd".
- **Plant Archive**: Instead of permanently deleting plants, they are now sent to the "Pet Sematary" archive. You can revive them later or compost them permanently.


## [2.3.2] - 2026-04-28
### Fixed
- **Localization**: All section labels in the plant detail pop-up (Pruning, Sowing, Good/Bad Neighbors) are now fully translated based on the active language setting.
- **Month Names**: Sowing months are now displayed as real month names ("Mai" / "May") instead of raw numbers ("5").
- **Neighbor Names**: Neighbor IDs (e.g. `crop_lemon_balm`) are now resolved to their localized plant names ("Zitronenmelisse" / "Lemon Balm"). Unknown IDs are filtered out.
- **Language Reactivity**: Changing the app language now correctly re-fetches and re-renders all localized detail data.

## [2.3.1] - 2026-04-27
### Changed
- **UI Adjustments**: Reduced the size of the Logo, Version text, and Heading on the About page.
- **Card Cleanup**: Removed the 'Pruning Season' tag from the dashboard plant cards for a cleaner look. Changed the outdoor sun icon to a tree icon.
- **Enhanced Plant Details**: The detailed pop-up view now dynamically fetches and displays extended local data (like Good/Bad Neighbors and Outdoor Sowing Months).
- **Translations**: Fixed the German 'Add Plant' button text.
## [2.3.0] - 2026-04-26
### Added
- **Local Crops DB**: Introduced a new offline-first local database (`lib/crops.ts`) containing exact care data for common vegetables, herbs, berries, and fruits.
- **Smart Search**: The search function now uses a two-stage strategy. It first checks the local database for German and English names before falling back to Open Plantbook. This provides perfectly tailored watering and sunlight instructions instantly.

### Changed
- **Location UI**: Redesigned the "Indoor / Outdoor" selector in the Add Plant form. It is now a modern segmented switch instead of a cramped dropdown.
## [2.2.0] - 2026-04-26
### Changed
- **Major Upgrade**: Upgraded core framework to Next.js 15 and React 19.
- **Security Patch**: Mitigated vulnerabilities in deep npm dependencies (`minimatch`, `glob`, `tar`, `cross-spawn`) via version overrides.
- **Docker Base**: Updated Docker Alpine image to Node 22 to fix OS-level vulnerabilities (e.g., `busybox`).
- **Codebase Refactor**: Refactored API routes to use Next.js 15 async route parameters.
## [2.1.0] - 2026-04-26
### Added
- **Outdoor Plants & Weather Logic**: Define outdoor plants and get dynamic watering adjustments based on Open-Meteo weather forecasts.
- **Pruning Season**: Automatically fetch and display pruning months for outdoor plants from Open Plantbook.
- **Smart Location**: Search for cities and save GPS coordinates directly in Settings.
- **About Page**: You are looking at it! Built-in changelog and version info.

### Fixed
- Resolved an issue where optional dates (like last fertilized) would calculate incorrectly (1970 bug) if they were never set. They now properly default to the creation date or display "Not set".

## [2.0.0] - 2026-04-24
### Added
- Migrated entirely from Perenual API to Open Plantbook API.
- Implemented robust server-side OAuth2 flow with token caching.
- Enhanced plant search with auto-mapping of sensor values (Temperature, Humidity, Soil Moisture).
- Automated CI/CD for Docker image publishing.

## [1.0.0] - Initial Release
- Basic plant tracking, watering schedules, and location management.
- Multi-language support (EN, DE).
