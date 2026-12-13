<p align="center">
  <img src="public/logo-green.svg" alt="PlantStack Logo" width="80" height="80" />
</p>

<h1 align="center">PlantStack</h1>

<p align="center">
  <strong>A modern, minimalist, resource-efficient plant care management system for self-hosters.</strong><br>
  Built with Next.js 15, React 19, Tailwind CSS, Prisma & SQLite.
</p>

<p align="center">
  <a href="https://github.com/sm4sh-it/PlantStack/releases"><img src="https://img.shields.io/github/v/release/sm4sh-it/PlantStack?color=10B981&label=Release" alt="Release"></a>
  <a href="https://ghcr.io/sm4sh-it/plantstack"><img src="https://img.shields.io/badge/Docker-ghcr.io-blue?logo=docker" alt="Docker"></a>
  <img src="https://img.shields.io/badge/Next.js-15-black?logo=next.js" alt="Next.js 15">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react" alt="React 19">
  <img src="https://img.shields.io/badge/Database-SQLite%20%2F%20Prisma-4ade80?logo=sqlite" alt="SQLite">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-PolyForm_Noncommercial-blue" alt="License: PolyForm Noncommercial 1.0.0"></a>
</p>

---

## 🌿 Overview

**PlantStack** is a self-hosted plant care tracker for indoor and balcony plants with no cloud dependency. It sorts your collection by urgency, logs routine and long-term care events, keeps growth photo timelines, and connects with Home Assistant.

---

## 📸 Screenshots & Showcase

<sub>Click any screenshot to view it full-size.</sub>

<table align="center" width="100%">
  <tr>
    <td width="25%" align="center" valign="top">
      <strong>Dashboard (Dark)</strong><br>
      <img src="docs/screenshots/dashboard-preview.png" alt="PlantStack Dashboard Dark" width="100%" />
    </td>
    <td width="25%" align="center" valign="top">
      <strong>Dashboard (Light)</strong><br>
      <img src="docs/screenshots/showcase/en/dashboard-light.png" alt="PlantStack Dashboard Light" width="100%" />
    </td>
    <td width="25%" align="center" valign="top">
      <strong>Grouped by Rooms</strong><br>
      <img src="docs/screenshots/showcase/en/dashboard-rooms.png" alt="Dashboard Grouped by Rooms" width="100%" />
    </td>
    <td width="25%" align="center" valign="top">
      <strong>Compact List View</strong><br>
      <img src="docs/screenshots/showcase/en/dashboard-compact-list.png" alt="Compact List View" width="100%" />
    </td>
  </tr>
  <tr>
    <td width="25%" align="center" valign="top">
      <strong>Botanical Studio</strong><br>
      <img src="docs/screenshots/plant-details.png" alt="Plant Details Modal" width="100%" />
    </td>
    <td width="25%" align="center" valign="top">
      <strong>Care History &amp; Diary</strong><br>
      <img src="docs/screenshots/photo-diary.png" alt="Growth Diary & Care History" width="100%" />
    </td>
    <td width="25%" align="center" valign="top">
      <strong>Badges &amp; Milestones</strong><br>
      <img src="docs/screenshots/statistics.png" alt="Statistics & Badges" width="175" />
    </td>
    <td width="25%" align="center" valign="top">
      <strong>Mobile PWA (Dark &amp; Light)</strong><br>
      <img src="docs/screenshots/mobile-pwa.png" alt="Mobile PWA Dark" width="66" />
      <img src="docs/screenshots/showcase/en/mobile-pwa-light.png" alt="Mobile PWA Light" width="66" />
    </td>
  </tr>
</table>

