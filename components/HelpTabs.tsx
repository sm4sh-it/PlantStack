"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  HelpCircle,
  Settings,
  Droplet,
  Database,
  Home,
  ArrowLeft,
  CloudSun,
  Snowflake,
  Keyboard,
  ShieldCheck,
  Clock,
  Sprout,
  Camera,
  Ghost,
  KeyRound,
  ArrowRight,
} from "lucide-react";

type TabId = "setup" | "care" | "backup" | "home-assistant";

type HelpTabsProps = {
  lang: string;
  backLabel: string;
  homeAssistantContent: React.ReactNode;
};

const HASH_TO_TAB: Record<string, TabId> = {
  setup: "setup",
  plants: "setup",
  care: "care",
  "backup-security": "backup",
  backup: "backup",
  "home-assistant": "home-assistant",
};

const TAB_HASHES: Record<TabId, string> = {
  setup: "setup",
  care: "care",
  backup: "backup-security",
  "home-assistant": "home-assistant",
};

export default function HelpTabs({
  lang,
  backLabel,
  homeAssistantContent,
}: HelpTabsProps) {
  const isDe = lang === "de";
  const [activeTab, setActiveTab] = useState<TabId>("setup");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const tabs: Array<{ id: TabId; label: string; icon: React.ReactNode }> = [
    {
      id: "setup",
      label: isDe ? "Einrichtung & Pflanzen" : "Setup & Plants",
      icon: <Settings size={17} aria-hidden="true" />,
    },
    {
      id: "care",
      label: isDe ? "Alltag & Pflege" : "Daily Care & Diary",
      icon: <Droplet size={17} aria-hidden="true" />,
    },
    {
      id: "backup",
      label: isDe ? "Backup & Sicherheit" : "Backup & Security",
      icon: <Database size={17} aria-hidden="true" />,
    },
    {
      id: "home-assistant",
      label: isDe ? "Home Assistant & API" : "Home Assistant & API",
      icon: <Home size={17} aria-hidden="true" />,
    },
  ];

  useEffect(() => {
    const syncFromLocation = () => {
      const params = new URLSearchParams(window.location.search);
      const queryTab = params.get("tab");
      if (queryTab && HASH_TO_TAB[queryTab]) {
        setActiveTab(HASH_TO_TAB[queryTab]);
        return;
      }

      const rawHash = window.location.hash.replace(/^#/, "");
      if (!rawHash) return;

      const mapped = HASH_TO_TAB[rawHash];
      if (mapped) {
        setActiveTab(mapped);
        requestAnimationFrame(() => {
          const target = document.getElementById(rawHash);
          target?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
        return;
      }

      // Any sub-heading hash (e.g. from the embedded Home Assistant TOC) belongs to the HA tab
      setActiveTab("home-assistant");
      requestAnimationFrame(() => {
        const target = document.getElementById(rawHash);
        target?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    };

    syncFromLocation();
    window.addEventListener("hashchange", syncFromLocation);
    return () => window.removeEventListener("hashchange", syncFromLocation);
  }, []);

  const handleSelectTab = (tabId: TabId) => {
    setActiveTab(tabId);
    const hash = TAB_HASHES[tabId];
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${hash}`);
    }
  };

  const handleTabKeyDown = (e: React.KeyboardEvent, index: number) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    else if (e.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") nextIndex = 0;
    else if (e.key === "End") nextIndex = tabs.length - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      const nextTab = tabs[nextIndex];
      handleSelectTab(nextTab.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="pb-24 space-y-6 sm:space-y-8">
      {/* Header & Tab Navigation */}
      <header className="space-y-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5 text-brand">
            <HelpCircle size={28} aria-hidden="true" />
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              {isDe ? "Hilfe & Handbuch" : "Help & User Guide"}
            </h1>
          </div>
          <p className="text-[15px] sm:text-base text-text-secondary max-w-3xl leading-relaxed">
            {isDe
              ? "Alles Wichtige rund um Ersteinrichtung, tägliche Pflege, Datensicherung und Smart-Home-Anbindung, kompakt nach Themen geordnet."
              : "Everything you need for first-time setup, daily care routines, backups, and smart home integration, organized by topic."}
          </p>
        </div>

        {/* Accessible Tabs */}
        <div
          role="tablist"
          aria-label={isDe ? "Hilfebereiche" : "Help topics"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap gap-2 bg-surface-subtle p-1.5 rounded-2xl border border-border-hairline"
        >
          {tabs.map((tab, index) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`help-tab-${tab.id}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`help-panel-${tab.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => handleSelectTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center sm:justify-start gap-2 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                  isSelected
                    ? "bg-brand text-text-onBrand shadow-xs font-bold"
                    : "text-text-secondary hover:text-foreground hover:bg-surface/70"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* TAB 1: Setup & Plants */}
      <div
        id="help-panel-setup"
        role="tabpanel"
        aria-labelledby="help-tab-setup"
        hidden={activeTab !== "setup"}
        className="space-y-6"
      >
        {activeTab === "setup" && (
          <>
            {/* Editorial Setup Steps */}
            <section
              id="setup"
              className="scroll-mt-24 bg-surface p-6 sm:p-8 rounded-2xl md:rounded-3xl card-elevation border border-border-hairline"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-border-hairline">
                <div className="flex items-center gap-2.5 text-brand">
                  <Settings size={22} aria-hidden="true" />
                  <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                    {isDe ? "Ersteinrichtung in den Einstellungen" : "First-Time Setup in Settings"}
                  </h2>
                </div>
                <Link
                  href="/settings"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-lg bg-brand-subtle text-brand font-semibold text-sm hover:bg-brand hover:text-text-onBrand transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <span>{isDe ? "Einstellungen öffnen" : "Open Settings"}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>

              <div className="divide-y divide-border-hairline">
                <div className="py-5 flex gap-4 items-start">
                  <span className="w-8 h-8 rounded-lg bg-brand-subtle text-brand font-bold text-sm flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <div className="space-y-1.5 max-w-3xl">
                    <h3 className="text-base sm:text-lg font-bold text-foreground">
                      {isDe ? "Sprache, Titel & Räume" : "Language, Title & Rooms"}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-text-secondary">
                      {isDe
                        ? "Stelle zuerst deine Sprache (Deutsch oder Englisch) sowie einen eigenen Dashboard-Titel ein. Ein Standard-Raum (Wohnzimmer) existiert automatisch; eigene Räume wie Balkon, Schlafzimmer oder Büro helfen dir später beim schnellen Filtern und Gruppieren."
                        : "Pick your language (English or German) and a custom dashboard title first. A default room (Living Room) is created automatically, while adding your own rooms like Balcony, Bedroom, or Office makes filtering and grouping straightforward later."}
                    </p>
                  </div>
                </div>

                <div className="py-5 flex gap-4 items-start">
                  <span className="w-8 h-8 rounded-lg bg-care-water-bg text-care-water font-bold text-sm flex items-center justify-center shrink-0 mt-0.5">
                    <CloudSun size={17} aria-hidden="true" />
                  </span>
                  <div className="space-y-1.5 max-w-3xl">
                    <h3 className="text-base sm:text-lg font-bold text-foreground">
                      {isDe ? "Wetter-Standort (Open-Meteo, optional)" : "Weather Location (Open-Meteo, optional)"}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-text-secondary">
                      {isDe
                        ? "Hinterlege deinen Ort per Suche oder manuell über Koordinaten. Bei starkem Regen (> 10 mm) setzt PlantStack Pflanzen im offenen Außenbereich automatisch zurück, mittlerer Regen (5 bis 10 mm) gibt +2 Tage Aufschub, Hitze (> 25 °C / > 30 °C) verkürzt Intervalle und unter 2 °C erscheint eine Frostwarnung."
                        : "Set your city via search or enter coordinates manually. Heavy rain (> 10 mm) resets open-air outdoor plants automatically, moderate rain (5 to 10 mm) adds +2 days, heat (> 25 °C / > 30 °C) shortens intervals, and forecasts below 2 °C show a frost warning."}
                    </p>
                  </div>
                </div>

                <div className="pt-5 flex gap-4 items-start">
                  <span className="w-8 h-8 rounded-lg bg-surface-subtle text-sky-600 dark:text-sky-400 font-bold text-sm flex items-center justify-center shrink-0 mt-0.5">
                    <Snowflake size={17} aria-hidden="true" />
                  </span>
                  <div className="space-y-1.5 max-w-3xl">
                    <h3 className="text-base sm:text-lg font-bold text-foreground">
                      {isDe ? "Saisonale Winterruhe (optional)" : "Seasonal Watering Adjustment (optional)"}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-text-secondary">
                      {isDe
                        ? "In der kühleren Jahreszeit verbrauchen viele Pflanzen deutlich weniger Wasser. Über die 5 Prozent-Buttons (0 % bis +100 % in 25-%-Schritten) streckt PlantStack deine Gießintervalle im gewünschten Zeitraum (Winter Nov. bis Feb., Erweitert Okt. bis März oder Dauerhaft) und pausiert auf Wunsch Dünge-Erinnerungen."
                        : "During cooler months plants need noticeably less water. Pick one of the 5 step buttons (0% to +100% in 25% steps) to extend watering intervals across your chosen window (Winter Nov to Feb, Extended Oct to Mar, or Always) and optionally pause fertilizer reminders."}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Adding Plants & Placement Comparison */}
            <section
              id="plants"
              className="scroll-mt-24 bg-surface p-6 sm:p-8 rounded-2xl md:rounded-3xl card-elevation border border-border-hairline space-y-6"
            >
              <div className="flex items-center gap-2.5 text-brand">
                <Sprout size={22} aria-hidden="true" />
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  {isDe ? "Pflanzen anlegen & einordnen" : "Adding & Classifying Plants"}
                </h2>
              </div>

              <div className="space-y-2 max-w-3xl">
                <h3 className="text-base sm:text-lg font-bold text-foreground">
                  {isDe ? "Offline-Katalog, Open Plantbook & Klima-Details" : "Offline Catalog, Open Plantbook & Climate Details"}
                </h3>
                <p className="text-[15px] leading-relaxed text-text-secondary">
                  {isDe
                    ? "Beim Hinzufügen über + durchsucht PlantStack zuerst den integrierten Offline-Katalog inklusive Pflegewerten und Haustier-Verträglichkeit. Sind Open-Plantbook-Keys in der .env konfiguriert, kommen weitere Arten hinzu. Im aufklappbaren Panel für Licht-, Klima- und Pflegedetails ergänzt du bei Bedarf Lichtstufe, Temperaturbereich, Luftfeuchte und Gießnotizen."
                    : "When adding via +, PlantStack searches its built-in offline catalog (including care defaults and pet-safety notes) first and queries Open Plantbook if configured in .env. Use the collapsible Light, Climate & Care panel whenever you want to fine-tune light tiers, temperature ranges, humidity, or watering notes."}
                </p>
              </div>

              {/* Placement comparison strip */}
              <div className="space-y-3">
                <h3 className="text-base sm:text-lg font-bold text-foreground">
                  {isDe ? "Wie wirken die drei Umgebungs-Modi?" : "How the three placement modes behave"}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                  <div className="p-4 sm:p-5 rounded-xl bg-surface-subtle space-y-1.5">
                    <p className="font-bold text-base text-foreground">
                      {isDe ? "Drinnen" : "Indoor"}
                    </p>
                    <p className="text-[15px] leading-relaxed text-text-secondary">
                      {isDe
                        ? "Orientiert sich an deinen festen Intervallen und optional der saisonalen Winterruhe. Wetterdaten greifen hier nicht ein."
                        : "Follows your fixed intervals and optional seasonal winter adjustment without reacting to outdoor weather."}
                    </p>
                  </div>

                  <div className="p-4 sm:p-5 rounded-xl bg-surface-subtle space-y-1.5">
                    <p className="font-bold text-base text-foreground">
                      {isDe ? "Draußen (überdacht)" : "Outdoor (Covered)"}
                    </p>
                    <p className="text-[15px] leading-relaxed text-text-secondary">
                      {isDe
                        ? "Ideal für Balkon oder Loggia: berücksichtigt Hitze und Frostwarnungen, ignoriert aber Niederschlag."
                        : "Built for balconies or covered patios: reacts to heat and frost warnings while ignoring rainfall."}
                    </p>
                  </div>

                  <div className="p-4 sm:p-5 rounded-xl bg-surface-subtle space-y-1.5">
                    <p className="font-bold text-base text-foreground">
                      {isDe ? "Draußen (offen)" : "Outdoor (Open Air)"}
                    </p>
                    <p className="text-[15px] leading-relaxed text-text-secondary">
                      {isDe
                        ? "Berücksichtigt Regen, Hitze und Frost automatisch. Über Zier- vs. Nutzpflanze berechnet die Statistik zudem dein Nutzgarten-Verhältnis."
                        : "Reacts to rainfall, heat, and frost automatically. Decorative vs. Edible also powers your Garden Vibe ratio in Statistics."}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </div>

      {/* TAB 2: Daily Care, Shortcuts & Diary */}
      <div
        id="help-panel-care"
        role="tabpanel"
        aria-labelledby="help-tab-care"
        hidden={activeTab !== "care"}
        className="space-y-6"
      >
        {activeTab === "care" && (
          <>
            <section
              id="care"
              className="scroll-mt-24 bg-surface p-6 sm:p-8 rounded-2xl md:rounded-3xl card-elevation border border-border-hairline divide-y divide-border-hairline"
            >
              <div className="pb-5 flex items-center gap-2.5 text-brand">
                <Droplet size={22} aria-hidden="true" />
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  {isDe ? "Tägliche Pflege & Verlauf" : "Daily Care & History"}
                </h2>
              </div>

              <div className="py-5 space-y-1.5 max-w-3xl">
                <h3 className="text-base sm:text-lg font-bold text-foreground">
                  {isDe ? "Dringlichkeitsstufen & Sammel-Gießen" : "Urgency Tiers & Batch Watering"}
                </h3>
                <p className="text-[15px] leading-relaxed text-text-secondary">
                  {isDe
                    ? "PlantStack sortiert fällige Pflanzen nach vorn: Überfällig (< 0 Tage), Heute fällig (0 Tage), Bald fällig (1 bis 2 Tage) und Im Plan. Steht mindestens eine Pflanze an, erscheint oben ein schlankes Banner für Alle fälligen gießen. Jede Pflegeaktion lässt sich direkt über das Toast-Banner rückgängig machen."
                    : "PlantStack surfaces urgent plants first: Overdue (< 0d), Due today (0d), Due soon (1 to 2d), and In schedule. Whenever plants need water, a banner lets you water all due plants at once, and every action can be reverted immediately via the undo toast."}
                </p>
              </div>

              <div className="py-5 flex gap-3.5 items-start max-w-3xl">
                <Clock size={20} className="text-brand shrink-0 mt-1" aria-hidden="true" />
                <div className="space-y-1.5">
                  <h3 className="text-base sm:text-lg font-bold text-foreground">
                    {isDe ? "Schlummern (+2 Tage) & Langzeitpflege" : "Snooze (+2 Days) & Long-Term Milestones"}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-text-secondary">
                    {isDe
                      ? "Ist die Erde am Stichtag noch feucht, schiebt +2T den Gießtermin um zwei Tage weiter, ohne ein falsches Gieß-Event in der Historie anzulegen. Rückschnitt und Umtopfen werden im Detail-Modal getrennt erfasst, damit langfristige Meilensteine nie unter häufigen Gieß-Logs untergehen."
                      : "If soil is still moist on due day, +2d postpones watering by two days without writing a false watering event into your log. Pruning and repotting are tracked separately inside the details modal so long-term milestones never get buried under watering entries."}
                  </p>
                </div>
              </div>

              <div className="pt-5 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex gap-3.5 items-start">
                  <Camera size={20} className="text-brand shrink-0 mt-1" aria-hidden="true" />
                  <div className="space-y-1.5">
                    <h3 className="text-base sm:text-lg font-bold text-foreground">
                      {isDe ? "Wachstums-Fototagebuch" : "Growth Photo Diary"}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-text-secondary">
                      {isDe
                        ? "Im Detail-Modal dokumentierst du Entwicklungen als Fotostrip mit Notiz. Uploads werden automatisch zu WebP komprimiert und von EXIF-/GPS-Daten bereinigt."
                        : "Inside each plant's details modal, record visual progress as a photo strip with notes. Uploads are compressed to WebP and stripped of EXIF and GPS metadata automatically."}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3.5 items-start">
                  <Ghost size={20} className="text-brand shrink-0 mt-1" aria-hidden="true" />
                  <div className="space-y-1.5">
                    <h3 className="text-base sm:text-lg font-bold text-foreground">
                      {isDe ? "Archiv & Wiederbeleben" : "Archive & Revive"}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-text-secondary">
                      {isDe
                        ? "Eingegangene oder abgegebene Pflanzen verschwinden beim Archivieren nicht sofort: Im Archiv (Geist-Icon) kannst du sie jederzeit wiederherstellen oder endgültig kompostieren."
                        : "Archiving removes a plant from the active dashboard without losing its history. In the Archive view (ghost icon), you can revive it or compost it permanently anytime."}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Keyboard & View Controls */}
            <section className="bg-surface p-6 sm:p-8 rounded-2xl md:rounded-3xl card-elevation border border-border-hairline space-y-5">
              <div className="flex items-center gap-2.5 text-brand">
                <Keyboard size={22} aria-hidden="true" />
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  {isDe ? "Tastenkürzel & Ansichten" : "Shortcuts & Dashboard Views"}
                </h2>
              </div>

              <dl className="divide-y divide-border-hairline text-[15px]">
                <div className="py-3.5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
                  <dt className="sm:w-44 shrink-0">
                    <kbd className="inline-flex items-center justify-center min-w-[32px] px-2.5 py-1 rounded-md bg-surface-subtle border border-border-strong font-mono text-sm font-bold text-foreground">
                      /
                    </kbd>
                  </dt>
                  <dd className="text-text-secondary leading-relaxed">
                    {isDe
                      ? "Springt auf dem Dashboard direkt ins Suchfeld für Pflanzen und Räume."
                      : "Focuses the dashboard search input for plants and rooms right away."}
                  </dd>
                </div>

                <div className="py-3.5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
                  <dt className="sm:w-44 shrink-0">
                    <kbd className="inline-flex items-center justify-center min-w-[44px] px-2.5 py-1 rounded-md bg-surface-subtle border border-border-strong font-mono text-sm font-bold text-foreground">
                      Esc
                    </kbd>
                  </dt>
                  <dd className="text-text-secondary leading-relaxed">
                    {isDe
                      ? "Schließt zuerst geöffnete Foto-Lightboxen oder Dropdowns und danach aktive Modale."
                      : "Closes open photo lightboxes or dropdowns first, then active modals."}
                  </dd>
                </div>

                <div className="pt-3.5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
                  <dt className="sm:w-44 shrink-0 font-semibold text-foreground">
                    {isDe ? "Kachel / Liste & Sortierung" : "Grid / List & Sorting"}
                  </dt>
                  <dd className="text-text-secondary leading-relaxed">
                    {isDe
                      ? "Zwischen Kachel-Raster und kompakter Listenansicht umschalten (wird lokal im Browser gespeichert) sowie nach Zeitstrahl, Räumen oder A-Z / Z-A sortieren."
                      : "Switch between card grid and compact list rows (saved per browser) and sort by timeline urgency, rooms, or bidirectional A-Z / Z-A."}
                  </dd>
                </div>
              </dl>
            </section>
          </>
        )}
      </div>

      {/* TAB 3: Backup & Security */}
      <div
        id="help-panel-backup"
        role="tabpanel"
        aria-labelledby="help-tab-backup"
        hidden={activeTab !== "backup"}
        className="space-y-6"
      >
        {activeTab === "backup" && (
          <>
            <section
              id="backup-security"
              className="scroll-mt-24 bg-surface p-6 sm:p-8 rounded-2xl md:rounded-3xl card-elevation border border-border-hairline space-y-5"
            >
              <div className="flex items-center gap-2.5 text-brand">
                <Database size={22} aria-hidden="true" />
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  {isDe ? "ZIP-Backup & Medien-Optimierung" : "ZIP Backup & Media Optimization"}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="p-5 rounded-xl bg-surface-subtle space-y-2">
                  <h3 className="text-base sm:text-lg font-bold text-foreground">
                    {isDe ? "Komplette Sicherung als ZIP" : "Full ZIP Export & Restore"}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-text-secondary">
                    {isDe
                      ? "Unter Einstellungen, Datensicherung exportierst du deine komplette SQLite-Datenbank inklusive aller Pflanzen- und Tagebuchfotos als eine ZIP-Datei. Die Wiederherstellung prüft Archive vor dem Entpacken und unterstützt Backups bis 150 MB."
                      : "Under Settings, Backup & Restore you can export your entire SQLite database and all plant or diary photos as a single ZIP file. Restore pre-validates archive entries and supports files up to 150 MB."}
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-surface-subtle space-y-2">
                  <h3 className="text-base sm:text-lg font-bold text-foreground">
                    {isDe ? "Automatische WebP-Kompression" : "Automatic WebP Compression"}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-text-secondary">
                    {isDe
                      ? "Neue Fotos werden schon im Browser verkleinert und serverseitig als max. 1400 px WebP ohne EXIF-/GPS-Daten gespeichert. Ältere Bestandsfotos lassen sich in den Einstellungen mit einem Klick nachoptimieren."
                      : "New uploads are resized client-side and stored as max. 1400 px WebP without EXIF or GPS metadata. Oversized legacy uploads can be bulk-optimized in one click from Settings."}
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-surface p-6 sm:p-8 rounded-2xl md:rounded-3xl card-elevation border border-border-hairline divide-y divide-border-hairline">
              <div className="pb-5 flex items-center gap-2.5 text-brand">
                <ShieldCheck size={22} aria-hidden="true" />
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  {isDe ? "Zugriffsschutz & API-Tokens" : "Access Control & API Tokens"}
                </h2>
              </div>

              <div className="py-5 space-y-1.5 max-w-3xl">
                <h3 className="text-base sm:text-lg font-bold text-foreground">
                  {isDe ? "Open LAN Mode (Standard ohne Passwort)" : "Open LAN Mode (Default without password)"}
                </h3>
                <p className="text-[15px] leading-relaxed text-text-secondary">
                  {isDe
                    ? "Bleibt PLANTSTACK_API_SECRET leer, läuft PlantStack ohne Login-Schranke im privaten Heimnetz. Ideal, wenn die Instanz nur lokal oder per VPN erreichbar ist."
                    : "When PLANTSTACK_API_SECRET is left empty, PlantStack runs without a login screen on your private LAN. Ideal when your instance is only reachable locally or via VPN."}
                </p>
              </div>

              <div className="py-5 flex gap-3.5 items-start max-w-3xl">
                <KeyRound size={20} className="text-brand shrink-0 mt-1" aria-hidden="true" />
                <div className="space-y-1.5">
                  <h3 className="text-base sm:text-lg font-bold text-foreground">
                    {isDe ? "Geschützter Betrieb mit PLANTSTACK_API_SECRET" : "Protected Mode with PLANTSTACK_API_SECRET"}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-text-secondary">
                    {isDe
                      ? "Mit gesetztem PLANTSTACK_API_SECRET sind Web-Oberfläche, Bilder (/api/images/*) und Schreib-APIs geschützt. Hinter einem HTTPS-Reverse-Proxy (Nginx, Caddy, Traefik) solltest du zusätzlich PLANTSTACK_TRUST_PROXY=true und PLANTSTACK_PUBLIC_ORIGIN setzen."
                      : "Setting PLANTSTACK_API_SECRET protects the UI, uploaded images (/api/images/*), and write APIs. Behind an HTTPS reverse proxy (Nginx, Caddy, Traefik), also configure PLANTSTACK_TRUST_PROXY=true and PLANTSTACK_PUBLIC_ORIGIN."}
                  </p>
                </div>
              </div>

              <div className="pt-5 space-y-1.5 max-w-3xl">
                <h3 className="text-base sm:text-lg font-bold text-foreground">
                  {isDe ? "Separater Lese-Token (PLANTSTACK_STATUS_TOKEN)" : "Dedicated Read-Only Token (PLANTSTACK_STATUS_TOKEN)"}
                </h3>
                <p className="text-[15px] leading-relaxed text-text-secondary">
                  {isDe
                    ? "Für Status-Widgets, MagicMirror oder schreibgeschützte Abfragen empfiehlt sich ein eigener PLANTSTACK_STATUS_TOKEN, der streng auf GET /api/plants/status beschränkt bleibt."
                    : "For status widgets, MagicMirror, or read-only dashboards, configure PLANTSTACK_STATUS_TOKEN, which is strictly scoped to GET /api/plants/status."}
                </p>
              </div>
            </section>
          </>
        )}
      </div>

      {/* TAB 4: Home Assistant & API */}
      <div
        id="help-panel-home-assistant"
        role="tabpanel"
        aria-labelledby="help-tab-home-assistant"
        hidden={activeTab !== "home-assistant"}
      >
        {activeTab === "home-assistant" && (
          <section
            id="home-assistant"
            className="scroll-mt-24 bg-surface p-6 sm:p-8 rounded-2xl md:rounded-3xl card-elevation border border-border-hairline"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-border-hairline">
              <div className="flex items-center gap-2.5 text-brand">
                <Home size={22} aria-hidden="true" />
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  {isDe ? "Home Assistant & Smart Home" : "Home Assistant & Smart Home"}
                </h2>
              </div>
              <Link
                href="/settings"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-lg bg-brand-subtle text-brand font-semibold text-sm hover:bg-brand hover:text-text-onBrand transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <span>{isDe ? "Pflanzen-IDs in den Einstellungen öffnen" : "Open Plant IDs in Settings"}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="prose dark:prose-invert prose-brand max-w-4xl prose-base prose-p:text-[15px] prose-li:text-[15px] prose-p:leading-relaxed prose-li:leading-relaxed prose-pre:bg-surface-subtle prose-pre:text-foreground prose-pre:border prose-pre:border-border-hairline">
              {homeAssistantContent}
            </div>
          </section>
        )}
      </div>

      <div className="text-center pt-2">
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-lg text-text-secondary hover:text-brand underline font-medium transition-colors text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          <span>{backLabel}</span>
        </Link>
      </div>
    </div>
  );
}
