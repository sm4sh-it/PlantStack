"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Plant, Location } from "@prisma/client";
import {
  X,
  Search,
  Loader2,
  Check,
  AlertTriangle,
  Camera,
  Droplet,
  FlaskConical,
  BugOff,
  SprayCan,
  Trash2,
  Sun,
  ChevronDown,
  Thermometer,
  CloudRain,
} from "lucide-react";
import Image from "next/image";
import InfoTooltip from "@/components/InfoTooltip";
import { t } from "@/lib/i18n";
import { compressImageForUpload } from "@/lib/imageClient";
import {
  isCanonicalSunlightTier,
  resolvePlantSunlightTextOnly,
  SUNLIGHT_TIERS,
  SunlightTier,
} from "@/lib/sunlight";

type PlantFormProps = {
  initialData?: Plant & {
    location?: Location;
    locationType?: string;
    pruningInfo?: string | null;
    minTemp?: number | null;
    maxTemp?: number | null;
    minHumidity?: number | null;
  };
  lang: string;
  onSave: () => void;
  onCancel: () => void;
};

export default function PlantForm({ initialData, lang, onSave, onCancel }: PlantFormProps) {
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    searchAlias: (initialData as any)?.alias || "",
    scientificName: initialData?.scientificName || "",
    wateringInfo: initialData?.wateringInfo || "",
    sunlightInfo: initialData?.sunlightInfo || "",
    minTemp:
      initialData?.minTemp !== null && initialData?.minTemp !== undefined
        ? String(initialData.minTemp)
        : "",
    maxTemp:
      initialData?.maxTemp !== null && initialData?.maxTemp !== undefined
        ? String(initialData.maxTemp)
        : "",
    minHumidity:
      initialData?.minHumidity !== null && initialData?.minHumidity !== undefined
        ? String(initialData.minHumidity)
        : "",
    locationId: initialData?.locationId || "",
    waterInterval: initialData?.waterInterval || 7,
    fertilizerInterval: initialData?.fertilizerInterval || "",
    bugInterval: initialData?.bugInterval || "",
    fungusInterval: initialData?.fungusInterval || "",
    locationType: initialData?.locationType || "INDOOR",
    plantType: (initialData as any)?.plantType || "Zierpflanze",
    placement: (initialData as any)?.placement || "Drinnen",
    pruningInfo: initialData?.pruningInfo || "",
    apiId: (initialData as any)?.apiId || "",
    origin: (initialData as any)?.origin || "",
    notes: initialData?.notes || "",
    imagePath: initialData?.imagePath || "",
  });

  const [locations, setLocations] = useState<Location[]>([]);
  const [lightTier, setLightTier] = useState<SunlightTier | "">(() => {
    const resolved = resolvePlantSunlightTextOnly(initialData?.sunlightInfo);
    return resolved.tier === "unknown" ? "" : resolved.tier;
  });
  const [showClimateDetails, setShowClimateDetails] = useState(false);
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    initialData?.imagePath ? `/api/images/${initialData.imagePath}` : null
  );
  const [isDragging, setIsDragging] = useState(false);

  const [searching, setSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchInfoMessage, setSearchInfoMessage] = useState<string | null>(null);

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("/api/locations")
      .then((res) => res.json())
      .then((data) => {
        setLocations(data);
        if (!formData.locationId && data.length > 0) {
          setFormData((prev) => ({ ...prev, locationId: data[0].id }));
        }
      })
      .catch(console.error);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (showDropdown) {
          setShowDropdown(false);
        } else {
          onCancel();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onCancel, showDropdown]);

  const executeSearch = async (queryText: string) => {
    if (!queryText || queryText.trim().length < 2) {
      setSearchResults([]);
      setShowDropdown(false);
      setSearchInfoMessage(null);
      return;
    }
    setSearching(true);
    setSearchInfoMessage(null);
    setErrorMessage(null);
    try {
      const res = await fetch(`/api/openplantbook/search?q=${encodeURIComponent(queryText)}&lang=${lang}`);
      const data = await res.json();
      if (data && data.results && data.results.length > 0) {
        setSearchResults(data.results.slice(0, 8));
        setShowDropdown(true);
      } else {
        setSearchResults([]);
        setShowDropdown(false);
        setSearchInfoMessage(
          lang === "de"
            ? "Keine passende Vorlage gefunden. Du kannst alle Werte frei selbst eintragen."
            : "No template found. You can enter all care values manually."
        );
      }
    } catch (e) {
      console.warn("Search fetch failed:", e);
      setSearchResults([]);
      setShowDropdown(false);
    } finally {
      setSearching(false);
    }
  };

  const handleSearchOpenPlantbook = async () => {
    executeSearch(formData.searchAlias);
  };

  const handleSelectResult = async (plantInfo: any) => {
    setSearching(true);
    setShowDropdown(false);
    setSearchResults([]);
    setSearchInfoMessage(null);
    setErrorMessage(null);
    try {
      const res = await fetch(`/api/openplantbook/detail?pid=${encodeURIComponent(plantInfo.pid)}&lang=${lang}`);
      const details = await res.json();

      let waterDays = 7;
      if (details.watering_interval_days) {
        waterDays = details.watering_interval_days;
      } else {
        if (details.min_soil_moist > 40) waterDays = 3;
        else if (details.min_soil_moist < 15) waterDays = 14;
      }

      const sunlightText = details.sunlight_text
        ? details.sunlight_text
        : `${details.min_light_lux || 0} - ${details.max_light_lux || 0} Lux | ${t("temperature", lang)}: ${details.min_temp || 0} - ${details.max_temp || 0} °C`;
      const nextTier = isCanonicalSunlightTier(details.sunlight)
        ? details.sunlight
        : resolvePlantSunlightTextOnly(sunlightText).tier;
      setLightTier(nextTier === "unknown" ? "" : nextTier);
      const wateringText = details.watering_text
        ? details.watering_text
        : (details.watering_interval_days
          ? `${t("watering", lang)}: ~${details.watering_interval_days} ${t("days", lang)}`
          : `${t("soilMoisture", lang)}: ${details.min_soil_moist || 0} - ${details.max_soil_moist || 0}% | ${t("humidity", lang)}: ${details.min_env_humid || 0} - ${details.max_env_humid || 0}%`);

      setFormData((prev) => ({
        ...prev,
        // Vorbelegung des Namens NUR wenn das Namensfeld noch leer ist
        name: prev.name.trim() === "" ? (details.alias || plantInfo.alias || prev.name) : prev.name,
        searchAlias: details.alias || plantInfo.alias || prev.searchAlias,
        scientificName: details.display_pid || plantInfo.display_pid || prev.scientificName,
        wateringInfo: wateringText,
        sunlightInfo: sunlightText,
        minTemp: details.min_temp != null ? String(details.min_temp) : prev.minTemp,
        maxTemp: details.max_temp != null ? String(details.max_temp) : prev.maxTemp,
        minHumidity: details.min_env_humid != null ? String(details.min_env_humid) : prev.minHumidity,
        apiId: plantInfo.pid || prev.apiId,
        origin: details.origin || details.Origin || prev.origin,
        plantType: plantInfo.pid && plantInfo.pid.startsWith("crop_") ? "Nutzpflanze" : "Zierpflanze",
        waterInterval: waterDays,
        fertilizerInterval:
          details.fertilizer_interval_days === null || details.fertilizer_interval_days === 0
            ? ""
            : details.fertilizer_interval_days
              ? details.fertilizer_interval_days
              : prev.fertilizerInterval,
        pruningInfo: details.pruning_month
          ? Array.isArray(details.pruning_month)
            ? details.pruning_month.join(", ")
            : details.pruning_month
          : prev.pruningInfo,
      }));
    } catch (e) {
      console.error(e);
      setErrorMessage(
        lang === "de" ? "Pflanzendetails konnten nicht geladen werden." : "Failed to fetch plant details"
      );
    } finally {
      setSearching(false);
    }
  };

  const handleSelectLightTier = (tier: SunlightTier) => {
    if (tier === lightTier) {
      if (!formData.apiId && isCanonicalSunlightTier(formData.sunlightInfo)) {
        setLightTier("");
        setFormData((prev) => ({ ...prev, sunlightInfo: "" }));
      }
      return;
    }
    setLightTier(tier);
    setFormData((prev) => ({ ...prev, sunlightInfo: tier }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setPreviewUrl(null);
    setFormData((prev) => ({ ...prev, imagePath: "" }));
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.locationId) {
      setErrorMessage(
        lang === "de" ? "Bitte wähle zuerst einen Raum/Standort aus!" : "Please select a location first!"
      );
      return;
    }

    setLoading(true);
    setErrorMessage(null);

    let uploadedImagePath = formData.imagePath;
    if (imageFile) {
      const uploadData = new FormData();
      const preparedFile = await compressImageForUpload(imageFile);
      uploadData.append("file", preparedFile);
      try {
        const upRes = await fetch("/api/upload", { method: "POST", body: uploadData });
        const upData = await upRes.json().catch(() => ({}));
        if (!upRes.ok) {
          setErrorMessage(
            upData.error ||
              (lang === "de" ? "Foto-Upload fehlgeschlagen" : "Photo upload failed")
          );
          setLoading(false);
          return;
        }
        if (upData.filename) {
          uploadedImagePath = upData.filename;
        }
      } catch (err) {
        console.error("Upload failed", err);
        setErrorMessage(lang === "de" ? "Foto-Upload fehlgeschlagen" : "Photo upload failed");
        setLoading(false);
        return;
      }
    }

    const payload = {
      ...formData,
      alias: formData.searchAlias,
      imagePath: uploadedImagePath,
    };

    try {
      const url = initialData ? `/api/plants/${initialData.id}` : "/api/plants";
      const method = initialData ? "PUT" : "POST";

      await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      onSave();
    } catch (error) {
      console.error(error);
      setErrorMessage(lang === "de" ? "Fehler beim Speichern der Pflanze." : "Failed to save plant");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="plant-form-title"
      onClick={onCancel}
      className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-surface w-full max-w-2xl rounded-2xl md:rounded-3xl shadow-2xl border border-border-hairline overflow-hidden flex flex-col max-h-[92vh] my-auto animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-border-hairline flex justify-between items-center bg-surface">
          <div>
            <h2 id="plant-form-title" className="text-lg sm:text-xl font-bold text-foreground">
              {initialData
                ? lang === "de"
                  ? "Pflanze bearbeiten"
                  : "Edit Plant"
                : t("addPlant", lang)}
            </h2>
            <p className="text-xs text-text-muted mt-0.5">
              {lang === "de"
                ? "Pflanzendaten, Standort und individuelle Pflegeregler"
                : "Plant parameters, location and custom care schedules"}
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="w-9 h-9 rounded-lg hover:bg-surface-subtle text-text-muted hover:text-foreground flex items-center justify-center transition-colors cursor-pointer"
            aria-label={t("close", lang)}
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <div className="p-5 sm:p-6 md:p-8 overflow-y-auto flex-1 space-y-6">
          {/* Error Banner */}
          {errorMessage && (
            <div className="p-3.5 bg-urgency-overdue/10 border border-urgency-overdue/25 rounded-xl flex items-center justify-between text-xs text-urgency-overdue animate-in fade-in">
              <div className="flex items-center gap-2.5 font-semibold">
                <AlertTriangle size={16} className="shrink-0" />
                <span>{errorMessage}</span>
              </div>
              <button
                type="button"
                onClick={() => setErrorMessage(null)}
                className="p-1 hover:opacity-75 rounded-lg cursor-pointer"
                aria-label="Close error"
              >
                <X size={14} />
              </button>
            </div>
          )}

          <form id="plant-form" onSubmit={handleSubmit} className="space-y-6">
            {/* 1. Pflanzenfoto Upload */}
            <div className="space-y-1.5">
              <div className="h-5 flex items-center gap-1.5">
                <label className="text-xs font-bold text-text-secondary leading-none">
                  {lang === "de" ? "Pflanzenfoto" : "Plant Photo"}
                </label>
                <InfoTooltip
                  align="left"
                  text={
                    lang === "de"
                      ? "Optionales Titelbild für deine Pflanzenkarte und das Profil."
                      : "Optional cover photo for your plant card and profile."
                  }
                />
              </div>

              {previewUrl ? (
                <div className="p-3 bg-surface-subtle rounded-xl border border-border-hairline flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-surface shrink-0 shadow-xs">
                      <Image src={previewUrl} alt="Preview" fill className="object-cover" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-foreground truncate">
                        {imageFile ? imageFile.name : formData.name || "Foto gespeichert"}
                      </p>
                      <p className="text-[11px] text-text-muted mt-0.5">
                        {imageFile
                          ? `${(imageFile.size / 1024 / 1024).toFixed(2)} MB • Bereit zum Speichern`
                          : lang === "de"
                          ? "Aktuelles Hauptfoto aktiv"
                          : "Current primary photo active"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-3 py-1.5 rounded-lg bg-surface hover:bg-surface-elevated text-text-secondary hover:text-foreground text-xs font-semibold border border-border-hairline transition-colors cursor-pointer"
                    >
                      {lang === "de" ? "Ändern" : "Change"}
                    </button>
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      className="p-1.5 rounded-lg hover:bg-status-danger/10 text-text-muted hover:text-status-danger transition-colors cursor-pointer"
                      title={lang === "de" ? "Foto entfernen" : "Remove photo"}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ) : (
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`p-5 rounded-2xl border-2 border-dashed text-center cursor-pointer transition-colors group ${
                    isDragging
                      ? "border-brand bg-brand-subtle/40"
                      : "border-border-strong hover:border-brand bg-surface-subtle/50 hover:bg-surface-subtle"
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-surface border border-border-hairline flex items-center justify-center mx-auto mb-2 text-text-muted group-hover:text-brand transition-colors">
                    <Camera size={20} />
                  </div>
                  <p className="text-xs font-bold text-text-primary">
                    {lang === "de" ? "Foto hier hineinziehen oder klicken" : "Drag photo here or click to upload"}
                  </p>
                  <p className="text-[10px] text-text-muted mt-0.5">
                    {lang === "de"
                      ? "JPG, PNG oder WebP bis 10 MB"
                      : "JPG, PNG, or WebP up to 10 MB"}
                  </p>
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
            </div>

            {/* 2. Basisdaten (Pflanzenname & Vorlagen-Suche) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
              {/* Name Input (44px) - Freier Rufname */}
              <div className="space-y-1.5">
                <div className="h-5 flex items-center gap-1.5">
                  <label className="text-xs font-bold text-text-primary leading-none">
                    {lang === "de" ? "Pflanzenname *" : "Plant Name *"}
                  </label>
                  <InfoTooltip
                    align="left"
                    text={
                      lang === "de"
                        ? "Individueller Rufname oder Standort deiner Pflanze, z. B. „Monstera im Büro“."
                        : "Custom nickname or spot for your plant, e.g. \"Office Monstera\"."
                    }
                  />
                </div>
                <input
                  required
                  type="text"
                  className="w-full h-11 bg-surface border border-border-strong rounded-lg px-3.5 text-sm text-foreground outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all placeholder:text-text-muted"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={lang === "de" ? "z. B. Monstera im Büro, Frieda..." : "e.g. Office Monstera..."}
                />
              </div>

              {/* Plant Search & Preset Dropdown (44px) */}
              <div className="space-y-1.5 relative">
                <div className="h-5 flex items-center gap-1.5">
                  <label className="text-xs font-bold text-text-primary leading-none">
                    {lang === "de" ? "Art / Vorlage finden (optional)" : "Species / Care Template (optional)"}
                  </label>
                  <InfoTooltip
                    align="right"
                    text={
                      lang === "de"
                        ? "Durchsucht den lokalen Pflanzenkatalog und Open Plantbook. Eine Auswahl füllt Intervalle, Lichtbedarf und Klimadaten automatisch vor."
                        : "Searches the built-in plant catalog and Open Plantbook. Selecting a match pre-fills care intervals, light level, and climate specs."
                    }
                  />
                </div>
                <div className="flex gap-2 relative">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      className="w-full h-11 bg-surface border border-border-strong rounded-lg pl-3.5 pr-8 text-sm text-foreground outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all placeholder:text-text-muted"
                      value={formData.searchAlias}
                      onChange={(e) => {
                        const val = e.target.value;
                        setFormData({ ...formData, searchAlias: val });
                        if (val.trim().length >= 2) {
                          executeSearch(val);
                        } else {
                          setSearchResults([]);
                          setShowDropdown(false);
                          setSearchInfoMessage(null);
                        }
                      }}
                      onFocus={() => {
                        if (searchResults.length > 0) setShowDropdown(true);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          executeSearch(formData.searchAlias);
                        }
                      }}
                      placeholder={lang === "de" ? "z. B. Monstera, Friedenslilie, Bogenhanf..." : "e.g. Monstera, Peace Lily..."}
                    />
                    {formData.searchAlias && (
                      <button
                        type="button"
                        onClick={() => {
                          setFormData({ ...formData, searchAlias: "" });
                          setSearchResults([]);
                          setShowDropdown(false);
                          setSearchInfoMessage(null);
                        }}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-foreground cursor-pointer p-1"
                        aria-label="Clear search"
                      >
                        <X size={14} />
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleSearchOpenPlantbook}
                    disabled={searching || !formData.searchAlias.trim()}
                    className="h-11 w-11 rounded-lg bg-surface-subtle hover:bg-brand hover:text-white border border-border-strong text-text-secondary hover:border-brand transition-colors shrink-0 flex items-center justify-center cursor-pointer disabled:opacity-50"
                    title={lang === "de" ? "In Datenbank suchen" : "Search in Database"}
                  >
                    {searching ? <Loader2 size={17} className="animate-spin" /> : <Search size={17} />}
                  </button>
                </div>

                {/* Floating Suggestions Dropdown (ABSOLUTE POSITIONED - ZERO CLS!) */}
                {showDropdown && searchResults.length > 0 && (
                  <div className="absolute top-full left-0 right-0 z-30 mt-1 bg-surface border border-border-strong rounded-xl shadow-2xl overflow-hidden divide-y divide-border-hairline animate-in fade-in slide-in-from-top-1 max-h-72 overflow-y-auto">
                    {searchResults.map((res: any) => (
                      <div
                        key={res.pid}
                        onClick={() => handleSelectResult(res)}
                        className="p-3 hover:bg-surface-subtle cursor-pointer flex items-center justify-between transition-colors group"
                      >
                        <div className="min-w-0 pr-3">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-xs font-bold text-text-primary truncate">
                              {res.alias || res.display_pid}
                            </span>
                            {res.source === "houseplant" && (
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-brand/10 text-brand font-semibold shrink-0">
                                {lang === "de" ? "Zimmerpflanze" : "Houseplant"}
                              </span>
                            )}
                            {res.source === "crop" && (
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 font-semibold shrink-0">
                                {lang === "de" ? "Nutzpflanze" : "Crop"}
                              </span>
                            )}
                            {res.pet_toxic === false && (
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 font-medium shrink-0" title={lang === "de" ? "Ungiftig für Haustiere" : "Pet safe"}>
                                🐾 {lang === "de" ? "Tierfreundlich" : "Pet safe"}
                              </span>
                            )}
                            {res.pet_toxic === true && (
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-600 font-medium shrink-0" title={lang === "de" ? "Giftig für Haustiere" : "Toxic to pets"}>
                                ⚠️ {lang === "de" ? "Giftig" : "Toxic"}
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-text-muted italic truncate mt-0.5">
                            {res.display_pid}
                          </div>
                        </div>
                        <span className="text-[11px] text-brand font-semibold px-2 py-0.5 rounded-md bg-brand-subtle shrink-0 group-hover:bg-brand group-hover:text-white transition-colors">
                          {lang === "de" ? "Übernehmen" : "Apply"}
                        </span>
                      </div>
                    ))}
                    <div className="p-1.5 bg-surface-subtle text-right">
                      <button
                        type="button"
                        onClick={() => setShowDropdown(false)}
                        className="text-xs text-text-muted hover:text-foreground px-2 py-1 cursor-pointer"
                      >
                        {t("close", lang)}
                      </button>
                    </div>
                  </div>
                )}

                {/* Friendly hint when no template found */}
                {searchInfoMessage && !searching && (
                  <p className="text-[11px] text-text-muted px-0.5">
                    {searchInfoMessage}
                  </p>
                )}

                {/* Scientific Name Confirmation Badge */}
                {formData.scientificName && (
                  <p className="text-[11px] text-brand font-medium italic px-0.5 flex items-center gap-1">
                    <Check size={13} className="text-emerald-500 shrink-0" />
                    <span className="truncate">{formData.scientificName}</span>
                  </p>
                )}
              </div>
            </div>

            {/* 3. Standort & Umgebung Grid */}
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                {/* Left: Umgebung (Placement) */}
                <div className="space-y-1.5">
                  <div className="h-5 flex items-center gap-1.5">
                    <label className="text-xs font-bold text-text-primary leading-none">
                      {t("environmentAndRoom", lang)} *
                    </label>
                    <InfoTooltip align="left" text={t("environmentTooltip", lang)} />
                  </div>

                  <div className="grid grid-cols-3 gap-1 bg-surface-subtle p-1 rounded-lg w-full h-11 border border-border-strong">
                    {[
                      { label: t("indoorPlacement", lang), value: "Drinnen" },
                      { label: t("outdoorOpen", lang), value: "Draußen" },
                      { label: t("outdoorCovered", lang), value: "Balkon" },
                    ].map((p) => (
                      <button
                        key={p.value}
                        type="button"
                        onClick={() =>
                          setFormData({
                            ...formData,
                            placement: p.value,
                            locationType: p.value === "Drinnen" ? "INDOOR" : "OUTDOOR",
                          })
                        }
                        className={`px-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer truncate ${
                          formData.placement === p.value
                            ? "bg-surface shadow-xs text-brand font-bold"
                            : "text-text-secondary hover:text-foreground"
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Right: Raum (Location) */}
                <div className="space-y-1.5">
                  <div className="h-5 flex items-center gap-1.5">
                    <label className="text-xs font-bold text-text-primary leading-none">
                      {t("rooms", lang)} *
                    </label>
                    <InfoTooltip
                      align="right"
                      text={
                        lang === "de"
                          ? "Ordnet deine Pflanze einem Raum oder Bereich zu. Neue Räume kannst du unter Einstellungen → Räume anlegen."
                          : "Assigns your plant to a room or area. You can create new rooms in Settings → Locations & Rooms."
                      }
                    />
                  </div>
                  <select
                    required
                    className="w-full h-11 bg-surface border border-border-strong rounded-lg px-3.5 text-sm text-foreground outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all cursor-pointer"
                    value={formData.locationId}
                    onChange={(e) => setFormData({ ...formData, locationId: e.target.value })}
                  >
                    <option value="" disabled>
                      {lang === "de" ? "Raum wählen..." : "Select Room..."}
                    </option>
                    {locations.map((loc) => (
                      <option key={loc.id} value={loc.id}>
                        {loc.name}
                      </option>
                    ))}
                  </select>
                  {locations.length === 0 && (
                    <p className="text-[11px] text-text-muted px-0.5">
                      {lang === "de" ? "Noch kein Raum vorhanden – " : "No rooms yet — "}
                      <Link href="/settings" onClick={onCancel} className="text-brand font-semibold hover:underline">
                        {lang === "de" ? "in den Einstellungen anlegen" : "create one in Settings"}
                      </Link>
                    </p>
                  )}
                </div>
              </div>

              {/* Klassifizierung (Bündig auf voller Formularbreite) */}
              <div className="space-y-1.5">
                <div className="h-5 flex items-center gap-1.5">
                  <label className="text-xs font-bold text-text-primary leading-none">
                    {t("classification", lang)} *
                  </label>
                  <InfoTooltip align="left" text={t("classificationTooltip", lang)} />
                </div>

                <div className="flex bg-surface-subtle p-1 rounded-lg w-full h-11 border border-border-strong">
                  {["Zierpflanze", "Nutzpflanze"].map((tVal) => (
                    <button
                      key={tVal}
                      type="button"
                      onClick={() => setFormData({ ...formData, plantType: tVal })}
                      className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                        formData.plantType === tVal
                          ? "bg-surface shadow-xs text-brand font-bold"
                          : "text-text-secondary hover:text-foreground"
                      }`}
                    >
                      {tVal === "Zierpflanze" ? t("decorative", lang) : t("edibleHerbs", lang)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 4. Optionale Botanik-, Licht-, Klima- & Pflegehinweise */}
            <div className="rounded-xl border border-border-hairline bg-surface-subtle/50 overflow-visible">
              <div className="flex items-center justify-between gap-2 px-4 py-3">
                <div className="flex items-center gap-1.5 min-w-0">
                  <button
                    type="button"
                    aria-expanded={showClimateDetails}
                    onClick={() => setShowClimateDetails((prev) => !prev)}
                    className="inline-flex items-center gap-2 text-xs font-bold text-text-primary hover:text-brand transition-colors cursor-pointer text-left"
                  >
                    <Sun size={14} className="text-care-sun shrink-0" aria-hidden="true" />
                    <span>
                      {lang === "de"
                        ? "Licht, Klima & Gießhinweis (optional)"
                        : "Light, Climate & Care Details (optional)"}
                    </span>
                    <ChevronDown
                      size={15}
                      aria-hidden="true"
                      className={`text-text-muted transition-transform duration-200 ${
                        showClimateDetails ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <InfoTooltip
                    align="left"
                    text={
                      lang === "de"
                        ? "Falls deine Pflanze nicht über die Vorlagensuche gefunden wurde (oder auf dem Pflanzenstecker genauere Angaben stehen), kannst du hier Lichtbedarf, Temperaturbereich, Luftfeuchtigkeit und Gießhinweise manuell eintragen – statt Standardwerte zu raten."
                        : "If no template matched your plant (or you have care tag specs), enter light level, temperature range, humidity, and watering notes manually here so the details view shows your real values."
                    }
                  />
                </div>
                {(lightTier || formData.minTemp || formData.maxTemp || formData.minHumidity || formData.wateringInfo) && (
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-brand/10 text-brand shrink-0">
                    {lang === "de" ? "Ausgefüllt" : "Filled"}
                  </span>
                )}
              </div>

              {showClimateDetails && (
                <div className="px-4 pb-4 pt-1 space-y-3">
                  {/* Lichtbedarf (4 Stufen) */}
                  <div className="space-y-1.5">
                    <div className="h-5 flex items-center gap-1.5">
                      <Sun size={12} className="text-care-sun shrink-0" aria-hidden="true" />
                      <label id="plant-sunlight-label" className="text-[11px] font-bold text-text-secondary leading-none">
                        {t("sunlight", lang)}
                      </label>
                      <InfoTooltip
                        align="left"
                        text={
                          lang === "de"
                            ? "Wird bei Auswahl einer Art/Vorlage automatisch gesetzt. Falls deine Pflanze nicht in der Datenbank gefunden wurde (oder an einem anderen Platz steht), kannst du den Lichtbedarf hier frei für deine Übersicht eintragen."
                            : "Pre-filled when choosing a template. If your plant was not found in the database (or sits in a different spot), you can record its light needs here for your own reference."
                        }
                      />
                    </div>

                    <div
                      role="group"
                      aria-labelledby="plant-sunlight-label"
                      className="grid grid-cols-2 sm:grid-cols-4 gap-1 bg-surface p-1 rounded-lg w-full border border-border-strong"
                    >
                      {SUNLIGHT_TIERS.map((tierVal) => {
                        const isSelected = lightTier === tierVal;
                        return (
                          <button
                            key={tierVal}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => handleSelectLightTier(tierVal)}
                            className={`min-h-[44px] sm:min-h-[36px] px-2 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                              isSelected
                                ? "bg-surface-subtle shadow-xs text-brand font-bold"
                                : "text-text-secondary hover:text-foreground"
                            }`}
                          >
                            {t(tierVal, lang)}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-text-secondary flex items-center gap-1">
                        <Thermometer size={12} className="text-emerald-500" aria-hidden="true" />
                        <span>{lang === "de" ? "Min. Temp. (°C)" : "Min Temp (°C)"}</span>
                      </label>
                      <input
                        type="number"
                        min={-30}
                        max={60}
                        value={formData.minTemp}
                        onChange={(e) => setFormData({ ...formData, minTemp: e.target.value })}
                        placeholder={lang === "de" ? "z. B. 16" : "e.g. 16"}
                        className="w-full h-10 bg-surface border border-border-strong rounded-lg px-3 text-sm text-foreground outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 tabular transition-all placeholder:text-text-muted"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-text-secondary flex items-center gap-1">
                        <Thermometer size={12} className="text-emerald-500" aria-hidden="true" />
                        <span>{lang === "de" ? "Max. Temp. (°C)" : "Max Temp (°C)"}</span>
                      </label>
                      <input
                        type="number"
                        min={-30}
                        max={60}
                        value={formData.maxTemp}
                        onChange={(e) => setFormData({ ...formData, maxTemp: e.target.value })}
                        placeholder={lang === "de" ? "z. B. 26" : "e.g. 26"}
                        className="w-full h-10 bg-surface border border-border-strong rounded-lg px-3 text-sm text-foreground outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 tabular transition-all placeholder:text-text-muted"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-text-secondary flex items-center gap-1">
                        <CloudRain size={12} className="text-care-water" aria-hidden="true" />
                        <span>{lang === "de" ? "Min. Luftfeuchte (%)" : "Min Humidity (%)"}</span>
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={formData.minHumidity}
                        onChange={(e) => setFormData({ ...formData, minHumidity: e.target.value })}
                        placeholder={lang === "de" ? "z. B. 50" : "e.g. 50"}
                        className="w-full h-10 bg-surface border border-border-strong rounded-lg px-3 text-sm text-foreground outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 tabular transition-all placeholder:text-text-muted"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-text-secondary flex items-center gap-1">
                      <Droplet size={12} className="text-care-water" aria-hidden="true" />
                      <span>{lang === "de" ? "Gieß- & Substrathinweis" : "Watering & Soil Note"}</span>
                    </label>
                    <input
                      type="text"
                      value={formData.wateringInfo}
                      onChange={(e) => setFormData({ ...formData, wateringInfo: e.target.value })}
                      placeholder={
                        lang === "de"
                          ? "z. B. Obere 3 cm antrocknen lassen, lockeres Substrat"
                          : "e.g. Let top 3 cm dry out, airy potting mix"
                      }
                      className="w-full h-10 bg-surface border border-border-strong rounded-lg px-3 text-sm text-foreground outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all placeholder:text-text-muted"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* 5. Care Intervals Box (Care Colors & Einheitliche Terminologie: Bekämpfen statt Prüfen) */}
            <div className="space-y-2 bg-surface-subtle/60 p-4 rounded-xl border border-border-hairline">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-text-primary">
                    {lang === "de" ? "Pflegeroutinen & Intervalle (in Tagen)" : "Care Routines & Intervals (in days)"}
                  </span>
                  <InfoTooltip
                    align="left"
                    text={
                      lang === "de"
                        ? "Das Gießintervall ist ein Pflichtfeld. Düngen, Schädlingsschutz und Pilzschutz sind optional und bleiben einfach leer, wenn nicht benötigt."
                        : "Watering interval is required. Fertilizing, pest care, and fungus protection are optional — leave blank if unused."
                    }
                  />
                </div>
                <span className="text-[10px] text-text-muted">
                  {lang === "de" ? "Individuell anpassbar" : "Customizable"}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {/* Water (Blue) */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-care-water flex items-center gap-1">
                    <Droplet size={13} />
                    <span>{t("water", lang)} *</span>
                  </label>
                  <input
                    required
                    type="number"
                    min="1"
                    className="w-full h-11 bg-surface border border-border-strong rounded-lg px-3 text-sm text-foreground outline-none focus:border-care-water focus:ring-2 focus:ring-care-water/20 tabular transition-all"
                    value={formData.waterInterval}
                    onChange={(e) => setFormData({ ...formData, waterInterval: parseInt(e.target.value) || 1 })}
                  />
                </div>

                {/* Fertilize (Amber) */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-care-fertilizer flex items-center gap-1">
                    <FlaskConical size={13} />
                    <span>{t("fertilize", lang)}</span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    className="w-full h-11 bg-surface border border-border-strong rounded-lg px-3 text-sm text-foreground outline-none focus:border-care-fertilizer focus:ring-2 focus:ring-care-fertilizer/20 tabular transition-all placeholder:text-text-muted"
                    value={formData.fertilizerInterval}
                    onChange={(e) => setFormData({ ...formData, fertilizerInterval: e.target.value })}
                    placeholder={lang === "de" ? "z. B. 14" : "Opt."}
                  />
                </div>

                {/* Bug / Pest: Bekämpfen (Purple) */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-care-bug flex items-center gap-1">
                    <BugOff size={13} />
                    <span>{lang === "de" ? "Bekämpfen" : "Pest"}</span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    className="w-full h-11 bg-surface border border-border-strong rounded-lg px-3 text-sm text-foreground outline-none focus:border-care-bug focus:ring-2 focus:ring-care-bug/20 tabular transition-all placeholder:text-text-muted"
                    value={formData.bugInterval}
                    onChange={(e) => setFormData({ ...formData, bugInterval: e.target.value })}
                    placeholder={lang === "de" ? "z. B. 30" : "Opt."}
                  />
                </div>

                {/* Fungus (Teal) */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-care-fungus flex items-center gap-1">
                    <SprayCan size={13} />
                    <span>{lang === "de" ? "Pilzschutz" : "Fungus"}</span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    className="w-full h-11 bg-surface border border-border-strong rounded-lg px-3 text-sm text-foreground outline-none focus:border-care-fungus focus:ring-2 focus:ring-care-fungus/20 tabular transition-all placeholder:text-text-muted"
                    value={formData.fungusInterval}
                    onChange={(e) => setFormData({ ...formData, fungusInterval: e.target.value })}
                    placeholder={lang === "de" ? "z. B. 30" : "Opt."}
                  />
                </div>
              </div>
            </div>

            {/* 6. Persönliche Notizen & Schnitt */}
            <div className="space-y-1.5">
              <div className="h-5 flex items-center gap-1.5">
                <label className="text-xs font-bold text-text-primary leading-none">
                  {t("notes", lang)}
                </label>
                <InfoTooltip
                  align="left"
                  text={
                    lang === "de"
                      ? "Freier Platz für eigene Beobachtungen, Substrat-Mischung oder Rückschnitt-Hinweise."
                      : "Free-form notes for your own observations, soil mix, or pruning tips."
                  }
                />
              </div>
              <textarea
                className="w-full bg-surface border border-border-strong rounded-lg px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all min-h-[90px] placeholder:text-text-muted"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder={
                  lang === "de"
                    ? "Mag helles indirektes Licht, im Frühjahr kappen..."
                    : "Likes bright indirect light, prune in spring..."
                }
              />
            </div>
          </form>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-border-hairline bg-surface flex justify-between items-center gap-3">
          <span className="text-[11px] text-text-muted">
            {lang === "de" ? "* Pflichtfeld" : "* Required"}
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onCancel}
              disabled={loading}
              className="h-11 px-5 rounded-lg font-semibold text-xs text-text-secondary hover:text-foreground hover:bg-surface-subtle transition-colors cursor-pointer"
            >
              {t("close", lang)}
            </button>
            <button
              form="plant-form"
              type="submit"
              disabled={loading}
              className="h-11 px-6 rounded-lg font-bold text-xs bg-brand text-white hover:bg-brand-hover shadow-xs active:scale-95 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? <Loader2 size={16} className="animate-spin" /> : t("save", lang)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
