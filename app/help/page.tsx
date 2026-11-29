import fs from "fs";
import path from "path";
import Link from "next/link";
import Markdown from "react-markdown";
import {
  HelpCircle,
  Settings,
  Sprout,
  Droplet,
  Database,
  Home,
  ArrowLeft,
  CloudSun,
  Snowflake,
  Keyboard,
  ShieldCheck,
  Clock,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { t } from "@/lib/i18n";

export const dynamic = "force-dynamic";

function extractPlainText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractPlainText).join("");
  if (node && typeof node === "object" && "props" in node) {
    return extractPlainText((node as any).props?.children);
  }
  return "";
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9äöüß\s_-]/g, "")
    .replace(/\s/g, "-");
}

function loadHomeAssistantGuide(lang: string): string {
  const filename = lang === "de" ? "home-assistant.de.md" : "home-assistant.md";
  const fallbackName = "home-assistant.md";
  const candidates = [
    path.join(process.cwd(), "docs", filename),
    path.join(process.cwd(), "docs", fallbackName),
  ];

  for (const filePath of candidates) {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, "utf8");
      // Strip top H1 title + relative GitHub language-switch line so /help renders cleanly
      return raw
        .replace(/^# .*\r?\n+/, "")
        .replace(/^\[English\]\(home-assistant\.md\)\s*\|\s*\[Deutsch\]\(home-assistant\.de\.md\)\r?\n+/, "");
    }
  }

  return lang === "de"
    ? "Die Home-Assistant-Anleitung (`docs/home-assistant.de.md`) wurde nicht gefunden."
    : "Home Assistant guide (`docs/home-assistant.md`) was not found.";
}