<details>
  <summary><strong>🖼️ More views (Add Plant, Vitality Charts, Settings &amp; Help Guide)</strong></summary>
  <br>
  <table align="center" width="100%">
    <tr>
      <td width="25%" align="center" valign="top">
        <strong>Add Plant &amp; Catalog</strong><br>
        <img src="docs/screenshots/showcase/en/add-plant-modal.png" alt="Add Plant Modal" width="100%" />
      </td>
      <td width="25%" align="center" valign="top">
        <strong>Vitality Charts</strong><br>
        <img src="docs/screenshots/showcase/en/statistics-charts.png" alt="Vitality Charts & Radar" width="140" />
      </td>
      <td width="25%" align="center" valign="top">
        <strong>Settings &amp; Backups</strong><br>
        <img src="docs/screenshots/showcase/en/settings.png" alt="Settings Dark" width="68" />
        <img src="docs/screenshots/showcase/en/settings-light.png" alt="Settings Light" width="68" />
      </td>
      <td width="25%" align="center" valign="top">
        <strong>Help &amp; Home Assistant</strong><br>
        <img src="docs/screenshots/showcase/en/help-home-assistant.png" alt="Help & Home Assistant Guide" width="185" />
      </td>
    </tr>
  </table>
</details>

---

## ✨ Key Features

### 🎨 Botanical Modernism & Ergonomics
- **OLED-Optimized Dark & Light Modes:** Borderless, soft-tint visual hierarchy (*Anti-Outline Standard*) without bright border contours.
- **Progressive Web App (PWA):** Installable on iOS & Android with standalone fullscreen display and custom app icons.
- **5-Point Mobile Dock:** Thumb-zone navigation between Dashboard, Statistics, Quick-Add `+`, Archive, and Settings.
- **One-Handed Care:** Enlarged 44px touch targets built for comfortable one-handed use right next to the flowerpot.
- **Configurable Grid & Compact List View:** Switch between 1–6 column photo cards and a compact list view with due care pills and `/` keyboard search.

### 🪴 Complete Care Tracking & Long-Term Retention
- **4-in-1 Routine Tracking:** Water 💧, Fertilizer ✨, Pest Combat 🐛, and Fungus Protection 🛡️.
- **1-Click Pruning & Repotting:** Dedicated actions for pruning (✂️) and repotting (🪴) with dual-storage architecture, so long-term milestones stay separate from frequent watering logs.
- **4-Tier Gentle Urgency:** Clear status tiers (*Overdue*, *Due Today*, *Due Soon*, *In Schedule*).
- **Batch Watering:** Water all currently due plants with a single tap.
- **Snooze (+2 Days):** Postpone care when soil is still moist without altering historical care intervals.
- **Instant Undo:** Toast notifications let you revert accidental taps right away.

### 📷 Growth Photo Diary & Historical Logs
- **Multi-Photo Timeline:** Document new leaves, repottings, and seasonal growth with photos, timestamps, and notes.
- **Collapsible Care History:** Chronological event log tracking every recorded care action.

### 🌦️ Local Weather & Seasonal Watering Adjustment
- **Open-Meteo Weather Sync:** Tracks local precipitation and temperature tiers, adjusts outdoor watering intervals, and issues frost warnings below 2 °C.
- **Seasonal Watering Slider:** Configurable 0–100% interval adjustment (25% steps) for Winter (Nov–Feb), Extended (Oct–Mar), or Always, with optional fertilizer pause.

