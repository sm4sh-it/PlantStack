"use client";

import { useEffect, useState, useMemo, useRef } from "react";
import Link from "next/link";
import PlantCard from "@/components/PlantCard";
import PlantRow from "@/components/PlantRow";
import PlantForm from "@/components/PlantForm";
import PlantDetailsModal from "@/components/PlantDetailsModal";
import ConfirmModal from "@/components/ConfirmModal";
import { Plus, Search, X, Droplets, LayoutGrid, List, Clock, Map as MapIcon, ArrowDownAZ, ArrowDownZA, Sprout, Ghost } from "lucide-react";
import { Plant, Location } from "@prisma/client";
import { t } from "@/lib/i18n";

type PlantWithLocation = Plant & { location?: Location };

const isIndoorPlant = (p: PlantWithLocation) =>
  p.placement === "Drinnen" && p.locationType !== "OUTDOOR";

const isOutdoorPlant = (p: PlantWithLocation) =>
  p.placement === "Draußen" || p.placement === "Balkon" || p.locationType === "OUTDOOR";

function getRandomPlantQuote(plantCount: number, lang: string, hasPlantHistory: boolean = false): string {
  const quotesDe = {
    empty: ["Hier ist es noch ganz schön kahl. Zeit für etwas Grün!", "Warte auf den ersten Sprössling..."],
    returningEmpty: ["Auf der Fensterbank ist wieder Platz.", "Alle Töpfe sind gerade frei."],
    one: ["Juhu, du hast deine erste Pflanze hinzugefügt!", "Aller Anfang ist grün."],
    two: ["Ein Pflanzenpaar, wie schön!", "Zwei Pflanzen sind besser als eine."],
    few: ["Der Dschungel wächst und gedeiht!", "So langsam brauchst du eine Machete."],
    many: ["Wow, so viel Grün!", "Du hast den 'Urban Jungle' Modus freigeschaltet."],
    pro: ["Willkommen im privaten Botanischen Garten!", "Haben deine Pflanzen noch Platz für dich?"],
    botanist: ["Vielleicht kündigen und Vollzeit-Botaniker werden?", "Amazonas-Feeling pur."]
  };
  const quotesEn = {
    empty: ["It's a bit bare here. Time for some green!", "Waiting for the first sprout..."],
    returningEmpty: ["There is open space on the windowsill again.", "All pots are currently vacant."],
    one: ["Yay, you added your first plant!", "Every jungle starts with a single leaf."],
    two: ["A plant pair, how lovely!", "Two plants are better than one."],
    few: ["The jungle is growing and thriving!", "You're going to need a machete soon."],
    many: ["Wow, so much green!", "You unlocked 'Urban Jungle' mode."],
    pro: ["Welcome to your private botanical garden!", "Do your plants still leave room for you?"],
    botanist: ["Maybe quit your job and become a full-time botanist?", "Pure Amazon feeling."]
  };
  
  const q = lang === 'de' ? quotesDe : quotesEn;
  const getRandom = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];

  if (plantCount === 0) return getRandom(hasPlantHistory ? q.returningEmpty : q.empty);
  if (plantCount === 1) return getRandom(q.one);
  if (plantCount === 2) return getRandom(q.two);
  if (plantCount <= 10) return getRandom(q.few);
  if (plantCount <= 20) return getRandom(q.many);
  if (plantCount <= 49) return getRandom(q.pro);
  return getRandom(q.botanist);
}