export default async function HelpPage() {
  let lang = "en";
  try {
    const appConfig = await prisma.appConfig.findUnique({ where: { id: 1 } });
    if (appConfig?.language) {
      lang = appConfig.language;
    }
  } catch {
    // Fallback to default language if DB is unavailable
  }

  const isDe = lang === "de";
  const haMarkdown = loadHomeAssistantGuide(lang);

  const tocItems = isDe
    ? [
        { href: "#setup", label: "1. Einrichtung & Einstellungen" },
        { href: "#plants", label: "2. Pflanzen anlegen" },
        { href: "#care", label: "3. Pflege, Shortcuts & Diary" },
        { href: "#backup-security", label: "4. Backup & Sicherheit" },
        { href: "#home-assistant", label: "5. Home Assistant & API" },
      ]
    : [
        { href: "#setup", label: "1. Setup & Settings" },
        { href: "#plants", label: "2. Adding Plants" },
        { href: "#care", label: "3. Daily Care, Shortcuts & Diary" },
        { href: "#backup-security", label: "4. Backup & Security" },
        { href: "#home-assistant", label: "5. Home Assistant & API" },
      ];

  return (
    <div className="max-w-4xl mx-auto pb-24 space-y-8">
      {/* Header */}
      <div className="border-b border-border-subtle pb-5">
        <div className="flex items-center gap-2.5 text-brand mb-2">
          <HelpCircle size={28} aria-hidden="true" />
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
            {isDe ? "Hilfe & Handbuch" : "Help & User Guide"}
          </h1>
        </div>
        <p className="text-sm text-text-secondary max-w-2xl">
          {isDe
            ? "Schritt-für-Schritt-Überblick in der Reihenfolge der Ersteinrichtung: von Räumen und Wetter bis zur täglichen Pflege und Home Assistant."
            : "Step-by-step overview in setup order: from rooms and weather sync to daily care workflows and Home Assistant integration."}
        </p>

        {/* Jump Chips */}
        <nav aria-label={isDe ? "Themenübersicht" : "Help sections"} className="flex flex-wrap gap-2 mt-5">
          {tocItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-1.5 rounded-xl bg-surface border border-border-hairline hover:border-brand/40 hover:bg-brand-subtle/50 text-xs font-semibold text-foreground transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      {/* 1. First Steps & Settings */}
      <section
        id="setup"
        className="scroll-mt-24 bg-surface p-6 md:p-8 rounded-2xl md:rounded-3xl card-elevation border border-border-hairline space-y-5"
      >
        <div className="flex items-center gap-2.5 text-brand">
          <Settings size={22} aria-hidden="true" />
          <h2 className="text-xl font-bold text-foreground">
            {isDe ? "1. Ersteinrichtung & Einstellungen" : "1. First-Time Setup & Settings"}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed text-text-secondary">
          <div className="p-4 rounded-xl bg-surface-subtle space-y-1.5">
            <h3 className="font-bold text-foreground">
              {isDe ? "Sprache, Titel & Räume" : "Language, Title & Rooms"}
            </h3>
            <p>
              {isDe
                ? "Starte in den Einstellungen mit deiner Sprache (Deutsch/Englisch), einem eigenen Dashboard-Titel und deinen Räumen (z. B. Wohnzimmer, Balkon, Schlafzimmer). So lassen sich Pflanzen später direkt filtern und sortieren."
                : "Start in Settings by picking your language (English/German), a custom dashboard title, and creating your rooms (e.g. Living Room, Balcony). Plants can be filtered and grouped by room afterwards."}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-surface-subtle space-y-1.5">
            <h3 className="font-bold text-foreground flex items-center gap-1.5">
              <CloudSun size={14} className="text-brand" aria-hidden="true" />
              <span>{isDe ? "Wetter-Standort (Open-Meteo)" : "Weather Location (Open-Meteo)"}</span>
            </h3>
            <p>
              {isDe
                ? "Hinterlege optional deinen Ort per Suche oder Koordinaten. Für Outdoor-Pflanzen passt PlantStack Gießintervalle automatisch an: starker Regen (> 10 mm) setzt \"Draußen (offen)\" zurück, mittlerer Regen (5–10 mm) gibt +2 Tage, Hitze (> 25 °C / > 30 °C) verkürzt Intervalle und unter 2 °C erscheint eine Frostwarnung."
                : "Optionally set your city or coordinates. For outdoor plants, PlantStack adjusts watering automatically: heavy rain (> 10 mm) resets open-air outdoor plants, moderate rain (5–10 mm) adds +2 days, heat (> 25 °C / > 30 °C) shortens intervals, and forecasts below 2 °C trigger a frost warning."}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-surface-subtle space-y-1.5 md:col-span-2">
            <h3 className="font-bold text-foreground flex items-center gap-1.5">
              <Snowflake size={14} className="text-sky-600 dark:text-sky-400" aria-hidden="true" />
              <span>{isDe ? "Saisonale Winterruhe" : "Seasonal Watering Adjustment"}</span>
            </h3>
            <p>
              {isDe
                ? "In der kühleren Jahreszeit verdunstet weniger Wasser. Über den Schieberegler (0 % bis +100 % in 25-%-Schritten) streckt PlantStack deine Gießintervalle im gewählten Zeitraum (Winter Nov.–Feb., Herbst & Winter Okt.–März oder dauerhaft) und pausiert auf Wunsch Dünge-Erinnerungen."
                : "During cooler months plants need less water. Use the slider (0% to +100% in 25% steps) to extend watering intervals during your chosen scope (Winter Nov–Feb, Extended Oct–Mar, or Always) and optionally pause fertilizer reminders."}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Adding & Managing Plants */}
      <section
        id="plants"
        className="scroll-mt-24 bg-surface p-6 md:p-8 rounded-2xl md:rounded-3xl card-elevation border border-border-hairline space-y-5"
      >
        <div className="flex items-center gap-2.5 text-brand">
          <Sprout size={22} aria-hidden="true" />
          <h2 className="text-xl font-bold text-foreground">
            {isDe ? "2. Pflanzen anlegen & verwalten" : "2. Adding & Managing Plants"}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed text-text-secondary">
          <div className="p-4 rounded-xl bg-surface-subtle space-y-1.5">
            <h3 className="font-bold text-foreground">
              {isDe ? "Botanische Suche & Katalog" : "Botanical Lookup & Offline Catalog"}
            </h3>
            <p>
              {isDe
                ? "Beim Hinzufügen (+) durchsucht PlantStack zuerst den integrierten Offline-Katalog (inkl. Haustier-Verträglichkeit) und ergänzt bei konfigurierten Open-Plantbook-Keys weitere Arten samt Richtwerten für Licht, Temperatur und Substrat."
                : "When adding a plant (+), PlantStack first checks its built-in offline houseplant catalog (including pet safety info) and optionally queries Open Plantbook for species data, light, and care defaults."}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-surface-subtle space-y-1.5">
            <h3 className="font-bold text-foreground">
              {isDe ? "Umgebung & Klassifizierung" : "Environment & Classification"}
            </h3>
            <p>
              {isDe
                ? "Wähle zwischen Drinnen, Draußen (offen) und Draußen (überdacht/Balkon). Nur \"Draußen (offen)\" berücksichtigt Regen; \"Draußen (überdacht)\" reagiert auf Hitze und Frost, aber nicht auf Regen. Über Zierpflanze vs. Nutzpflanze berechnet die Statistik dein Nutzgarten-Verhältnis."
                : "Choose Indoor, Outdoor (Open), or Outdoor (Covered / Balcony). Only Outdoor (Open) counts rainfall; Covered reacts to heat and frost while ignoring rain. Decorative vs. Edible powers your Garden Vibe statistics."}
            </p>
          </div>
        </div>
      </section>

      {/* 3. Daily Care, Shortcuts & Diary */}
      <section
        id="care"
        className="scroll-mt-24 bg-surface p-6 md:p-8 rounded-2xl md:rounded-3xl card-elevation border border-border-hairline space-y-5"
      >
        <div className="flex items-center gap-2.5 text-brand">
          <Droplet size={22} aria-hidden="true" />
          <h2 className="text-xl font-bold text-foreground">
            {isDe ? "3. Tägliche Pflege, Shortcuts & Tagebuch" : "3. Daily Care, Shortcuts & Growth Diary"}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed text-text-secondary">
          <div className="p-4 rounded-xl bg-surface-subtle space-y-1.5">
            <h3 className="font-bold text-foreground">
              {isDe ? "Dringlichkeit & Sammel-Gießen" : "Urgency Tiers & Batch Watering"}
            </h3>
            <p>
              {isDe
                ? "PlantStack sortiert fällige Pflanzen nach vorn: Überfällig (< 0 Tage), Heute fällig (0 Tage), Bald fällig (1–2 Tage) und Im Plan. Steht mindestens eine Pflanze an, erscheint oben ein schlankes Banner für \"Alle fälligen gießen\" – jeder Klick lässt sich sofort über das Toast-Banner rückgängig machen."
                : "PlantStack surfaces urgent plants first: Overdue (< 0d), Due today (0d), Due soon (1–2d), and In schedule. When plants are due, a banner lets you water all due plants at once, and every tap can be reverted immediately via the undo toast."}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-surface-subtle space-y-1.5">
            <h3 className="font-bold text-foreground flex items-center gap-1.5">
              <Clock size={14} className="text-brand" aria-hidden="true" />
              <span>{isDe ? "Schlummern (+2 Tage) & Langzeitpflege" : "Snooze (+2 Days) & Long-Term Care"}</span>
            </h3>
            <p>
              {isDe
                ? "Ist die Erde am Stichtag noch feucht, schiebt \"Schlummern (+2T)\" den Termin um zwei Tage weiter, ohne ein falsches Gieß-Event in der Historie zu speichern. Rückschnitt und Umtopfen werden getrennt von den häufigen Gieß-Logs gespeichert, damit Meilensteine nie verdrängt werden."
                : "If soil is still moist on due day, \"Snooze (+2d)\" postpones watering by two days without polluting your event history. Pruning and repotting are stored separately so long-term milestones never get buried under watering logs."}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-surface-subtle space-y-1.5 md:col-span-2">
            <h3 className="font-bold text-foreground flex items-center gap-1.5">
              <Keyboard size={14} className="text-brand" aria-hidden="true" />
              <span>{isDe ? "Schnellbedienung, Tagebuch & Archiv" : "Shortcuts, Photo Diary & Archive"}</span>
            </h3>
            <p>
              {isDe
                ? "Drücke auf dem Dashboard die Taste \"/\", um direkt zu suchen, und \"Esc\", um geöffnete Modals oder die Foto-Lightbox zu schließen. Im Detail-Modal dokumentierst du Fortschritte im Wachstums-Tagebuch (Fotos werden automatisch komprimiert und von EXIF/GPS-Daten bereinigt). Verlorene Pflanzen landen im Archiv (Geist-Icon) und lassen sich jederzeit wiederherstellen."
                : "Press \"/\" on the dashboard to jump straight to search, and \"Esc\" to close modals or the photo lightbox. Inside each plant's details modal, log visual progress in the Growth Photo Diary (uploads are compressed to WebP with EXIF/GPS stripped). Archived plants live in the Archive view and can be restored anytime."}
            </p>
          </div>
        </div>
      </section>

      {/* 4. Backup, Media & Security */}
      <section
        id="backup-security"
        className="scroll-mt-24 bg-surface p-6 md:p-8 rounded-2xl md:rounded-3xl card-elevation border border-border-hairline space-y-5"
      >
        <div className="flex items-center gap-2.5 text-brand">
          <Database size={22} aria-hidden="true" />
          <h2 className="text-xl font-bold text-foreground">
            {isDe ? "4. Backup, Medien & Sicherheit" : "4. Backup, Media & Security"}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed text-text-secondary">
          <div className="p-4 rounded-xl bg-surface-subtle space-y-1.5">
            <h3 className="font-bold text-foreground">
              {isDe ? "ZIP-Backup & Foto-Optimierung" : "ZIP Backup & Photo Optimization"}
            </h3>
            <p>
              {isDe
                ? "Unter Einstellungen → Datensicherung exportierst du deine komplette SQLite-Datenbank inklusive aller Fotos als eine ZIP-Datei (Wiederherstellung unterstützt Archive bis 150 MB). Ältere, große Bilder lassen sich dort per Klick auf max. 1400 px WebP nachoptimieren."
                : "In Settings → Backup & Restore you can export your entire SQLite database and photos as a single ZIP archive (restore supports up to 150 MB). Oversized legacy images can be bulk-optimized to max. 1400 px WebP in one click."}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-surface-subtle space-y-1.5">
            <h3 className="font-bold text-foreground flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-brand" aria-hidden="true" />
              <span>{isDe ? "Zugriffsschutz & API-Tokens" : "Access Control & API Tokens"}</span>
            </h3>
            <p>
              {isDe
                ? "Im Open LAN Mode (PLANTSTACK_API_SECRET=\"\") läuft PlantStack ohne Login im Heimnetz. Mit gesetztem PLANTSTACK_API_SECRET sind Web-UI, Bilder (/api/images/*) und Schreib-APIs geschützt. Für schreibgeschützte Widgets empfiehlt sich zusätzlich PLANTSTACK_STATUS_TOKEN."
                : "In Open LAN Mode (PLANTSTACK_API_SECRET=\"\") access is frictionless on your private network. Setting PLANTSTACK_API_SECRET protects the UI, media (/api/images/*), and write APIs. Add PLANTSTACK_STATUS_TOKEN for a dedicated read-only status widget token."}
            </p>
          </div>
        </div>
      </section>

      {/* 5. Home Assistant & Smart Home Guide (Single Source of Truth from docs/home-assistant*.md) */}
      <section
        id="home-assistant"
        className="scroll-mt-24 bg-surface p-6 md:p-8 rounded-2xl md:rounded-3xl card-elevation border border-border-hairline"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-border-hairline">
          <div className="flex items-center gap-2.5 text-brand">
            <Home size={22} aria-hidden="true" />
            <h2 className="text-xl font-bold text-foreground">
              {isDe ? "5. Home Assistant & Smart Home" : "5. Home Assistant & Smart Home"}
            </h2>
          </div>
          <Link
            href="/settings"
            className="text-xs font-semibold text-brand hover:underline"
          >
            {isDe ? "Pflanzen-IDs in den Einstellungen öffnen →" : "Open Plant IDs in Settings →"}
          </Link>
        </div>

        <div className="prose dark:prose-invert prose-brand max-w-none prose-p:text-[15px] prose-li:text-[15px] md:prose-sm prose-pre:bg-surface-subtle prose-pre:text-foreground prose-pre:border prose-pre:border-border-hairline">
          <Markdown
            components={{
              h2: ({ children, ...props }) => {
                const id = slugifyHeading(extractPlainText(children));
                return (
                  <h2 id={id} className="scroll-mt-24" {...props}>
                    {children}
                  </h2>
                );
              },
              h3: ({ children, ...props }) => {
                const id = slugifyHeading(extractPlainText(children));
                return (
                  <h3 id={id} className="scroll-mt-24" {...props}>
                    {children}
                  </h3>
                );
              },
            }}
          >
            {haMarkdown}
          </Markdown>
        </div>
      </section>

      <div className="text-center pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-surface-foreground/60 hover:text-brand underline font-medium transition-colors text-sm"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          <span>{t("backToDashboard", lang)}</span>
        </Link>
      </div>
    </div>
  );
}
