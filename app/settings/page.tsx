"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { Save, Plus, Trash2, Loader2, Settings as SettingsIcon, Check, Edit2, X, CheckCircle2, Database, Download, Upload, Snowflake, LogOut, ShieldCheck, Image as ImageIcon, Home, ChevronDown, Copy, HelpCircle } from "lucide-react";
import ConfirmModal from "@/components/ConfirmModal";
import { t } from "@/lib/i18n";
import { SEASONAL_FACTOR_STEPS, SeasonalScope } from "@/lib/seasonal";
import { copyToClipboard } from "@/lib/clipboard";

type Location = { id: string; name: string };
type PlantIdRow = { id: string; name: string; location: string };

export default function SettingsPage() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [newLocName, setNewLocName] = useState("");
  
  const [lang, setLang] = useState("en");
  const [gridCols, setGridCols] = useState(4);
  const [customTitle, setCustomTitle] = useState("");
  const [seasonalFactor, setSeasonalFactor] = useState<number>(0);
  const [seasonalScope, setSeasonalScope] = useState<SeasonalScope>("winter");
  const [pauseFertilizer, setPauseFertilizer] = useState<boolean>(true);
  const [authRequired, setAuthRequired] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  // Backup & Restore state
  const [restoringBackup, setRestoringBackup] = useState(false);
  const backupFileInputRef = useRef<HTMLInputElement | null>(null);

  // Media optimization state
  const [mediaStats, setMediaStats] = useState<{ fileCount: number; totalBytes: number } | null>(null);
  const [mediaError, setMediaError] = useState<string | null>(null);
  const [optimizingImages, setOptimizingImages] = useState(false);
  const [optimizeResult, setOptimizeResult] = useState<{
    scanned: number;
    optimized: number;
    savedBytes: number;
  } | null>(null);

  const [lat, setLat] = useState("");
  const [lon, setLon] = useState("");
  const [locName, setLocName] = useState("");
  const [weatherExpert, setWeatherExpert] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchingLoc, setSearchingLoc] = useState(false);
  const [weatherError, setWeatherError] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [savingConfig, setSavingConfig] = useState(false);

  const [resettingStats, setResettingStats] = useState(false);
  const [resettingBadges, setResettingBadges] = useState(false);

  // Edit location state
  const [editLocId, setEditLocId] = useState<string | null>(null);
  const [editLocName, setEditLocName] = useState("");

  // Smart Home & Plant IDs state (lazy-loaded when expanded)
  const [smartHomeOpen, setSmartHomeOpen] = useState(false);
  const [plantIdRows, setPlantIdRows] = useState<PlantIdRow[] | null>(null);
  const [loadingPlantIds, setLoadingPlantIds] = useState(false);
  const [plantIdsError, setPlantIdsError] = useState<string | null>(null);
  const [copiedPlantId, setCopiedPlantId] = useState<string | null>(null);

  // UI feedback state
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    title: string;
    description: string;
    confirmText?: string;
    cancelText?: string | null;
    isDestructive?: boolean;
    variant?: "destructive" | "warning" | "info" | "success";
    onConfirm: () => void;
  } | null>(null);

  const showNotification = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(prev => (prev === msg ? null : prev));
    }, 4000);
  };

  const loadPlantIds = async () => {
    setLoadingPlantIds(true);
    setPlantIdsError(null);
    try {
      const res = await fetch("/api/plants");
      if (!res.ok) throw new Error("Failed");
      const data = await res.json();
      const rows: PlantIdRow[] = Array.isArray(data)
        ? data
            .map((p: any) => ({
              id: String(p.id),
              name: String(p.name || ""),
              location: String(p.location?.name || (lang === "de" ? "Ohne Raum" : "Unassigned")),
            }))
            .sort((a, b) => a.name.localeCompare(b.name))
        : [];
      setPlantIdRows(rows);
    } catch {
      setPlantIdsError(
        lang === "de"
          ? "Pflanzen-IDs konnten nicht geladen werden."
          : "Could not load plant IDs."
      );
    } finally {
      setLoadingPlantIds(false);
    }
  };

  const handleToggleSmartHome = () => {
    const next = !smartHomeOpen;
    setSmartHomeOpen(next);
    if (next && plantIdRows === null && !loadingPlantIds) {
      loadPlantIds();
    }
  };

  const handleCopyPlantId = async (id: string) => {
    const ok = await copyToClipboard(id);
    if (ok) {
      setCopiedPlantId(id);
      setTimeout(() => setCopiedPlantId((prev) => (prev === id ? null : prev)), 2000);
    }
  };

  const triggerTextDownload = (content: string, filename: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExportPlantIdsCsv = () => {
    if (!plantIdRows) return;
    const escapeCell = (val: string) => `"${val.replace(/"/g, '""')}"`;
    const lines = [
      ["Name", "Location", "ID"].map(escapeCell).join(","),
      ...plantIdRows.map((row) => [row.name, row.location, row.id].map(escapeCell).join(",")),
    ];
    triggerTextDownload(`\uFEFF${lines.join("\n")}`, "plantstack-plant-ids.csv", "text/csv;charset=utf-8");
  };

  const handleExportPlantIdsJson = () => {
    if (!plantIdRows) return;
    triggerTextDownload(
      JSON.stringify(plantIdRows, null, 2),
      "plantstack-plant-ids.json",
      "application/json;charset=utf-8"
    );
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [confRes, locRes, authRes, mediaRes] = await Promise.all([
        fetch("/api/settings"),
        fetch("/api/locations"),
        fetch("/api/auth/status").catch(() => null),
        fetch("/api/settings/optimize-images").catch(() => null),
      ]);
      const conf = await confRes.json();
      const loc = await locRes.json();
      if (authRes && authRes.ok) {
        const authData = await authRes.json();
        setAuthRequired(Boolean(authData.authRequired));
      }
      if (mediaRes && mediaRes.ok) {
        const mediaData = await mediaRes.json();
        setMediaStats({
          fileCount: Number(mediaData.fileCount || 0),
          totalBytes: Number(mediaData.totalBytes || 0),
        });
        setMediaError(null);
      } else {
        const activeLang = conf?.language || "en";
        setMediaError(
          activeLang === "de"
            ? "Medien-Status konnte nicht geladen werden."
            : "Could not load media status."
        );
      }
      
      if (conf) {
        if (conf.language) setLang(conf.language);
        if (conf.gridColumns) setGridCols(conf.gridColumns);
        if (conf.dashboardTitle) setCustomTitle(conf.dashboardTitle);
        if (conf.latitude !== null) setLat(conf.latitude.toString());
        if (conf.longitude !== null) setLon(conf.longitude.toString());
        if (conf.locationName) setLocName(conf.locationName);
        if (conf.winterDormancyFactor !== undefined && conf.winterDormancyFactor !== null) {
          setSeasonalFactor(Number(conf.winterDormancyFactor));
        } else if (conf.winterDormancyEnabled !== undefined) {
          setSeasonalFactor(conf.winterDormancyEnabled ? 50 : 0);
        }
        if (conf.winterDormancyScope) setSeasonalScope(conf.winterDormancyScope);
        if (conf.winterDormancyPauseFertilizer !== undefined) {
          setPauseFertilizer(Boolean(conf.winterDormancyPauseFertilizer));
        }
      }
      setLocations(loc);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      window.location.href = "/login";
    } catch (err) {
      console.error(err);
      setLoggingOut(false);
    }
  };

  const handleSaveConfig = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setWeatherError(null);

    const rawLat = lat.trim().replace(",", ".");
    const rawLon = lon.trim().replace(",", ".");
    let parsedLat: number | null = null;
    let parsedLon: number | null = null;

    if (rawLat !== "" || rawLon !== "") {
      if (rawLat === "" || rawLon === "") {
        setWeatherError(
          lang === "de"
            ? "Bitte sowohl Breitengrad als auch Längengrad angeben (oder beide leer lassen)."
            : "Please enter both latitude and longitude (or leave both blank)."
        );
        return;
      }
      parsedLat = Number(rawLat);
      parsedLon = Number(rawLon);
      if (
        !Number.isFinite(parsedLat) ||
        parsedLat < -90 ||
        parsedLat > 90 ||
        !Number.isFinite(parsedLon) ||
        parsedLon < -180 ||
        parsedLon > 180
      ) {
        setWeatherError(
          lang === "de"
            ? "Ungültige Koordinaten: Breitengrad muss zwischen -90 und 90, Längengrad zwischen -180 und 180 liegen."
            : "Invalid coordinates: latitude must be between -90 and 90, longitude between -180 and 180."
        );
        return;
      }
    }

    setSavingConfig(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language: lang,
          gridColumns: gridCols,
          dashboardTitle: customTitle,
          latitude: parsedLat,
          longitude: parsedLon,
          locationName: parsedLat !== null && parsedLon !== null ? (locName || null) : null,
          winterDormancyEnabled: seasonalFactor > 0,
          winterDormancyFactor: seasonalFactor,
          winterDormancyScope: seasonalScope,
          winterDormancyPauseFertilizer: pauseFertilizer,
        }),
      });
      const result = await res.json().catch(() => null);
      if (!res.ok) {
        setWeatherError(
          result?.error ||
            (lang === "de" ? "Einstellungen konnten nicht gespeichert werden." : "Failed to save settings.")
        );
        return;
      }
      if (result) {
        setLat(result.latitude !== null && result.latitude !== undefined ? String(result.latitude) : "");
        setLon(result.longitude !== null && result.longitude !== undefined ? String(result.longitude) : "");
        setLocName(result.locationName || "");
      }
      showNotification(lang === "de" ? "Einstellungen gespeichert!" : "Settings saved!");
    } catch (err) {
      console.error(err);
      setWeatherError(
        lang === "de" ? "Einstellungen konnten nicht gespeichert werden." : "Failed to save settings."
      );
    } finally {
      setSavingConfig(false);
    }
  };

  const formatBytes = (bytes: number) => {
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(0)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const handleOptimizeImages = async () => {
    setOptimizingImages(true);
    setMediaError(null);
    setOptimizeResult(null);
    try {
      const res = await fetch("/api/settings/optimize-images", { method: "POST" });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Optimization failed");
      }
      setMediaStats({
        fileCount: Number(data.fileCount || 0),
        totalBytes: Number(data.totalBytes || 0),
      });
      setOptimizeResult({
        scanned: Number(data.scanned || 0),
        optimized: Number(data.optimized || 0),
        savedBytes: Number(data.savedBytes || 0),
      });
      showNotification(
        lang === "de"
          ? `${data.optimized} Fotos optimiert (${formatBytes(Number(data.savedBytes || 0))} gespart)`
          : `Optimized ${data.optimized} photos (saved ${formatBytes(Number(data.savedBytes || 0))})`
      );
    } catch (err) {
      console.error("Optimize images error:", err);
      setMediaError(
        lang === "de"
          ? "Optimierung fehlgeschlagen. Bitte erneut versuchen."
          : "Optimization failed. Please try again."
      );
    } finally {
      setOptimizingImages(false);
    }
  };

  const handleRestoreBackupFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;
    const file = e.target.files[0];

    setConfirmModal({
      isOpen: true,
      title: t('restoreConfirmTitle', lang),
      description: t('restoreConfirmDesc', lang),
      confirmText: t('restoreBackup', lang),
      cancelText: lang === 'de' ? "Abbrechen" : "Cancel",
      isDestructive: true,
      variant: "destructive",
      onConfirm: async () => {
        setConfirmModal(null);
        setRestoringBackup(true);
        try {
          const formData = new FormData();
          formData.append("file", file);
          const res = await fetch("/api/backup/import", {
            method: "POST",
            body: formData,
          });
          const result = await res.json();
          if (res.ok && result.success) {
            showNotification(t('restoreSuccess', lang));
            fetchData();
          } else {
            showNotification(result.error || "Failed to restore backup");
          }
        } catch (err) {
          console.error("Restore error", err);
          showNotification("Error during restore");
        } finally {
          setRestoringBackup(false);
          if (backupFileInputRef.current) backupFileInputRef.current.value = "";
        }
      }
    });
  };

  const handleSearchLocation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchingLoc(true);
    try {
      const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(searchQuery)}&count=1`);
      const data = await res.json();
      if (data.results && data.results.length > 0) {
        const best = data.results[0];
        setLat(best.latitude.toString());
        setLon(best.longitude.toString());
        setLocName(`${best.name}, ${best.country || ""}`);
        showNotification(lang === 'de' ? `Standort gefunden: ${best.name}` : `Location found: ${best.name}`);
      } else {
        setConfirmModal({
          isOpen: true,
          title: lang === 'de' ? "Ort nicht gefunden" : "Location not found",
          description: t('locationNotFound', lang),
          confirmText: "OK",
          cancelText: null,
          variant: "warning",
          onConfirm: () => setConfirmModal(null),
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSearchingLoc(false);
    }
  };

  const handleAddLocation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLocName.trim()) return;
    try {
      await fetch("/api/locations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newLocName.trim() })
      });
      setNewLocName("");
      fetchData();
    } catch (e) {
      console.error(e);
    }
  };

  const handleSaveLocationEdit = async (id: string) => {
    if (!editLocName.trim()) return;
    try {
      await fetch(`/api/locations/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: editLocName.trim() })
      });
      setEditLocId(null);
      fetchData();
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteLocation = (id: string) => {
    setConfirmModal({
      isOpen: true,
      title: lang === 'de' ? "Standort löschen?" : "Delete location?",
      description: t('deleteLocationWarning', lang),
      confirmText: lang === 'de' ? "Löschen" : "Delete",
      cancelText: lang === 'de' ? "Abbrechen" : "Cancel",
      isDestructive: true,
      variant: "destructive",
      onConfirm: async () => {
        setConfirmModal(null);
        try {
          await fetch(`/api/locations/${id}`, { method: "DELETE" });
          fetchData();
        } catch (e) {
          console.error(e);
        }
      }
    });
  };

  const handleResetStats = () => {
    setConfirmModal({
      isOpen: true,
      title: lang === 'de' ? "Statistiken zurücksetzen?" : "Reset statistics?",
      description: t('resetStatsWarning', lang),
      confirmText: lang === 'de' ? "Zurücksetzen" : "Reset",
      cancelText: lang === 'de' ? "Abbrechen" : "Cancel",
      isDestructive: true,
      variant: "destructive",
      onConfirm: async () => {
        setConfirmModal(null);
        setResettingStats(true);
        try {
          await fetch("/api/statistics/reset-stats", { method: "POST" });
          showNotification(t('statsResetSuccess', lang));
          fetchData();
        } catch (e) {
          console.error(e);
        } finally {
          setResettingStats(false);
        }
      }
    });
  };

  const handleResetBadges = () => {
    setConfirmModal({
      isOpen: true,
      title: lang === 'de' ? "Erfolge zurücksetzen?" : "Reset badges?",
      description: t('resetBadgesWarning', lang),
      confirmText: lang === 'de' ? "Zurücksetzen" : "Reset",
      cancelText: lang === 'de' ? "Abbrechen" : "Cancel",
      isDestructive: true,
      variant: "destructive",
      onConfirm: async () => {
        setConfirmModal(null);
        setResettingBadges(true);
        try {
          await fetch("/api/statistics/reset-badges", { method: "POST" });
          showNotification(t('badgesResetSuccess', lang));
          fetchData();
        } catch (e) {
          console.error(e);
        } finally {
          setResettingBadges(false);
        }
      }
    });
  };

  if (loading) return <div className="p-8 flex justify-center"><Loader2 className="animate-spin text-brand" size={40} /></div>;

  return (
    <div className="pb-24">
      <div className="mb-8 border-b border-border-subtle pb-4">
        <h1 className="text-3xl font-extrabold tracking-tight flex items-center gap-2.5 text-foreground">
          <SettingsIcon size={28} className="text-brand" />
          {t('settings', lang)}
        </h1>
        <p className="text-sm text-surfaceForeground/70 mt-1">{t('configureApp', lang)}</p>
      </div>

      <div className="space-y-8">
        
        {/* Appearance & General */}
        <section className="bg-surface p-6 md:p-8 rounded-2xl md:rounded-3xl card-elevation border border-border-hairline">
          <h2 className="text-xl font-bold text-foreground mb-4">{t('generalSettings', lang)}</h2>
          
          <form onSubmit={handleSaveConfig} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-foreground">{t('language', lang)}</label>
                <select 
                  className="w-full h-11 bg-surface-subtle border border-border-hairline rounded-lg px-3.5 text-sm text-foreground outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all cursor-pointer"
                  value={lang}
                  onChange={(e) => setLang(e.target.value)}
                >
                  <option value="en">English</option>
                  <option value="de">Deutsch</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-foreground">{t('gridColumns', lang)}</label>
                <select 
                  className="w-full h-11 bg-surface-subtle border border-border-hairline rounded-lg px-3.5 text-sm text-foreground outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all cursor-pointer"
                  value={gridCols}
                  onChange={(e) => setGridCols(parseInt(e.target.value))}
                >
                  <option value={4}>4 {t('columnsDefault', lang)}</option>
                  <option value={5}>5 {t('columns', lang)}</option>
                  <option value={6}>6 {t('columns', lang)}</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-foreground">{t('customTitle', lang)}</label>
              <input 
                type="text" 
                value={customTitle} 
                onChange={(e) => setCustomTitle(e.target.value)} 
                placeholder={t('myJungle', lang)}
                className="w-full h-11 bg-surface-subtle border border-border-hairline rounded-lg px-3.5 text-sm text-foreground placeholder:text-text-muted outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all"
              />
            </div>

            {/* Seasonal Watering Adjustment */}
            <div className="pt-4 border-t border-border-hairline space-y-4">
              <div>
                <span
                  id="seasonal-factor-label"
                  className="flex items-center gap-1.5 text-xs font-bold text-foreground mb-0.5"
                >
                  <Snowflake size={15} className="text-sky-600 dark:text-sky-400" aria-hidden="true" />
                  <span>{t('winterDormancyTitle', lang)}</span>
                </span>
                <p className="text-[11px] text-text-muted max-w-2xl leading-relaxed">
                  {t('winterDormancyDesc', lang)}
                </p>
              </div>

              <div className="space-y-2.5">
                <div role="group" aria-labelledby="seasonal-factor-label" className="grid grid-cols-5 gap-1.5">
                  {SEASONAL_FACTOR_STEPS.map((stepVal) => {
                    const isSelected = seasonalFactor === stepVal;
                    return (
                      <button
                        key={stepVal}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSeasonalFactor(stepVal)}
                        className={`min-h-[44px] rounded-lg text-xs font-bold tabular border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                          isSelected
                            ? "bg-brand text-text-onBrand border-brand shadow-xs"
                            : "bg-surface-subtle text-text-secondary border-border-hairline hover:bg-surface-elevated hover:text-foreground"
                        }`}
                      >
                        {stepVal === 0 ? "0 %" : `+${stepVal} %`}
                      </button>
                    );
                  })}
                </div>
                <p className="text-[11px] text-text-secondary">
                  {seasonalFactor === 0
                    ? lang === "de"
                      ? "Deaktiviert: Alle Gieß- und Düngeintervalle bleiben unverändert."
                      : "Disabled: All watering and fertilizing intervals remain unchanged."
                    : lang === "de"
                    ? `Vorschau: +${seasonalFactor} % Gießintervall (z. B. 7 Tage → ${Math.round(7 * (1 + seasonalFactor / 100))} Tage)`
                    : `Preview: +${seasonalFactor}% watering interval (e.g. 7 days → ${Math.round(7 * (1 + seasonalFactor / 100))} days)`}
                </p>
              </div>

              {seasonalFactor > 0 && (
                <div className="bg-surface-subtle border border-border-hairline rounded-xl p-4 space-y-4">
                  <div className="space-y-2">
                    <span className="block text-xs font-bold text-foreground">
                      {t('seasonalScopeLabel', lang)}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {(
                        [
                          { id: "winter", label: t('seasonalScopeWinter', lang) },
                          { id: "extended", label: t('seasonalScopeExtended', lang) },
                          { id: "always", label: t('seasonalScopeAlways', lang) },
                        ] as const
                      ).map((opt) => {
                        const active = seasonalScope === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setSeasonalScope(opt.id)}
                            className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                              active
                                ? "bg-brand text-text-onBrand border-brand shadow-xs"
                                : "bg-surface text-text-secondary border-border-hairline hover:text-foreground"
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-border-hairline flex items-start justify-between gap-4">
                    <div>
                      <label htmlFor="seasonal-pause-fert" className="block text-xs font-bold text-foreground mb-0.5 cursor-pointer">
                        {t('seasonalPauseFertLabel', lang)}
                      </label>
                      <p className="text-[11px] text-text-muted leading-relaxed">
                        {t('seasonalPauseFertDesc', lang)}
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer shrink-0 min-h-[44px]">
                      <input
                        id="seasonal-pause-fert"
                        type="checkbox"
                        checked={pauseFertilizer}
                        onChange={(e) => setPauseFertilizer(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-surface-elevated border border-border-strong peer-focus-visible:ring-2 peer-focus-visible:ring-brand/40 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[11px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand"></div>
                    </label>
                  </div>
                </div>
              )}
            </div>

            <button 
              type="submit"
              disabled={savingConfig}
              className="bg-brand text-white px-6 py-2.5 rounded-lg font-bold text-xs hover:bg-brand-hover shadow-xs active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
            >
              {savingConfig ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />} {t('save', lang)}
            </button>
          </form>
        </section>

        {/* Weather Location */}
        <section className="bg-surface p-6 md:p-8 rounded-2xl md:rounded-3xl card-elevation border border-border-hairline">
          <h2 className="text-xl font-bold text-foreground mb-1">{t('weatherLocation', lang)}</h2>
          <p className="text-xs text-text-muted mb-6">{t('weatherDesc', lang)}</p>

          <div className="space-y-5">
            {!weatherExpert ? (
              <form onSubmit={handleSearchLocation} className="space-y-2">
                <label className="text-xs font-bold text-foreground">{t('cityZip', lang)}</label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="e.g. Berlin, 10115"
                    className="flex-1 h-11 bg-surface-subtle border border-border-hairline rounded-lg px-3.5 text-sm text-foreground placeholder:text-text-muted outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all"
                  />
                  <button
                    type="submit"
                    disabled={searchingLoc}
                    className="bg-surface-elevated hover:bg-brand hover:text-white border border-border-hairline px-5 py-2.5 rounded-lg font-bold text-xs transition-colors flex items-center gap-2 text-foreground cursor-pointer shadow-xs"
                  >
                    {searchingLoc ? <Loader2 size={16} className="animate-spin" /> : t('search', lang)}
                  </button>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground">{t('latitude', lang)}</label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={lat}
                    placeholder="z. B. 52.52"
                    onChange={(e) => {
                      setLat(e.target.value);
                      setLocName("");
                      setWeatherError(null);
                    }}
                    className="w-full h-11 bg-surface-subtle border border-border-hairline rounded-lg px-3.5 text-sm text-foreground placeholder:text-text-muted outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all tabular"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground">{t('longitude', lang)}</label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={lon}
                    placeholder="z. B. 13.40"
                    onChange={(e) => {
                      setLon(e.target.value);
                      setLocName("");
                      setWeatherError(null);
                    }}
                    className="w-full h-11 bg-surface-subtle border border-border-hairline rounded-lg px-3.5 text-sm text-foreground placeholder:text-text-muted outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all tabular"
                  />
                </div>
              </div>
            )}

            {weatherError && (
              <p className="text-xs font-semibold text-urgency-overdue" role="alert">
                {weatherError}
              </p>
            )}

            {(locName || (lat.trim() !== "" && lon.trim() !== "")) && (
              <div className="bg-brand-subtle text-brand p-3 rounded-xl flex items-center justify-between text-xs font-semibold border border-brand-border/40">
                <span>
                  {locName || (lang === "de" ? "Manuelle Koordinaten" : "Custom coordinates")} ({lat}, {lon})
                </span>
              </div>
            )}

            <div className="flex justify-between items-center pt-2">
              <button
                type="button"
                onClick={() => {
                  setWeatherExpert(!weatherExpert);
                  setWeatherError(null);
                }}
                className="text-xs text-text-muted hover:text-brand underline cursor-pointer"
              >
                {weatherExpert ? t('useSimpleSearch', lang) : t('expertMode', lang)}
              </button>
              <button 
                onClick={handleSaveConfig}
                disabled={savingConfig}
                className="bg-brand text-white px-6 py-2.5 rounded-lg font-bold text-xs hover:bg-brand-hover shadow-xs active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
              >
                {savingConfig ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />} {t('save', lang)}
              </button>
            </div>
          </div>
        </section>

        {/* Locations */}
        <section className="bg-surface p-6 md:p-8 rounded-2xl md:rounded-3xl card-elevation border border-border-hairline">
          <h2 className="text-xl font-bold text-foreground mb-1">{t('locationsRooms', lang)}</h2>
          <p className="text-xs text-text-muted mb-6">{t('manageAreas', lang)}</p>
          
          <form onSubmit={handleAddLocation} className="flex gap-2 mb-6">
            <input 
              type="text" 
              value={newLocName} 
              onChange={e => setNewLocName(e.target.value)} 
              placeholder="e.g. Living Room, Office..."
              className="flex-1 h-11 bg-surface border border-border-strong rounded-lg px-3.5 text-sm text-foreground outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all placeholder:text-text-muted"
            />
            <button
              type="submit"
              className="h-11 px-5 rounded-lg bg-brand text-white hover:bg-brand-hover transition-colors font-bold text-xs flex items-center gap-2 cursor-pointer shadow-xs"
            >
              <Plus size={16} /> {t('add', lang)}
            </button>
          </form>

          <div className="space-y-2.5">
            {locations.length === 0 ? (
              <p className="text-xs text-text-muted italic py-6 text-center bg-surface-subtle/50 border border-border-hairline rounded-xl">{t('noLocations', lang)}</p>
            ) : (
              locations.map(loc => (
                <div key={loc.id} className="flex items-center justify-between bg-surface-subtle p-3 px-4 rounded-xl border border-border-hairline">
                  {editLocId === loc.id ? (
                    <div className="flex gap-2 flex-1 mr-4">
                      <input 
                        type="text" 
                        value={editLocName} 
                        onChange={(e) => setEditLocName(e.target.value)}
                        autoFocus
                        className="flex-1 bg-surface border border-border-strong rounded-lg px-2.5 py-1 text-xs outline-none focus:border-brand"
                      />
                      <button onClick={() => handleSaveLocationEdit(loc.id)} className="text-brand p-1 hover:bg-brand-subtle rounded cursor-pointer"><Check size={18}/></button>
                      <button onClick={() => setEditLocId(null)} className="text-text-muted p-1 hover:bg-surface-elevated rounded cursor-pointer"><X size={18}/></button>
                    </div>
                  ) : (
                    <span className="font-semibold text-sm text-foreground">{loc.name}</span>
                  )}
                  
                  {editLocId !== loc.id && (
                    <div className="flex gap-1">
                      <button onClick={() => { setEditLocId(loc.id); setEditLocName(loc.name); }} className="text-text-muted hover:text-brand p-2 rounded-lg hover:bg-brand-subtle transition-colors cursor-pointer">
                        <Edit2 size={15} />
                      </button>
                      <button onClick={() => handleDeleteLocation(loc.id)} className="text-urgency-overdue hover:text-red-600 p-2 rounded-lg hover:bg-urgency-overdue/10 transition-colors cursor-pointer">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </section>

        {/* Smart Home & Plant IDs (before Backup & Restore) */}
        <section className="bg-surface p-6 md:p-8 rounded-2xl md:rounded-3xl card-elevation border border-border-hairline">
          <button
            type="button"
            onClick={handleToggleSmartHome}
            aria-expanded={smartHomeOpen}
            className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
          >
            <div>
              <div className="flex items-center gap-2.5 mb-1 text-brand">
                <Home size={22} aria-hidden="true" />
                <h2 className="text-xl font-bold text-foreground">
                  {lang === "de" ? "Smart Home & Pflanzen-IDs" : "Smart Home & Plant IDs"}
                </h2>
              </div>
              <p className="text-xs text-text-muted">
                {lang === "de"
                  ? "Alle Pflanzen-UUIDs für Home Assistant kopieren oder als CSV/JSON exportieren."
                  : "Copy plant UUIDs for Home Assistant or export the full list as CSV/JSON."}
              </p>
            </div>
            <ChevronDown
              size={20}
              aria-hidden="true"
              className={`shrink-0 text-text-muted group-hover:text-foreground transition-transform duration-200 ${
                smartHomeOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {smartHomeOpen && (
            <div className="mt-6 pt-5 border-t border-border-hairline space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleExportPlantIdsCsv}
                    disabled={!plantIdRows || plantIdRows.length === 0}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold bg-surface-subtle hover:bg-surface-hover border border-border-hairline text-foreground disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    <Download size={14} aria-hidden="true" />
                    <span>CSV Export</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleExportPlantIdsJson}
                    disabled={!plantIdRows || plantIdRows.length === 0}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold bg-surface-subtle hover:bg-surface-hover border border-border-hairline text-foreground disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    <Download size={14} aria-hidden="true" />
                    <span>JSON Export</span>
                  </button>
                </div>

                <Link
                  href="/help#home-assistant"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
                >
                  <HelpCircle size={14} aria-hidden="true" />
                  <span>
                    {lang === "de" ? "Home Assistant Anleitung öffnen" : "Open Home Assistant Guide"}
                  </span>
                </Link>
              </div>

              {loadingPlantIds && (
                <div className="py-6 flex items-center justify-center gap-2 text-xs text-text-muted">
                  <Loader2 size={16} className="animate-spin text-brand" />
                  <span>{lang === "de" ? "Lade Pflanzen-IDs..." : "Loading plant IDs..."}</span>
                </div>
              )}

              {plantIdsError && (
                <p className="text-xs font-semibold text-urgency-overdue" role="alert">
                  {plantIdsError}
                </p>
              )}

              {!loadingPlantIds && plantIdRows && plantIdRows.length === 0 && (
                <p className="text-xs text-text-muted italic py-2">
                  {lang === "de" ? "Noch keine aktiven Pflanzen vorhanden." : "No active plants yet."}
                </p>
              )}

              {!loadingPlantIds && plantIdRows && plantIdRows.length > 0 && (
                <div className="max-h-72 overflow-y-auto divide-y divide-border-hairline rounded-xl border border-border-hairline bg-surface-subtle">
                  {plantIdRows.map((row) => (
                    <div
                      key={row.id}
                      className="px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-foreground truncate">{row.name}</span>
                          <span className="text-[11px] text-text-muted">• {row.location}</span>
                        </div>
                        <p className="font-mono text-[11px] text-text-secondary truncate mt-0.5">
                          {row.id}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyPlantId(row.id)}
                        className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-surface hover:bg-surface-hover border border-border-hairline text-[11px] font-semibold text-foreground transition-colors cursor-pointer"
                        title={lang === "de" ? "ID kopieren" : "Copy ID"}
                      >
                        {copiedPlantId === row.id ? (
                          <>
                            <Check size={12} className="text-brand" aria-hidden="true" />
                            <span className="text-brand">{lang === "de" ? "Kopiert" : "Copied"}</span>
                          </>
                        ) : (
                          <>
                            <Copy size={12} aria-hidden="true" />
                            <span>{lang === "de" ? "Kopieren" : "Copy"}</span>
                          </>
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>

        {/* Backup & Restore */}
        <section className="bg-surface p-6 md:p-8 rounded-2xl md:rounded-3xl card-elevation border border-border-hairline">
          <div className="flex items-center gap-2.5 mb-1 text-brand">
            <Database size={22} />
            <h2 className="text-xl font-bold text-foreground">{t('backupAndRestore', lang)}</h2>
          </div>
          <p className="text-xs text-text-muted mb-6">
            {t('backupDesc', lang)}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Download Backup */}
            <div className="p-5 bg-surface-subtle border border-border-hairline rounded-xl flex flex-col justify-between gap-4">
              <div>
                <h3 className="font-bold text-xs text-foreground mb-1 flex items-center gap-1.5">
                  <Download size={15} className="text-brand" />
                  <span>{t('downloadBackup', lang)}</span>
                </h3>
                <p className="text-[11px] text-text-muted leading-relaxed">
                  {lang === 'de' ? 'Erstellt ein komprimiertes ZIP mit allen Pflanzen, Räumen, Historien und deinen hochgeladenen Fotos.' : 'Creates a compressed ZIP archive containing all plants, locations, history logs, and uploaded photos.'}
                </p>
              </div>
              <a
                href="/api/backup/export"
                download
                className="inline-flex items-center justify-center gap-2 bg-brand hover:bg-brand-hover text-white px-4 py-2.5 rounded-lg text-xs font-bold shadow-xs transition-all active:scale-95"
              >
                <Download size={15} />
                <span>{t('downloadBackup', lang)}</span>
              </a>
            </div>

            {/* Restore Backup */}
            <div className="p-5 bg-surface-subtle border border-border-hairline rounded-xl flex flex-col justify-between gap-4">
              <div>
                <h3 className="font-bold text-xs text-foreground mb-1 flex items-center gap-1.5">
                  <Upload size={15} className="text-amber-600 dark:text-amber-400" />
                  <span>{t('restoreBackup', lang)}</span>
                </h3>
                <p className="text-[11px] text-text-muted leading-relaxed">
                  {lang === 'de' ? 'Stelle einen früheren Stand aus einer zuvor erstellten ZIP-Datei wieder her.' : 'Restore a previous state from a previously generated ZIP backup.'}
                </p>
              </div>
              <div>
                <label className={`inline-flex items-center justify-center gap-2 w-full bg-surface hover:bg-surface-elevated border border-border-hairline text-foreground px-4 py-2.5 rounded-lg text-xs font-bold shadow-xs transition-all active:scale-95 cursor-pointer ${restoringBackup ? 'opacity-50 pointer-events-none' : ''}`}>
                  {restoringBackup ? <Loader2 size={15} className="animate-spin text-brand" /> : <Upload size={15} />}
                  <span>{restoringBackup ? t('restoring', lang) : t('selectBackupZip', lang)}</span>
                  <input
                    ref={backupFileInputRef}
                    type="file"
                    accept=".zip,application/zip"
                    disabled={restoringBackup}
                    onChange={handleRestoreBackupFile}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Media Storage & Existing Photo Optimization */}
          <div className="mt-4 p-5 bg-surface-subtle border border-border-hairline rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="font-bold text-xs text-foreground flex items-center gap-1.5">
                <ImageIcon size={15} className="text-brand" aria-hidden="true" />
                <span>{t('mediaOptimizationTitle', lang)}</span>
              </h3>
              <p className="text-[11px] text-text-secondary max-w-2xl leading-relaxed">
                {t('mediaOptimizationDesc', lang)}
              </p>
              {mediaStats === null && !mediaError && (
                <p className="text-[11px] text-text-muted">
                  {lang === 'de' ? 'Medien-Status wird geladen...' : 'Loading media status...'}
                </p>
              )}
              {mediaStats !== null && (
                <p className="text-[11px] font-semibold text-foreground tabular">
                  {mediaStats.fileCount === 0
                    ? lang === 'de'
                      ? 'Noch keine hochgeladenen Fotos vorhanden.'
                      : 'No uploaded photos yet.'
                    : lang === 'de'
                    ? `Aktuell gespeichert: ${mediaStats.fileCount} Fotos (${formatBytes(mediaStats.totalBytes)})`
                    : `Currently stored: ${mediaStats.fileCount} photos (${formatBytes(mediaStats.totalBytes)})`}
                </p>
              )}
              {mediaError && (
                <p className="text-[11px] font-semibold text-urgency-overdue" role="alert">
                  {mediaError}
                </p>
              )}
              {optimizeResult && (
                <p className="text-[11px] font-semibold text-status-success">
                  {optimizeResult.optimized > 0
                    ? lang === 'de'
                      ? `Fertig: ${optimizeResult.optimized} von ${optimizeResult.scanned} Fotos optimiert (${formatBytes(optimizeResult.savedBytes)} gespart).`
                      : `Done: optimized ${optimizeResult.optimized} of ${optimizeResult.scanned} photos (saved ${formatBytes(optimizeResult.savedBytes)}).`
                    : lang === 'de'
                    ? `Alle ${optimizeResult.scanned} Fotos sind bereits optimal.`
                    : `All ${optimizeResult.scanned} photos are already optimized.`}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={handleOptimizeImages}
              disabled={optimizingImages || mediaStats === null || mediaStats.fileCount === 0}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 bg-brand hover:bg-brand-hover disabled:opacity-50 disabled:cursor-not-allowed text-text-onBrand px-4 py-2.5 rounded-lg text-xs font-bold shadow-xs transition-all active:scale-95 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {optimizingImages ? <Loader2 size={15} className="animate-spin" aria-hidden="true" /> : <ImageIcon size={15} aria-hidden="true" />}
              <span>{optimizingImages ? t('optimizingImages', lang) : t('optimizeImagesBtn', lang)}</span>
            </button>
          </div>
        </section>

        {/* Security & Session */}
        {authRequired && (
          <section className="bg-surface p-6 md:p-8 rounded-2xl md:rounded-3xl card-elevation border border-border-hairline">
            <div className="flex items-center gap-2.5 mb-1">
              <ShieldCheck className="text-brand" size={22} />
              <h2 className="text-xl font-bold text-foreground">
                {lang === "de" ? "Sicherheit & Sitzung" : "Security & Session"}
              </h2>
            </div>
            <p className="text-xs text-text-muted mb-6">
              {lang === "de"
                ? "PlantStack ist durch ein API-Secret geschützt. Sie sind aktuell authentifiziert."
                : "PlantStack is protected with an API secret. You are currently authenticated."}
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border border-border-hairline bg-surface-subtle rounded-xl gap-4">
              <div>
                <h3 className="font-bold text-xs text-foreground mb-0.5">
                  {lang === "de" ? "Aktive Sitzung" : "Active Session"}
                </h3>
                <p className="text-[11px] text-text-muted max-w-2xl">
                  {lang === "de"
                    ? "Beendet Ihre Browser-Sitzung und leitet zum Sperrbildschirm weiter."
                    : "Terminates your browser session and redirects to the lock screen."}
                </p>
              </div>
              <button
                onClick={handleLogout}
                disabled={loggingOut}
                className="bg-surface-elevated hover:bg-surface border border-border-hairline text-foreground px-4 py-2 rounded-lg text-xs font-bold shadow-xs transition-all shrink-0 flex items-center gap-1.5 cursor-pointer"
              >
                {loggingOut ? <Loader2 size={14} className="animate-spin text-brand" /> : <LogOut size={14} />}
                <span>{lang === "de" ? "Abmelden" : "Log out"}</span>
              </button>
            </div>
          </section>
        )}

        {/* Privacy & Data */}
        <section className="bg-surface p-6 md:p-8 rounded-2xl md:rounded-3xl card-elevation border border-urgency-overdue/20">
          <h2 className="text-xl font-bold mb-1 text-urgency-overdue">{t('privacyData', lang)}</h2>
          <p className="text-xs text-text-muted mb-6">
            {t('warningCannotUndo', lang)}
          </p>

          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border border-urgency-overdue/20 bg-urgency-overdue/5 rounded-xl gap-4">
              <div>
                <h3 className="font-bold text-xs text-urgency-overdue mb-0.5">{t('resetStatsHistory', lang)}</h3>
                <p className="text-[11px] text-text-muted max-w-2xl">
                  {t('resetStatsHistoryDesc', lang)}
                </p>
              </div>
              <button 
                onClick={handleResetStats}
                disabled={resettingStats}
                className="bg-urgency-overdue hover:bg-red-600 text-white px-4 py-2 rounded-lg text-xs font-bold shadow-xs transition-colors shrink-0 flex items-center gap-1.5 cursor-pointer"
              >
                {resettingStats ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
                {t('resetStatsBtn', lang)}
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border border-urgency-overdue/20 bg-urgency-overdue/5 rounded-xl gap-4">
              <div>
                <h3 className="font-bold text-xs text-urgency-overdue mb-0.5">{t('resetAllBadges', lang)}</h3>
                <p className="text-[11px] text-text-muted max-w-2xl">
                  {t('resetAllBadgesDesc', lang)}
                </p>
              </div>
              <button 
                onClick={handleResetBadges}
                disabled={resettingBadges}
                className="bg-urgency-overdue hover:bg-red-600 text-white px-4 py-2 rounded-lg text-xs font-bold shadow-xs transition-colors shrink-0 flex items-center gap-1.5 cursor-pointer"
              >
                {resettingBadges ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
                {t('resetBadgesBtn', lang)}
              </button>
            </div>
          </div>
        </section>

      </div>

      {/* Floating Notification Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 bg-surface border border-border-hairline text-foreground px-4 py-2.5 rounded-xl shadow-2xl animate-in fade-in slide-in-from-bottom-3 duration-200">
          <CheckCircle2 size={16} className="text-brand shrink-0" />
          <span className="text-xs font-semibold">{toastMessage}</span>
          <button
            onClick={() => setToastMessage(null)}
            className="text-text-muted hover:text-foreground p-0.5 ml-1 cursor-pointer"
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