export default function Dashboard() {
  const [plants, setPlants] = useState<PlantWithLocation[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingPlant, setEditingPlant] = useState<PlantWithLocation | null>(null);
  const [detailsPlant, setDetailsPlant] = useState<PlantWithLocation | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [sortMode, setSortMode] = useState<"interval" | "location" | "alphabetical">("interval");
  const [alphaDir, setAlphaDir] = useState<"asc" | "desc">("asc");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  
  const [searchQuery, setSearchQuery] = useState("");
  const [filterMode, setFilterMode] = useState<"all" | "due" | "indoor" | "outdoor">("all");
  const [batchWatering, setBatchWatering] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Confirm Modal state
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    title: string;
    description: string;
    confirmText?: string;
    cancelText?: string;
    isDestructive?: boolean;
    variant?: "destructive" | "warning" | "info" | "success" | "water";
    onConfirm: () => void;
  } | null>(null);

  // Undo Toast state
  type ToastData = {
    message: string;
    plantId?: string;
    previousData?: any;
  };
  const [toast, setToast] = useState<ToastData | null>(null);
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  const [lang, setLang] = useState("en");
  const [gridCols, setGridCols] = useState(4);
  const [customTitle, setCustomTitle] = useState("");
  const [hasPlantHistory, setHasPlantHistory] = useState(false);
  const [archivedCount, setArchivedCount] = useState(0);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [plantsRes, configRes] = await Promise.all([
        fetch("/api/plants"),
        fetch("/api/settings")
      ]);
      const pData = await plantsRes.json();
      const cData = await configRes.json();
      
      setPlants(pData);
      setDetailsPlant((prev) => {
        if (!prev) return null;
        return pData.find((p: PlantWithLocation) => p.id === prev.id) || null;
      });
      if (cData) {
        if (cData.language) setLang(cData.language);
        if (cData.gridColumns) setGridCols(cData.gridColumns);
        if (cData.dashboardTitle) setCustomTitle(cData.dashboardTitle);
        if (typeof cData.hasPlantHistory === "boolean") {
          setHasPlantHistory(cData.hasPlantHistory);
        }
        if (typeof cData.archivedCount === "number") {
          setArchivedCount(cData.archivedCount);
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();

    // Mobile FAB & global event integration
    const handleOpenForm = () => {
      setEditingPlant(null);
      setShowForm(true);
    };
    window.addEventListener("open-plant-form", handleOpenForm);

    if (typeof window !== "undefined") {
      const savedView = localStorage.getItem("plantstack-view-mode");
      if (savedView === "grid" || savedView === "list") {
        setViewMode(savedView);
      }

      const params = new URLSearchParams(window.location.search);
      if (params.get("action") === "new") {
        setEditingPlant(null);
        setShowForm(true);
        window.history.replaceState({}, "", window.location.pathname);
      }
    }

    return () => {
      window.removeEventListener("open-plant-form", handleOpenForm);
    };
  }, []);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "/" || showForm || detailsPlant || confirmModal) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      e.preventDefault();
      searchInputRef.current?.focus();
    };
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [showForm, detailsPlant, confirmModal]);

  const handleViewModeChange = (mode: "grid" | "list") => {
    setViewMode(mode);
    if (typeof window !== "undefined") {
      localStorage.setItem("plantstack-view-mode", mode);
    }
  };

  const showToast = (message: string, plantId?: string, previousData?: any) => {
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    setToast({ message, plantId, previousData });
    toastTimeoutRef.current = setTimeout(() => {
      setToast(null);
    }, 6000);
  };

  const handleUndo = async () => {
    if (!toast?.plantId || !toast?.previousData) return;
    try {
      await fetch(`/api/plants/${toast.plantId}/action`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "revert",
          previousData: toast.previousData,
        }),
      });
      setToast({ message: t('undone', lang) });
      setTimeout(() => setToast(null), 2500);
      fetchData();
    } catch (e) {
      console.error("Undo failed", e);
    }
  };

  const handleAction = async (plantId: string, action: string) => {
    const targetPlant = plants.find(p => p.id === plantId);
    const prevData = targetPlant ? {
      lastWatered: targetPlant.lastWatered,
      lastFertilized: targetPlant.lastFertilized,
      lastBug: targetPlant.lastBug,
      lastFungus: targetPlant.lastFungus,
      lastPruned: targetPlant.lastPruned,
      lastRepotted: targetPlant.lastRepotted,
      wateredCount: targetPlant.wateredCount,
    } : undefined;

    try {
      await fetch(`/api/plants/${plantId}/action`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });

      if (action === "snooze") {
        showToast(t('snoozeSuccess', lang), plantId, prevData);
      } else if (action === "water") {
        showToast(`${targetPlant?.name || "Plant"} ${t('plantMarkedWatered', lang)}`, plantId, prevData);
      } else if (action === "prune") {
        showToast(`${targetPlant?.name || "Plant"} ${t('plantMarkedPruned', lang)}`, plantId, prevData);
      } else if (action === "repot") {
        showToast(`${targetPlant?.name || "Plant"} ${t('plantMarkedRepotted', lang)}`, plantId, prevData);
      } else {
        showToast(`${targetPlant?.name || "Plant"} updated`, plantId, prevData);
      }

      fetchData();
    } catch (e) {
      console.error("Action failed", e);
    }
  };

  const handleBatchWater = () => {
    const dueWaterPlants = plants.filter(p => {
      const now = new Date();
      const addD = (d: Date, i: number) => { const r = new Date(d); r.setDate(r.getDate() + i); return r; };
      return addD(new Date(p.lastWatered), p.waterInterval) <= now;
    });

    if (dueWaterPlants.length === 0) return;
    const confirmMsg = (t('waterAllDueConfirm', lang) || "Mark all {n} due plants as watered?")
      .replace('{n}', dueWaterPlants.length.toString());

    setConfirmModal({
      isOpen: true,
      title: lang === 'de' ? "Alle fälligen Pflanzen gießen?" : "Water all due plants?",
      description: confirmMsg,
      confirmText: lang === 'de' ? "Jetzt gießen" : "Water now",
      cancelText: lang === 'de' ? "Abbrechen" : "Cancel",
      variant: "water",
      onConfirm: async () => {
        setConfirmModal(null);
        setBatchWatering(true);
        try {
          await fetch("/api/plants/batch-action", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              plantIds: dueWaterPlants.map(p => p.id),
              action: "water",
            }),
          });
          showToast(`${dueWaterPlants.length} ${t('plantMarkedWatered', lang)}`);
          fetchData();
        } catch (e) {
          console.error("Batch water failed", e);
        } finally {
          setBatchWatering(false);
        }
      }
    });
  };

  const handleDelete = (plantId: string) => {
    const plant = plants.find(p => p.id === plantId);
    const plantName = plant ? plant.name : "";
    setConfirmModal({
      isOpen: true,
      title: lang === 'de' ? `„${plantName}“ ins Archiv verschieben?` : `Archive "${plantName}"?`,
      description: lang === 'de' 
        ? "Möchtest du diese Pflanze wirklich aus der Übersicht ins Archiv verschieben? Sie kann dort jederzeit wiederhergestellt werden."
        : "Are you sure you want to move this plant to the archive? It can be restored at any time.",
      confirmText: lang === 'de' ? "Archivieren" : "Archive",
      cancelText: lang === 'de' ? "Abbrechen" : "Cancel",
      isDestructive: true,
      variant: "destructive",
      onConfirm: async () => {
        setConfirmModal(null);
        try {
          await fetch(`/api/plants/${plantId}`, { method: "DELETE" });
          fetchData();
        } catch (e) {
          console.error("Delete failed", e);
        }
      }
    });
  };

  // Helper to check if any care is due
  const isPlantDue = (p: PlantWithLocation) => {
    const now = new Date();
    const addD = (d: Date, i: number) => { const r = new Date(d); r.setDate(r.getDate() + i); return r; };
    const wDue = addD(new Date(p.lastWatered), p.waterInterval) <= now;
    const fDue = p.fertilizerInterval ? addD(new Date(p.lastFertilized || 0), p.fertilizerInterval) <= now : false;
    const bDue = p.bugInterval ? addD(new Date(p.lastBug || 0), p.bugInterval) <= now : false;
    const fuDue = p.fungusInterval ? addD(new Date(p.lastFungus || 0), p.fungusInterval) <= now : false;
    return wDue || fDue || bDue || fuDue;
  };

  const dueCount = useMemo(() => plants.filter(isPlantDue).length, [plants]);
  const dueWaterCount = useMemo(() => {
    const now = new Date();
    const addD = (d: Date, i: number) => { const r = new Date(d); r.setDate(r.getDate() + i); return r; };
    return plants.filter(p => addD(new Date(p.lastWatered), p.waterInterval) <= now).length;
  }, [plants]);

  const hasIndoorAndOutdoor = useMemo(
    () => plants.some(isIndoorPlant) && plants.some(isOutdoorPlant),
    [plants]
  );

  useEffect(() => {
    if (!hasIndoorAndOutdoor && (filterMode === "indoor" || filterMode === "outdoor")) {
      setFilterMode("all");
    }
  }, [hasIndoorAndOutdoor, filterMode]);

  const handleAlphabeticalSort = () => {
    if (sortMode === "alphabetical") {
      setAlphaDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortMode("alphabetical");
      setAlphaDir("asc");
    }
  };

  const filteredPlants = useMemo(() => {
    let list = plants;

    if (filterMode === "due") {
      list = list.filter(isPlantDue);
    } else if (filterMode === "indoor") {
      list = list.filter(isIndoorPlant);
    } else if (filterMode === "outdoor") {
      list = list.filter(isOutdoorPlant);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        (p.scientificName && p.scientificName.toLowerCase().includes(q)) ||
        (p.alias && p.alias.toLowerCase().includes(q)) ||
        (p.location?.name && p.location.name.toLowerCase().includes(q))
      );
    }

    return list;
  }, [plants, filterMode, searchQuery]);

  const sortedPlants = useMemo(() => {
    const getScore = (p: PlantWithLocation) => {
      const now = new Date();
      const addD = (d: Date, i: number) => { const r = new Date(d); r.setDate(r.getDate() + i); return r; };
      const wDue = addD(new Date(p.lastWatered), p.waterInterval).getTime() - now.getTime();
      const fDue = p.fertilizerInterval ? addD(new Date(p.lastFertilized || 0), p.fertilizerInterval).getTime() - now.getTime() : 999999999999;
      const bDue = p.bugInterval ? addD(new Date(p.lastBug || 0), p.bugInterval).getTime() - now.getTime() : 999999999999;
      const fuDue = p.fungusInterval ? addD(new Date(p.lastFungus || 0), p.fungusInterval).getTime() - now.getTime() : 999999999999;
      return Math.min(wDue, fDue, bDue, fuDue);
    };

    if (sortMode === "interval") return [...filteredPlants].sort((a, b) => getScore(a) - getScore(b));
    if (sortMode === "alphabetical") {
      return [...filteredPlants].sort((a, b) =>
        alphaDir === "asc"
          ? a.name.localeCompare(b.name, lang)
          : b.name.localeCompare(a.name, lang)
      );
    }

    return [...filteredPlants].sort((a, b) => getScore(a) - getScore(b));
  }, [filteredPlants, sortMode, alphaDir, lang]);

  const locationGroups = useMemo(() => {
    if (sortMode !== "location") return null;
    const groups: Record<string, PlantWithLocation[]> = {};
    sortedPlants.forEach(p => {
      const locName = p.location?.name || "Unassigned";
      if (!groups[locName]) groups[locName] = [];
      groups[locName].push(p);
    });
    return Object.keys(groups).sort().map(key => ({ name: key, items: groups[key] }));
  }, [sortedPlants, sortMode]);

  const gridClassMap: Record<number, string> = {
    4: "lg:grid-cols-3 xl:grid-cols-4",
    5: "lg:grid-cols-4 xl:grid-cols-5",
    6: "lg:grid-cols-4 xl:grid-cols-6",
  };
  const gridClass = gridClassMap[gridCols] || gridClassMap[4];

  const alphaLabel = sortMode === "alphabetical" && alphaDir === "desc" ? t("za", lang) : t("az", lang);
  const alphaTitle =
    sortMode !== "alphabetical"
      ? t("sortAz", lang)
      : alphaDir === "asc"
        ? t("sortAzActive", lang)
        : t("sortZaActive", lang);

  return (
    <div className="pb-24">
      {/* Dashboard Top Header */}
      <div className="mb-3 md:mb-5">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-0.5 text-foreground">
          {customTitle || t("myJungle", lang)}
        </h1>
        <p className="text-xs sm:text-sm text-text-muted">
          {getRandomPlantQuote(plants.length, lang, hasPlantHistory)}
        </p>
      </div>

      {/* Contextual Batch Watering Banner */}
      {dueWaterCount > 0 && (
        <div className="mb-3 md:mb-4 flex items-center justify-between gap-3 px-3 py-2 rounded-xl bg-care-water-bg border border-care-water/25">
          <div className="flex items-center gap-2 min-w-0 text-xs sm:text-sm font-semibold text-care-water">
            <Droplets size={16} className="shrink-0" aria-hidden="true" />
            <span className="truncate">
              {dueWaterCount === 1
                ? t("plantNeedsWaterSingle", lang)
                : t("plantsNeedWaterPlural", lang).replace("{n}", dueWaterCount.toString())}
            </span>
          </div>
          <button
            type="button"
            onClick={handleBatchWater}
            disabled={batchWatering}
            title={t("waterAllDue", lang)}
            className="shrink-0 px-3 py-1.5 min-h-[36px] rounded-lg bg-care-water hover:opacity-90 text-text-onBrand text-xs font-bold transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {dueWaterCount === 1 ? t("water", lang) : t("waterAllShort", lang)}
          </button>
        </div>
      )}

      {/* Unified Search, Filter, Sort & View Toolbar */}
      {plants.length > 0 && (
        <div className="mb-4 md:mb-6 bg-surface p-2 sm:p-2.5 rounded-xl border border-border-hairline card-elevation flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-2.5">
          {/* Search Input */}
          <div className="relative flex-1 min-w-0">
            <label htmlFor="dashboard-plant-search" className="sr-only">
              {t("searchPlaceholder", lang)}
            </label>
            <Search size={15} aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none" />
            <input
              id="dashboard-plant-search"
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={t("searchPlaceholder", lang)}
              className="w-full h-10 pl-8 pr-10 bg-surface-subtle border border-border-hairline rounded-lg text-xs text-foreground placeholder:text-text-muted outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] flex items-center justify-center text-text-muted hover:text-foreground cursor-pointer"
                aria-label={t("clearFilters", lang)}
              >
                <X size={14} aria-hidden="true" />
              </button>
            ) : (
              <kbd className="hidden md:inline-flex items-center justify-center absolute right-2.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-mono font-semibold text-text-muted bg-surface border border-border-hairline rounded pointer-events-none">
                /
              </kbd>
            )}
          </div>

          {/* Filter, Sort & View Controls */}
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-2.5 lg:shrink-0">
            {/* Filter Chips */}
            <div role="group" aria-label={t("filterPlants", lang)} className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setFilterMode("all")}
                aria-pressed={filterMode === "all"}
                className={`min-h-[36px] md:min-h-[34px] px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  filterMode === "all"
                    ? "bg-brand text-text-onBrand font-bold shadow-xs"
                    : "bg-surface-subtle text-text-secondary hover:text-foreground hover:bg-surface-hover"
                }`}
              >
                {t("filterAll", lang)} ({plants.length})
              </button>

              <button
                type="button"
                onClick={() => setFilterMode("due")}
                aria-pressed={filterMode === "due"}
                className={`min-h-[36px] md:min-h-[34px] px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-lg transition-all inline-flex items-center gap-1 cursor-pointer ${
                  filterMode === "due"
                    ? "bg-status-warning text-text-onBrand shadow-xs font-bold"
                    : dueCount > 0
                      ? "bg-status-warning-bg text-status-warning hover:bg-status-warning/20"
                      : "bg-surface-subtle text-text-secondary hover:text-foreground hover:bg-surface-hover"
                }`}
              >
                <span>{t("filterDue", lang)}</span>
                {dueCount > 0 && (
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold tabular ${
                      filterMode === "due"
                        ? "bg-black/15 text-text-onBrand"
                        : "bg-status-warning/15 text-status-warning"
                    }`}
                  >
                    {dueCount}
                  </span>
                )}
              </button>

              {hasIndoorAndOutdoor && (
                <>
                  <button
                    type="button"
                    onClick={() => setFilterMode("indoor")}
                    aria-pressed={filterMode === "indoor"}
                    className={`min-h-[36px] md:min-h-[34px] px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                      filterMode === "indoor"
                        ? "bg-brand-subtle text-brand font-bold ring-1 ring-brand-border"
                        : "bg-surface-subtle text-text-secondary hover:text-foreground hover:bg-surface-hover"
                    }`}
                  >
                    {t("filterIndoor", lang)}
                  </button>

                  <button
                    type="button"
                    onClick={() => setFilterMode("outdoor")}
                    aria-pressed={filterMode === "outdoor"}
                    className={`min-h-[36px] md:min-h-[34px] px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                      filterMode === "outdoor"
                        ? "bg-brand-subtle text-brand font-bold ring-1 ring-brand-border"
                        : "bg-surface-subtle text-text-secondary hover:text-foreground hover:bg-surface-hover"
                    }`}
                  >
                    {t("filterOutdoor", lang)}
                  </button>
                </>
              )}
            </div>

            {/* Sort & View Cluster */}
            <div className="flex items-center justify-between md:justify-end gap-2 shrink-0">
              {/* Sort Segmented Control */}
              <div
                role="group"
                aria-label={t("sortPlants", lang)}
                className="flex items-center gap-0.5 bg-surface-subtle border border-border-hairline rounded-lg p-1 shrink-0"
              >
                <button
                  type="button"
                  onClick={() => setSortMode("interval")}
                  aria-pressed={sortMode === "interval"}
                  title={t("timeline", lang)}
                  aria-label={t("timeline", lang)}
                  className={`min-h-[38px] min-w-[38px] md:min-h-[32px] md:min-w-0 inline-flex items-center justify-center gap-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                    sortMode === "interval"
                      ? "bg-surface shadow-xs text-brand font-bold px-2.5"
                      : "text-text-secondary hover:text-foreground px-2 md:px-2.5"
                  }`}
                >
                  <Clock size={15} aria-hidden="true" className="shrink-0" />
                  <span className={sortMode === "interval" ? "inline" : "hidden md:inline"}>
                    {t("timeline", lang)}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setSortMode("location")}
                  aria-pressed={sortMode === "location"}
                  title={t("rooms", lang)}
                  aria-label={t("rooms", lang)}
                  className={`min-h-[38px] min-w-[38px] md:min-h-[32px] md:min-w-0 inline-flex items-center justify-center gap-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                    sortMode === "location"
                      ? "bg-surface shadow-xs text-brand font-bold px-2.5"
                      : "text-text-secondary hover:text-foreground px-2 md:px-2.5"
                  }`}
                >
                  <MapIcon size={15} aria-hidden="true" className="shrink-0" />
                  <span className={sortMode === "location" ? "inline" : "hidden md:inline"}>
                    {t("rooms", lang)}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleAlphabeticalSort}
                  aria-pressed={sortMode === "alphabetical"}
                  title={alphaTitle}
                  aria-label={alphaTitle}
                  className={`min-h-[38px] min-w-[38px] md:min-h-[32px] md:min-w-0 inline-flex items-center justify-center gap-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                    sortMode === "alphabetical"
                      ? "bg-surface shadow-xs text-brand font-bold px-2.5"
                      : "text-text-secondary hover:text-foreground px-2 md:px-2.5"
                  }`}
                >
                  {sortMode === "alphabetical" && alphaDir === "desc" ? (
                    <ArrowDownZA size={15} aria-hidden="true" className="shrink-0" />
                  ) : (
                    <ArrowDownAZ size={15} aria-hidden="true" className="shrink-0" />
                  )}
                  <span className={sortMode === "alphabetical" ? "inline" : "hidden md:inline"}>
                    {alphaLabel}
                  </span>
                </button>
              </div>

              {/* View Mode Toggle (Grid / List) */}
              <div
                role="group"
                aria-label={t("switchView", lang)}
                className="flex items-center gap-0.5 bg-surface-subtle border border-border-hairline rounded-lg p-1 shrink-0"
              >
                <button
                  type="button"
                  onClick={() => handleViewModeChange("grid")}
                  aria-label={t("viewGrid", lang)}
                  aria-pressed={viewMode === "grid"}
                  title={t("viewGrid", lang)}
                  className={`min-h-[38px] min-w-[38px] md:min-h-[32px] md:min-w-[32px] inline-flex items-center justify-center rounded-md transition-all cursor-pointer ${
                    viewMode === "grid"
                      ? "bg-surface shadow-xs text-brand"
                      : "text-text-secondary hover:text-foreground"
                  }`}
                >
                  <LayoutGrid size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleViewModeChange("list")}
                  aria-label={t("viewList", lang)}
                  aria-pressed={viewMode === "list"}
                  title={t("viewList", lang)}
                  className={`min-h-[38px] min-w-[38px] md:min-h-[32px] md:min-w-[32px] inline-flex items-center justify-center rounded-md transition-all cursor-pointer ${
                    viewMode === "list"
                      ? "bg-surface shadow-xs text-brand"
                      : "text-text-secondary hover:text-foreground"
                  }`}
                >
                  <List size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Plants Grid / List or Empty State */}
      {loading ? (
        viewMode === "list" ? (
          <div className="bg-surface rounded-xl border border-border-hairline card-elevation divide-y divide-border-hairline animate-pulse">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="h-[60px] px-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-surface-subtle" />
                  <div className="space-y-1.5">
                    <div className="h-3.5 w-32 rounded bg-surface-subtle" />
                    <div className="h-2.5 w-20 rounded bg-surface-subtle" />
                  </div>
                </div>
                <div className="h-8 w-20 rounded-lg bg-surface-subtle" />
              </div>
            ))}
          </div>
        ) : (
          <div className={`grid grid-cols-1 sm:grid-cols-2 ${gridClass} gap-6 animate-pulse`}>
            {[1,2,3,4].map(n => <div key={n} className="bg-surface border border-border-hairline h-[360px] rounded-2xl card-elevation"></div>)}
          </div>
        )
      ) : plants.length > 0 ? (
        filteredPlants.length === 0 ? (
          <div className="text-center py-16 bg-surface rounded-2xl border border-border-hairline card-elevation">
            <p className="text-sm font-semibold text-foreground mb-3">{t('noFilteredPlants', lang)}</p>
            <button
              onClick={() => { setFilterMode("all"); setSearchQuery(""); }}
              className="bg-brand-subtle text-brand px-4 py-2 rounded-lg text-xs font-bold hover:bg-brand hover:text-white transition-all cursor-pointer"
            >
              {t('clearFilters', lang)}
            </button>
          </div>
        ) : sortMode === "location" && locationGroups ? (
          <div className="space-y-12">
            {locationGroups.map(group => (
              <div key={group.name} className="space-y-4">
                <h2 className="text-2xl font-bold flex items-center gap-2 text-foreground border-b border-border-hairline pb-2.5">
                   {group.name}
                   <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-brand-subtle text-brand ml-2">
                     {group.items.length}
                   </span>
                </h2>
                {viewMode === "list" ? (
                  <div className="bg-surface rounded-xl border border-border-hairline card-elevation divide-y divide-border-hairline">
                    {group.items.map(plant => (
                      <PlantRow key={plant.id} plant={plant} lang={lang} onAction={handleAction} onEdit={(p) => { setEditingPlant(p); setShowForm(true); }} onDelete={handleDelete} onShowDetails={setDetailsPlant} />
                    ))}
                  </div>
                ) : (
                  <div className={`grid grid-cols-1 sm:grid-cols-2 ${gridClass} gap-6`}>
                    {group.items.map(plant => (
                      <PlantCard key={plant.id} plant={plant} lang={lang} onAction={handleAction} onEdit={(p) => { setEditingPlant(p); setShowForm(true); }} onDelete={handleDelete} onShowDetails={setDetailsPlant} />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : viewMode === "list" ? (
          <div className="bg-surface rounded-xl border border-border-hairline card-elevation divide-y divide-border-hairline">
            {sortedPlants.map(plant => (
              <PlantRow
                key={plant.id}
                plant={plant}
                lang={lang}
                onAction={handleAction}
                onEdit={(p) => { setEditingPlant(p); setShowForm(true); }}
                onDelete={handleDelete}
                onShowDetails={setDetailsPlant}
              />
            ))}
          </div>
        ) : (
          <div className={`grid grid-cols-1 sm:grid-cols-2 ${gridClass} gap-6`}>
            {sortedPlants.map(plant => (
              <PlantCard 
                key={plant.id} 
                plant={plant} 
                lang={lang}
                onAction={handleAction}
                onEdit={(p) => { setEditingPlant(p); setShowForm(true); }}
                onDelete={handleDelete}
                onShowDetails={setDetailsPlant}
              />
            ))}
          </div>
        )
      ) : hasPlantHistory ? (
        <div className="text-center py-14 sm:py-20 px-6 bg-surface rounded-2xl border border-border-hairline card-elevation">
          <div
            aria-hidden="true"
            className="w-16 h-16 bg-brand-subtle text-brand rounded-2xl flex items-center justify-center mx-auto mb-4"
          >
            <Sprout size={30} />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-2">{t('noActivePlants', lang)}</h3>
          <p className="text-sm sm:text-[15px] text-text-secondary mb-6 max-w-md mx-auto leading-relaxed">
            {t('returningEmptyDesc', lang)}
          </p>
          <button
            type="button"
            onClick={() => { setEditingPlant(null); setShowForm(true); }}
            className="bg-brand hover:bg-brand-hover text-text-onBrand font-bold px-6 min-h-[44px] rounded-lg shadow-xs active:scale-[0.99] transition-all text-sm cursor-pointer inline-flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <Plus size={18} aria-hidden="true" />
            <span>{t('addNewPlant', lang)}</span>
          </button>
          {archivedCount > 0 && (
            <div className="mt-5">
              <Link
                href="/archive"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold text-text-secondary hover:text-foreground hover:bg-surface-subtle transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <Ghost size={16} aria-hidden="true" />
                <span>
                  {(archivedCount === 1
                    ? t('checkArchiveSingle', lang)
                    : t('checkArchivePlural', lang)
                  ).replace('{n}', archivedCount.toString())}
                </span>
              </Link>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-14 sm:py-20 px-6 bg-surface rounded-2xl border border-border-hairline card-elevation">
          <div
            aria-hidden="true"
            className="w-16 h-16 bg-brand-subtle text-brand rounded-2xl flex items-center justify-center mx-auto mb-4"
          >
            <Sprout size={30} />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-2">{t('noPlantsYet', lang)}</h3>
          <p className="text-sm sm:text-[15px] text-text-secondary mb-6 max-w-md mx-auto leading-relaxed">
            {t('startBuildingJungle', lang)}
          </p>
          <button
            type="button"
            onClick={() => { setEditingPlant(null); setShowForm(true); }}
            className="bg-brand hover:bg-brand-hover text-text-onBrand font-bold px-6 min-h-[44px] rounded-lg shadow-xs active:scale-[0.99] transition-all text-sm cursor-pointer inline-flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <Plus size={18} aria-hidden="true" />
            <span>{t('addFirstPlant', lang)}</span>
          </button>
          <div className="mt-8 pt-6 border-t border-border-hairline max-w-lg mx-auto">
            <p className="text-sm text-text-secondary leading-relaxed">
              {t('firstTimeSetupHint', lang)}{" "}
              <Link
                href="/settings"
                className="font-semibold text-brand hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand rounded-sm"
              >
                {t('settings', lang)}
              </Link>{" "}
              {t('firstTimeHelpConnector', lang)}{" "}
              <Link
                href="/help"
                className="font-semibold text-brand hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand rounded-sm"
              >
                {t('helpLinkLabel', lang)}
              </Link>
              .
            </p>
          </div>
        </div>
      )}

      {/* Plant Form Modal */}
      {showForm && (
        <PlantForm 
          initialData={editingPlant || undefined} 
          lang={lang}
          onSave={() => { setShowForm(false); fetchData(); }}
          onCancel={() => setShowForm(false)}
        />
      )}

      {/* Plant Details Modal */}
      {detailsPlant && (
        <PlantDetailsModal 
          plant={detailsPlant} 
          lang={lang}
          onClose={() => setDetailsPlant(null)} 
          onAction={handleAction}
          onEdit={(p) => {
            setDetailsPlant(null);
            setEditingPlant(p as PlantWithLocation);
            setShowForm(true);
          }}
        />
      )}

      {/* Undo Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 bg-surface border border-border-hairline text-foreground px-4 py-2.5 rounded-xl shadow-2xl animate-in fade-in slide-in-from-bottom-3 duration-200">
          <span className="text-xs font-semibold">{toast.message}</span>
          {toast.previousData && (
            <button
              onClick={handleUndo}
              className="bg-brand hover:bg-brand-hover text-white px-3 py-1 rounded-lg text-xs font-bold transition-all shadow-xs cursor-pointer"
            >
              {t('undo', lang)}
            </button>
          )}
          <button
            onClick={() => setToast(null)}
            className="text-text-muted hover:text-foreground p-0.5 cursor-pointer"
            aria-label="Close"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* Reusable Confirm Modal */}
      {confirmModal && (
        <ConfirmModal
          isOpen={confirmModal.isOpen}
          title={confirmModal.title}
          description={confirmModal.description}
          confirmText={confirmModal.confirmText}
          cancelText={confirmModal.cancelText}
          isDestructive={confirmModal.isDestructive}
          variant={confirmModal.variant}
          onConfirm={confirmModal.onConfirm}
          onCancel={() => setConfirmModal(null)}
        />
      )}
    </div>
  );
}