### 🔍 Botanical Intelligence (Open Plantbook)
- **Zero-CLS Autocomplete:** Fast lookup for scientific names, natural origin, sunlight requirements, soil humidity, and watering intervals via [open.plantbook.io](https://open.plantbook.io).

### 📊 Analytics & Gamification
- **Vitality Curves & KPI Cards:** Total water estimates, active plant count, survival rate, and oldest plant.
- **Unlockable Badges:** Gamified achievement milestones with live teaser progress bars.

### 💾 1-Click Backup & Data Portability
- **Full ZIP Export/Import:** Download or restore your entire SQLite database and uploaded photo volume in one file directly from the Settings UI.

### 🏡 Home Assistant & Smart Home Ready
- **Bidirectional REST API:** Poll overdue plants & frost warnings in Home Assistant (`GET /api/plants/status`, `GET /api/plants`) and trigger watering or care actions back into PlantStack via dashboard buttons, Zigbee switches, NFC tags, or soil-moisture automations ([Integration Guide](docs/home-assistant.md) · [Deutsch](docs/home-assistant.de.md)).

---

## 🚀 Quick Start (Docker Compose)

The fastest and most reliable way to run PlantStack on your home server or NAS (Synology, Unraid, TrueNAS, Raspberry Pi).

```yaml
services:
  plantstack:
    image: ghcr.io/sm4sh-it/plantstack:latest
    container_name: plantstack
    restart: unless-stopped
    ports:
      - "${PLANTSTACK_BIND_ADDR:-0.0.0.0}:9666:3000"
    volumes:
      - plantstack_data:/app/data
    environment:
      - NODE_ENV=production
      # Required declaration in .env/environment: set a strong secret, or "" explicitly for private Open LAN Mode
      - PLANTSTACK_API_SECRET=${PLANTSTACK_API_SECRET?Set PLANTSTACK_API_SECRET in .env or environment}
      # Optional: Dedicated read-only token for GET /api/plants/status
      # - PLANTSTACK_STATUS_TOKEN=your_readonly_status_token_here
      # Optional: Reverse proxy settings (only trust forwarded headers behind a proxy)
      # - PLANTSTACK_TRUST_PROXY=true
      # - PLANTSTACK_PUBLIC_ORIGIN=https://plants.example.com
      # Optional: Open Plantbook credentials for automated care data lookup
      # - OPENPLANTBOOK_CLIENT_ID=your_client_id_here
      # - OPENPLANTBOOK_CLIENT_SECRET=your_client_secret_here

volumes:
  plantstack_data:
```

Launch the stack:
```bash
docker compose up -d
```
Access the web dashboard at `http://<your-server-ip>:9666`.

---

## 🏡 Home Assistant & Smart Home Integration

PlantStack works with **Home Assistant**, MagicMirror, and ESPHome / e-ink displays in both directions:

- **PlantStack → Home Assistant (Read):** Poll due & overdue plants (`GET /api/plants/status`), full plant details & frost warnings (`GET /api/plants`, `GET /api/plants/<id>`).
- **Home Assistant → PlantStack (Write):** Trigger care actions (`water`, `fertilize`, `bug`, `fungus`, `prune`, `repot`, `snooze`) from dashboard buttons, physical Zigbee buttons, NFC tags, or Zigbee soil moisture automations (`POST /api/plants/<id>/action` and `POST /api/plants/batch-action`).

> 📖 **Step-by-Step Guides & Copy-Paste YAML Examples:**
> - **[Home Assistant Integration Guide (English)](docs/home-assistant.md)**: REST sensors, `rest_command`, dashboard cards, Zigbee button & soil sensor recipes
> - **[Home Assistant Integrations-Anleitung (Deutsch)](docs/home-assistant.de.md)**: Deutsche Schritt-für-Schritt-Anleitung mit Inhaltsverzeichnis & Praxisbeispielen

### Quick API & Auth Reference
If Protected Mode (`PLANTSTACK_API_SECRET`) is enabled, authenticate via:
- **Read-only status widget (`PLANTSTACK_STATUS_TOKEN`, scoped strictly to `GET /api/plants/status`):**
  - Header `Authorization: Bearer <PLANTSTACK_STATUS_TOKEN>`, `X-API-Key: <PLANTSTACK_STATUS_TOKEN>`, or query param `?token=<PLANTSTACK_STATUS_TOKEN>`
- **Full API & care actions (`PLANTSTACK_API_SECRET`, required for `POST` actions and `/api/plants`):**
  - Header `Authorization: Bearer <PLANTSTACK_API_SECRET>` or `X-API-Key: <PLANTSTACK_API_SECRET>`

> **Breaking Change Notice (v3.9.0+):** Passing the master `PLANTSTACK_API_SECRET` in `?token=` URL query parameters is no longer accepted. Existing integrations using `?token=` must either switch to `Authorization: Bearer` / `X-API-Key` headers or set a dedicated read-only `PLANTSTACK_STATUS_TOKEN`.

---

## 🔒 Security & Self-Healing Architecture

### Access Control
- **Open LAN Mode (Explicit Opt-In):** Docker Compose requires `PLANTSTACK_API_SECRET` to be explicitly declared in `.env` (or environment) to avoid accidental open deployments. Setting `PLANTSTACK_API_SECRET=""` explicitly keeps zero-login access on your private home network; Docker binds `0.0.0.0:9666` by default via `${PLANTSTACK_BIND_ADDR:-0.0.0.0}:9666:3000`.
- **Reverse Proxy Lockdown:** If deploying behind Nginx, Caddy, or Traefik on the same machine, set `PLANTSTACK_BIND_ADDR=127.0.0.1` in `.env`. Configure `PLANTSTACK_TRUST_PROXY=true` and/or `PLANTSTACK_PUBLIC_ORIGIN=https://your-domain` when terminating TLS; `PLANTSTACK_TRUST_PROXY=true` also controls whether `X-Forwarded-For` / `X-Real-IP` headers are trusted for IP-based rate-limiting (ignored by default to prevent spoofing).
- **Protected Mode:** Set `PLANTSTACK_API_SECRET="your_strong_password"`. Visiting the UI displays a botanical lockscreen and issues a signed, rotating 30-day session cookie (`v1.`, compatible with both plain local HTTP and reverse-proxy HTTPS). Protected media under `/api/images/*` also requires authentication. **Migration note:** Upgrading from older unsigned session cookies requires a one-time browser re-login.

### 🐳 Least-Privilege Runtime & SQLite Volume Self-Healing
Early Docker setups often suffer from `attempt to write a readonly database` when upgrading from older root-owned volumes (`0644`/`0755`).
- The startup entrypoint (`docker-entrypoint.sh`) operates with restrictive `umask 027`, repairs ownership/permissions solely on regular files and directories inside `/app/data` (`node:node`, `750`/`640`, never following symlinks or setting `777`), and then permanently drops root privileges via `su-exec node` before running Prisma or Node.js.
- **Pre-Migration DB Snapshots:** Before `prisma db push` runs on container start, `docker-entrypoint.sh` automatically saves a backup copy of `/app/data/database.db` under `/app/data/backups/` and retains the latest 3 snapshots.
- If an external container manager forces `--user 1000` over an existing root-owned host directory, the startup pre-check waits cleanly and prints least-privilege `chown 1000:1000` instructions instead of triggering a crash loop or granting `sudo`.

### Hardened Application Pipeline
- **Strict Media Validation & EXIF Stripping:** Uploads are checked against binary magic-byte signatures (JPEG, PNG, WebP) and size limits (10 MB per image), automatically orientation-corrected (`sharp` `.rotate()`), and re-encoded to WebP with all EXIF/GPS metadata stripped, alongside reference-safe orphan cleanup and unattached upload quotas.
- **Safe Archives:** Backup uploads support up to 150 MB (including plant photos) with pre-extraction central-directory checks, path-traversal protection, and zip-bomb thresholds.
- **Security Headers & CSRF:** Enforced modern HTTP headers and origin/fetch-site checks for mutating requests.

---

## 🤖 Vibe Coded with Gemini & Audited

PlantStack is built in pair-programming with Google Gemini via the Antigravity CLI on Next.js 15 and React 19.

Every major milestone goes through structured security reviews (CWE / OWASP Top 10) and container testing:
- 🛡️ **Security Audits:** Regular code and dependency checks covering upload handling, backups, auth, and CSRF.
- 🔒 **Defense-in-Depth:** Binary magic-byte checks for image uploads, zip-bomb & path-traversal checks for backups, CSRF protection, and optional single-secret access gates.
- 🐳 **Self-Healing Container Runtime:** Tested against real self-hosting setups including Synology NAS, Unraid, and Portainer.

---

## 🛠️ Local Development

```bash
# Clone repository
git clone https://github.com/sm4sh-it/PlantStack.git
cd PlantStack

# Install dependencies
npm install

# Push schema to local SQLite database
npx prisma db push

# Generate Prisma client
npx prisma generate

# Start dev server
npm run dev
```

---

## 📄 License

This project is licensed under the **PolyForm Noncommercial License 1.0.0** ([LICENSE](LICENSE)).  
It allows free use, modification, and sharing for personal and non-commercial purposes.
