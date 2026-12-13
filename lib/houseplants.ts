// ============================================================================
// PlantStack Houseplants Database (Kuratierter lokaler Zimmerpflanzen-Katalog)
// ============================================================================
// Vollständig offline-fähiger, typisierter Datensatz der beliebtesten Zimmerpflanzen.
// Enthält praxiserprobte Gieß- und Lichtdaten, ASPCA-geprüfte Haustier-Toxizität,
// deutsche Trivialnamen, Synonyme und Pflegetipps.
// ============================================================================

export interface Houseplant {
  id: string; // z. B. "houseplant_monstera_deliciosa"
  name: { de: string; en: string };
  scientificName: string;
  synonyms: string[]; // Deutsche & englische Alltagsnamen, alternative Schreibweisen
  category: "aroid" | "succulent" | "cactus" | "palm" | "ficus" | "fern" | "dracaena" | "flowering" | "foliage";
  watering_interval_days: number;
  fertilizer_interval_days?: number;
  sunlight: "full_sun" | "bright_indirect" | "partial_shade" | "shade";
  sunlight_text: { de: string; en: string };
  watering_text: { de: string; en: string };
  min_temp: number;
  max_temp: number;
  min_env_humid: number;
  min_soil_moist?: number;
  max_soil_moist?: number;
  min_light_lux: number;
  max_light_lux: number;
  pet_toxic: boolean;
  toxicity_notes?: { de: string; en: string };
  difficulty: "easy" | "medium" | "hard";
  pruning?: { de: string; en: string };
  propagation?: { de: string; en: string };
  origin?: { de: string; en: string };
}

export const houseplantsData: Houseplant[] = [
  // ==========================================================================
  // 1. ARONSTABGEWÄCHSE (Aroids / Monstera, Philodendron, Epipremnum, etc.)
  // ==========================================================================
  {
    id: "houseplant_monstera_deliciosa",
    name: { de: "Köstliches Fensterblatt (Monstera)", en: "Swiss Cheese Plant (Monstera)" },
    scientificName: "Monstera deliciosa",
    synonyms: ["Monstera", "Fensterblatt", "Monstera Deliciosa", "Köstliches Fensterblatt", "Swiss Cheese Plant"],
    category: "aroid",
    watering_interval_days: 7,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell bis halbschattig, keine pralle Mittagssonne. Morgen- oder Abendsonne wird toleriert.",
      en: "Bright indirect light, avoid harsh direct midday sun."
    },
    watering_text: {
      de: "Mäßig gießen: Obere Erdschicht (ca. 2-3 cm) vor dem nächsten Gießen leicht antrocknen lassen. Staunässe zwingend vermeiden.",
      en: "Water moderately: Allow top 2-3 cm of soil to dry out between waterings. Avoid waterlogging."
    },
    min_temp: 15,
    max_temp: 30,
    min_env_humid: 50,
    min_soil_moist: 25,
    max_soil_moist: 60,
    min_light_lux: 1500,
    max_light_lux: 8000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen und Hunde durch unlösliche Calciumoxalat-Kristalle (Reizung von Mundschleimhaut und Rachen).",
      en: "Toxic to cats and dogs due to insoluble calcium oxalate crystals."
    },
    difficulty: "easy",
    pruning: {
      de: "Luftwurzeln nicht abschneiden, sondern vorsichtig in die Erde leiten. Zu lange Triebe im Frühjahr einkürzen.",
      en: "Do not cut aerial roots; guide them into the pot soil. Prune leggy vines in spring."
    },
    propagation: {
      de: "Kopf- oder Stammstecklinge mit mindestens einem Knoten und Luftwurzelansatz im Wasserglas bewurzeln.",
      en: "Stem or tip cuttings with at least one node and aerial root nub rooted in water."
    },
    origin: { de: "Mittelamerika (Mexiko, Panama)", en: "Central America (Mexico, Panama)" }
  },
  {
    id: "houseplant_monstera_thai_constellation",
    name: { de: "Monstera Thai Constellation", en: "Monstera Thai Constellation" },
    scientificName: "Monstera deliciosa 'Thai Constellation'",
    synonyms: [
      "Monstera Thai Constellation",
      "Thai Constellation",
      "Monstera Thai Collection",
      "Thai Collection",
      "Monstera Deliciosa Thai Constellation",
      "Panaschierte Monstera",
      "Monstera Variegata"
    ],
    category: "aroid",
    watering_interval_days: 7,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Sehr hell, indirektes Licht – durch den cremeweißen Blattanteil (weniger Chlorophyll) braucht sie mehr Licht als die grüne Monstera, aber keine pralle Mittagssonne.",
      en: "Bright indirect light. Needs more light than standard green Monstera due to cream variegation, but avoid harsh direct midday sun."
    },
    watering_text: {
      de: "Mäßig gießen: Obere 3-4 cm Substrat gut antrocknen lassen. Sehr anfällig für Wurzelfäule bei Staunässe – luftiges Aroid-Substrat empfohlen.",
      en: "Water moderately once top 3-4 cm of soil is dry. Prone to root rot in soggy soil; use chunky, well-aerated aroid mix."
    },
    min_temp: 18,
    max_temp: 29,
    min_env_humid: 60,
    min_soil_moist: 25,
    max_soil_moist: 55,
    min_light_lux: 2500,
    max_light_lux: 10000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen, Hunde und Pferde durch unlösliche Calciumoxalat-Kristalle (Schleimhautreizung in Mund und Rachen).",
      en: "Toxic to cats, dogs, and horses due to insoluble calcium oxalate crystals (ASPCA)."
    },
    difficulty: "medium",
    pruning: {
      de: "Luftwurzeln nicht abschneiden, sondern in die Erde oder an den Rankstab leiten. Zu lange Triebe im Frühjahr über einem Knoten einkürzen.",
      en: "Do not cut aerial roots; guide them into soil or moss pole. Prune leggy stems above a node in spring."
    },
    propagation: {
      de: "Kopf- oder Stammstecklinge mit Knoten, Luftwurzelansatz und ausreichend Grünanteil in Wasser oder Sphagnum-Moos bewurzeln.",
      en: "Root stem or tip cuttings with a node, aerial root nub, and sufficient green tissue in water or sphagnum moss."
    },
    origin: { de: "Kulturform (Gewebekultur aus Thailand, Ursprung Mittelamerika)", en: "Cultivar (Tissue-cultured in Thailand, native to Central America)" }
  },
  {
    id: "houseplant_monstera_albo_variegata",
    name: { de: "Monstera Albo Variegata", en: "Monstera Albo Variegata" },
    scientificName: "Monstera deliciosa 'Albo Variegata'",
    synonyms: [
      "Monstera Albo",
      "Monstera Albo Variegata",
      "Albo Variegata",
      "Monstera deliciosa Albo",
      "Weiße Monstera",
      "Monstera"
    ],
    category: "aroid",
    watering_interval_days: 7,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Sehr hell, indirektes Licht (mehr Licht als grüne Monstera nötig). Direkte Sonne verbrennt die reinweißen Blattsektoren sofort; zu wenig Licht lässt sie vergrünen.",
      en: "Bright indirect light is critical; direct sun burns pure-white sectors and low light causes green reversion."
    },
    watering_text: {
      de: "Obere 3-4 cm des sehr luftigen Aroid-Substrats trocknen lassen. Reinweiße Blattteile können bei Trockenheit oder Staunässe schnell braun werden.",
      en: "Allow top 3-4 cm of chunky aroid mix to dry; both overwatering and dry air brown white sectors."
    },
    min_temp: 18,
    max_temp: 29,
    min_env_humid: 60,
    min_soil_moist: 25,
    max_soil_moist: 55,
    min_light_lux: 2500,
    max_light_lux: 10000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen und Hunde durch unlösliche Calciumoxalat-Kristalle.",
      en: "Toxic to cats and dogs (insoluble calcium oxalate crystals)."
    },
    difficulty: "hard",
    pruning: {
      de: "Instabile Panaschierung: Treibt ein Zweig komplett grün oder komplett weiß aus, bis zu einem schön panaschierten Knoten zurückschneiden.",
      en: "Unstable chimeral variegation: prune reverted all-green or all-white shoots back to a variegated node."
    },
    propagation: {
      de: "Stammstecklinge mit Knoten und sichtbarem Weißanteil am 'Auge' in Sphagnum-Moos oder Perlit bewurzeln.",
      en: "Propagate node cuttings showing variegation across the axillary bud in moss or perlite."
    },
    origin: { de: "Kulturform (Ursprung Mittelamerika)", en: "Cultivar (Native to Central America)" }
  },
  {
    id: "houseplant_monstera_adansonii",
    name: { de: "Monstera Monkey Leaf", en: "Monstera Adansonii (Monkey Mask)" },
    scientificName: "Monstera adansonii",
    synonyms: ["Monkey Leaf", "Monkey Mask", "Lochpflanze", "Adansonii", "Monstera Adansonii"],
    category: "aroid",
    watering_interval_days: 6,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht. Sehr empfindlich gegen direkte Sonneneinstrahlung.",
      en: "Bright indirect light. Sensitive to direct sunlight."
    },
    watering_text: {
      de: "Substrat gleichmäßig leicht feucht halten, niemals durchnässt. Verträgt keine Ballentrockenheit.",
      en: "Keep soil consistently lightly moist, never waterlogged."
    },
    min_temp: 16,
    max_temp: 28,
    min_env_humid: 60,
    min_soil_moist: 30,
    max_soil_moist: 65,
    min_light_lux: 1500,
    max_light_lux: 6500,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Haustiere (Calciumoxalate). Außer Reichweite von kletterfreudigen Katzen aufhängen.",
      en: "Toxic to pets (calcium oxalate crystals)."
    },
    difficulty: "easy",
    pruning: {
      de: "Kann als Hängepflanze oder an einer Rankhilfe kultiviert werden. Triebe bei Bedarf einfach kappen.",
      en: "Can grow trailing or climbing up a moss pole. Trim vines to encourage bushy growth."
    },
    propagation: {
      de: "Stammstecklinge mit einem Blatt und Knoten bewurzeln extrem schnell im Wasser.",
      en: "Single-node stem cuttings root very quickly in water."
    },
    origin: { de: "Mittel- und Südamerika", en: "Central and South America" }
  },
  {
    id: "houseplant_monstera_obliqua",
    name: { de: "Monstera Obliqua", en: "Monstera Obliqua (Peru)" },
    scientificName: "Monstera obliqua",
    synonyms: [
      "Monstera obliqua",
      "Monstera Obliqua Peru",
      "Obliqua",
      "Fensterblatt Obliqua"
    ],
    category: "aroid",
    watering_interval_days: 5,
    fertilizer_interval_days: 21,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Helles, weiches, gefiltertes Licht (z. B. Pflanzenlampe / Vitrine). Die hauchdünnen Blätter verbrennen bei direkter Sonne sofort.",
      en: "Soft, bright filtered light (e.g. grow light / cabinet). Paper-thin leaves scorch instantly in direct sun."
    },
    watering_text: {
      de: "Gleichmäßig leicht feucht wie ein ausgewrungener Schwamm halten – weder austrocknen lassen noch Staunässe zulassen. Sehr luftiges Substrat (Moos/Rinde/Perlit) nutzen.",
      en: "Keep evenly lightly moist like a wrung-out sponge; never soggy or bone dry. Use airy sphagnum/bark/perlite mix."
    },
    min_temp: 18,
    max_temp: 29,
    min_env_humid: 75,
    min_soil_moist: 35,
    max_soil_moist: 65,
    min_light_lux: 1500,
    max_light_lux: 6000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen, Hunde und Pferde (Calciumoxalat-Kristalle).",
      en: "Toxic to cats, dogs, and horses (calcium oxalate crystals)."
    },
    difficulty: "hard",
    pruning: {
      de: "Bildet oft blattlose Ausläufer ('Runners'), wenn Licht oder Luftfeuchte fehlen – diese abschneiden und zur Vermehrung nutzen.",
      en: "Produces leafless runners if light or humidity is low; trim and propagate runners."
    },
    propagation: {
      de: "Stamm- oder Runner-Stecklinge in einer geschlossenen Box mit feuchtem Sphagnum-Moos bei hoher Luftfeuchte bewurzeln.",
      en: "Root stem or runner nodes in a high-humidity prop box with damp sphagnum moss."
    },
    origin: { de: "Tropisches Südamerika (Amazonasbecken / Peru)", en: "Tropical South America (Amazon Basin / Peru)" }
  },
  {
    id: "houseplant_monstera_acuminata",
    name: { de: "Monstera Acuminata", en: "Monstera Acuminata" },
    scientificName: "Monstera acuminata",
    synonyms: [
      "Monstera acuminata",
      "Monstera Acuminata",
      "Acuminata",
      "Shingle Monstera"
    ],
    category: "aroid",
    watering_interval_days: 6,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht (Ost-/Westfenster oder schattiert am Südfenster). Keine grelle Mittagssonne.",
      en: "Bright indirect light. Protect from harsh direct afternoon sun."
    },
    watering_text: {
      de: "Mäßig gießen: Obere 2-3 cm Substrat antrocknen lassen, dann durchdringend wässern. Staunässe vermeiden.",
      en: "Water thoroughly when top 2-3 cm of soil is dry. Avoid soggy roots."
    },
    min_temp: 16,
    max_temp: 29,
    min_env_humid: 60,
    min_soil_moist: 25,
    max_soil_moist: 60,
    min_light_lux: 1500,
    max_light_lux: 7500,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen, Hunde und Pferde (unlösliche Calciumoxalat-Kristalle).",
      en: "Toxic to cats, dogs, and horses (insoluble calcium oxalate crystals)."
    },
    difficulty: "medium",
    pruning: {
      de: "Klettert gern flach an Holzbrettern oder Moosstäben ('Shingling' im Jugendstadium). Zu lange Triebe im Frühjahr kappen.",
      en: "Loves climbing wooden planks or moss poles (shingles when juvenile). Prune overgrown vines in spring."
    },
    propagation: {
      de: "Stammstecklinge mit Knoten in feuchtem Sphagnum-Moos oder Perlit bewurzeln.",
      en: "Root node cuttings in damp sphagnum moss or perlite."
    },
    origin: { de: "Mittelamerika (Mexiko bis Honduras)", en: "Central America (Mexico to Honduras)" }
  },
  {
    id: "houseplant_epipremnum_aureum",
    name: { de: "Goldene Efeutute", en: "Golden Pothos (Devil's Ivy)" },
    scientificName: "Epipremnum aureum",
    synonyms: ["Efeutute", "Goldene Efeutute", "Pothos", "Devils Ivy", "Scindapsus aureus", "Efeutute grün", "Efeutüte"],
    category: "aroid",
    watering_interval_days: 7,
    fertilizer_interval_days: 21,
    sunlight: "partial_shade",
    sunlight_text: {
      de: "Halbschatten bis hell ohne direkte Sonne. Extrem anpassungsfähig, wächst auch an dunkleren Standorten.",
      en: "Tolerates low light up to bright indirect light. Very adaptable."
    },
    watering_text: {
      de: "Erst gießen, wenn die oberen 2-3 cm Erde trocken sind. Verzeiht gelegentliches Vergessen.",
      en: "Water once top 2-3 cm of soil is dry. Forgiving of missed waterings."
    },
    min_temp: 14,
    max_temp: 30,
    min_env_humid: 40,
    min_soil_moist: 20,
    max_soil_moist: 55,
    min_light_lux: 800,
    max_light_lux: 6000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Hunde und Katzen. Ideal als Ampelpflanze in sicherer Höhe geeignet.",
      en: "Toxic to dogs and cats (calcium oxalates)."
    },
    difficulty: "easy",
    pruning: {
      de: "Regelmäßiges Stutzen regt dichteren Wuchs an der Basis an.",
      en: "Prune long tendrils to keep plant lush and full at the base."
    },
    propagation: {
      de: "Triebstücke mit Luftwurzelansatz im Wasserglas – kinderleichte Vermehrung.",
      en: "Extremely easy stem cutting propagation in water."
    },
    origin: { de: "Französisch-Polynesien (Moorea)", en: "French Polynesia (Moorea)" }
  },
  {
    id: "houseplant_epipremnum_njoy",
    name: { de: "Efeutute 'N'Joy'", en: "Pothos 'N'Joy'" },
    scientificName: "Epipremnum aureum 'N'Joy'",
    synonyms: [
      "Efeutute N'Joy",
      "Efeutute NJoy",
      "Epipremnum N'Joy",
      "Epipremnum aureum 'N'Joy'",
      "Epipremnum aureum N'Joy",
      "N'Joy",
      "NJoy",
      "N'Joy Pothos",
      "Pothos N'Joy",
      "Panaschierte Efeutute"
    ],
    category: "aroid",
    watering_interval_days: 8,
    fertilizer_interval_days: 21,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht. Durch den hohen Weißanteil braucht sie mehr Licht als die grüne Efeutute, aber keine pralle Sonne (Verbrennungsgefahr der weißen Stellen).",
      en: "Bright indirect light to maintain crisp white-and-green variegation. Avoid harsh direct sun which scorches white patches."
    },
    watering_text: {
      de: "Sparsam bis mäßig gießen: Obere 3-5 cm Erde gut abtrocknen lassen. Staunässe zwingend vermeiden, da weiße Sorten empfindlicher auf Wurzelfäule reagieren.",
      en: "Allow top 3-5 cm of soil to dry between waterings. Prone to root rot if kept soggy."
    },
    min_temp: 15,
    max_temp: 29,
    min_env_humid: 45,
    min_soil_moist: 20,
    max_soil_moist: 50,
    min_light_lux: 1500,
    max_light_lux: 7500,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen und Hunde durch Calciumoxalat-Kristalle. Ideal als Hängepflanze außer Reichweite.",
      en: "Toxic to cats and dogs due to calcium oxalate crystals."
    },
    difficulty: "easy",
    pruning: {
      de: "Lange oder rein grüne Triebe regelmäßig stutzen, damit der kompakte Wuchs und die kontrastreiche Zeichnung erhalten bleiben.",
      en: "Trim leggy or reverted all-green shoots to maintain compact growth and crisp variegation."
    },
    propagation: {
      de: "Kopf- oder Stammstecklinge mit mindestens einem Knoten bewurzeln leicht im Wasserglas (wächst langsamer als die grüne Form).",
      en: "Stem cuttings with a node root easily in water (grows slower than standard green pothos)."
    },
    origin: { de: "Kulturform (Ursprung Französisch-Polynesien)", en: "Cultivar (Native to French Polynesia)" }
  },
  {
    id: "houseplant_epipremnum_marble_queen",
    name: { de: "Efeutute 'Marble Queen'", en: "Marble Queen Pothos" },
    scientificName: "Epipremnum aureum 'Marble Queen'",
    synonyms: [
      "Marble Queen",
      "Efeutute Marble Queen",
      "Epipremnum Marble Queen",
      "Epipremnum aureum 'Marble Queen'",
      "Marmor-Efeutute",
      "Pothos Marble Queen"
    ],
    category: "aroid",
    watering_interval_days: 8,
    fertilizer_interval_days: 21,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht. Braucht wegen der starken weißen Marmorierung deutlich mehr Helligkeit als die grüne Efeutute, sonst vergrünen neue Blätter.",
      en: "Bright indirect light required to preserve creamy-white marbling; reverts toward green in low light."
    },
    watering_text: {
      de: "Obere 3-4 cm Erde zwischen den Wassergaben gut abtrocknen lassen. Staunässe vermeiden.",
      en: "Allow top 3-4 cm of soil to dry out between waterings. Avoid soggy soil."
    },
    min_temp: 15,
    max_temp: 29,
    min_env_humid: 45,
    min_soil_moist: 20,
    max_soil_moist: 50,
    min_light_lux: 1500,
    max_light_lux: 7500,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen, Hunde und Pferde laut ASPCA (Calciumoxalat-Kristalle).",
      en: "Toxic to cats, dogs, and horses per ASPCA (calcium oxalate crystals)."
    },
    difficulty: "easy",
    pruning: {
      de: "Rein grüne Triebe über einem schön gemusterten Blatt abschneiden, um die Marmorierung zu erhalten.",
      en: "Prune all-green shoots back to variegated nodes to keep strong marbling."
    },
    propagation: {
      de: "Stammstecklinge mit Knoten im Wasserglas bewurzeln kinderleicht.",
      en: "Stem cuttings with a node root easily in water."
    },
    origin: { de: "Kulturform (Ursprung Französisch-Polynesien)", en: "Cultivar (Native to French Polynesia)" }
  },
  {
    id: "houseplant_epipremnum_neon",
    name: { de: "Efeutute 'Neon'", en: "Neon Pothos" },
    scientificName: "Epipremnum aureum 'Neon'",
    synonyms: [
      "Neon Pothos",
      "Efeutute Neon",
      "Epipremnum Neon",
      "Epipremnum aureum 'Neon'",
      "Limetten-Efeutute",
      "Gelbe Efeutute"
    ],
    category: "aroid",
    watering_interval_days: 7,
    fertilizer_interval_days: 21,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht für leuchtendes Limettengrün. Kommt auch mit Halbschatten zurecht, wird dann aber dunkler grün.",
      en: "Bright indirect light keeps its glowing chartreuse color; tolerates lower light with deeper green tones."
    },
    watering_text: {
      de: "Mäßig gießen: Obere 2-3 cm Erde abtrocknen lassen. Verträgt Trockenheit besser als Nässe.",
      en: "Allow top 2-3 cm of soil to dry out. Better underwatered slightly than overwatered."
    },
    min_temp: 14,
    max_temp: 29,
    min_env_humid: 40,
    min_soil_moist: 20,
    max_soil_moist: 55,
    min_light_lux: 1000,
    max_light_lux: 6500,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen, Hunde und Pferde laut ASPCA (Calciumoxalat-Kristalle).",
      en: "Toxic to cats, dogs, and horses per ASPCA (calcium oxalate crystals)."
    },
    difficulty: "easy",
    pruning: {
      de: "Lange Ranken für einen buschigen Topf regelmäßig einkürzen.",
      en: "Trim long vines periodically to encourage fuller foliage."
    },
    propagation: {
      de: "Triebstücke mit Luftwurzelansatz im Wasser bewurzeln.",
      en: "Root stem cuttings with aerial root nodes in water."
    },
    origin: { de: "Kulturform (Ursprung Französisch-Polynesien)", en: "Cultivar (Native to French Polynesia)" }
  },
  {
    id: "houseplant_epipremnum_manjula",
    name: { de: "Efeutute 'Manjula' (Happy Leaf)", en: "Manjula Pothos (Happy Leaf)" },
    scientificName: "Epipremnum aureum 'Manjula'",
    synonyms: [
      "Manjula",
      "Manjula Pothos",
      "Happy Leaf",
      "Efeutute Manjula",
      "Efeutute Happy Leaf",
      "Epipremnum Manjula"
    ],
    category: "aroid",
    watering_interval_days: 8,
    fertilizer_interval_days: 21,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht ohne pralle Sonne. Benötigt viel Licht für die gewellten, creme-silbernen Blätter.",
      en: "Bright indirect light; avoids harsh sun on delicate cream/silver variegated leaves."
    },
    watering_text: {
      de: "Obere 3-5 cm gut antrocknen lassen. Empfindlich gegen Staunässe wegen des hohen Weißanteils.",
      en: "Let top 3-5 cm dry between waterings; sensitive to overwatering."
    },
    min_temp: 15,
    max_temp: 29,
    min_env_humid: 45,
    min_soil_moist: 20,
    max_soil_moist: 50,
    min_light_lux: 1500,
    max_light_lux: 7500,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen und Hunde (Calciumoxalat-Kristalle).",
      en: "Toxic to cats and dogs (calcium oxalate crystals)."
    },
    difficulty: "easy",
    pruning: {
      de: "Wächst kompakter als die Standard-Efeutute; bei Bedarf über einem Knoten einkürzen.",
      en: "Compact growth habit; prune above a node if desired."
    },
    propagation: {
      de: "Stammstecklinge mit mindestens einem Knoten im Wasser oder Perlit bewurzeln.",
      en: "Stem cuttings with a node root in water or perlite."
    },
    origin: { de: "Kulturform (Patentiert University of Florida)", en: "Cultivar (Patented by University of Florida)" }
  },
  {
    id: "houseplant_epipremnum_pinnatum",
    name: { de: "Gefiederte Efeutute (Cebu Blue / Dragon Tail)", en: "Cebu Blue / Dragon Tail Pothos (Epipremnum pinnatum)" },
    scientificName: "Epipremnum pinnatum",
    synonyms: [
      "Epipremnum pinnatum",
      "Cebu Blue",
      "Efeutute Cebu Blue",
      "Dragon Tail",
      "Drachenschwanz-Efeutute",
      "Epipremnum pinnatum Variegata",
      "Gefiederte Efeutute"
    ],
    category: "aroid",
    watering_interval_days: 7,
    fertilizer_interval_days: 21,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht – bringt bei 'Cebu Blue' den silbrig-blauen Schimmer hervor und fördert am Moosstab tiefe Blattschlitze (Fenestrierung).",
      en: "Bright indirect light brings out silvery-blue sheen and encourages mature leaf splits when climbing."
    },
    watering_text: {
      de: "Obere 2-4 cm des luftigen Substrats abtrocknen lassen, dann gründlich gießen. Keine Staunässe.",
      en: "Allow top 2-4 cm of chunky mix to dry before watering thoroughly."
    },
    min_temp: 15,
    max_temp: 29,
    min_env_humid: 50,
    min_soil_moist: 20,
    max_soil_moist: 55,
    min_light_lux: 1500,
    max_light_lux: 8000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen, Hunde und Pferde (Calciumoxalat-Kristalle).",
      en: "Toxic to cats, dogs, and horses (calcium oxalate crystals)."
    },
    difficulty: "easy",
    pruning: {
      de: "An einem Moosstab hochgeleitet werden die Blätter groß und fiederspaltig; Triebe beliebig einkürzbar.",
      en: "Train on a moss pole for large fenestrated leaves; prune vines freely."
    },
    propagation: {
      de: "Kopf- oder Stammstecklinge mit Luftwurzelansatz bewurzeln rasch im Wasser.",
      en: "Stem cuttings root quickly in water."
    },
    origin: { de: "Südostasien & Pazifik (u. a. Philippinen / Cebu)", en: "Southeast Asia & Pacific (incl. Philippines / Cebu)" }
  },
  {
    id: "houseplant_rhaphidophora_tetrasperma",
    name: { de: "Mini-Monstera (Rhaphidophora)", en: "Mini Monstera (Rhaphidophora tetrasperma)" },
    scientificName: "Rhaphidophora tetrasperma",
    synonyms: [
      "Rhaphidophora tetrasperma",
      "Rhaphidophora",
      "Mini Monstera",
      "Mini-Monstera",
      "Monstera Minima",
      "Philodendron Ginny",
      "Ginny",
      "Zwerg-Monstera"
    ],
    category: "aroid",
    watering_interval_days: 6,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht – fördert schnelles Wachstum und ausgeprägte Blattschlitze. Keine grelle Nachmittagssonne.",
      en: "Bright indirect light promotes fast growth and signature leaf fenestrations. Avoid harsh afternoon sun."
    },
    watering_text: {
      de: "Gleichmäßig mäßig feucht halten: Obere 2-3 cm Erde antrocknen lassen, dann durchdringend gießen. Empfindlich gegen Staunässe.",
      en: "Allow top 2-3 cm of soil to dry out between waterings. Sensitive to soggy soil."
    },
    min_temp: 18,
    max_temp: 27,
    min_env_humid: 55,
    min_soil_moist: 25,
    max_soil_moist: 60,
    min_light_lux: 1800,
    max_light_lux: 8000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen und Hunde (Calciumoxalat-Kristalle führen zu Mundreizungen und Erbrechen).",
      en: "Toxic to cats and dogs (contains insoluble calcium oxalate crystals)."
    },
    difficulty: "easy",
    pruning: {
      de: "Sehr wuchsfreudiger Kletterer (Moosstab empfohlen). Zu lange Triebe lassen sich problemlos über einem Knoten kappen.",
      en: "Fast-growing climber (moss pole recommended). Trim overgrown vines above a node anytime."
    },
    propagation: {
      de: "Stammstecklinge mit einem Blatt und Knoten bewurzeln extrem zuverlässig im Wasser.",
      en: "Single-node stem cuttings root very reliably in water."
    },
    origin: { de: "Südthailand & Malaysia", en: "Southern Thailand & Malaysia" }
  },
  {
    id: "houseplant_scindapsus_pictus",
    name: { de: "Gefleckte Efeutute (Silbertute)", en: "Satin Pothos (Silver Vine)" },
    scientificName: "Scindapsus pictus",
    synonyms: ["Silbertute", "Gefleckte Efeutute", "Satin Pothos", "Scindapsus", "Silber-Efeutute"],
    category: "aroid",
    watering_interval_days: 7,
    fertilizer_interval_days: 21,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, keine direkte Sonne (damit das edle Silbermuster auf den Blättern intensiv bleibt).",
      en: "Bright indirect light to maintain intense silver leaf variegation."
    },
    watering_text: {
      de: "Warten, bis die Erdoberfläche trocken ist. Rollen sich die Blätter leicht ein, ist Zeit zum Gießen.",
      en: "Water when topsoil is dry. Curled leaves indicate thirst."
    },
    min_temp: 16,
    max_temp: 28,
    min_env_humid: 50,
    min_soil_moist: 20,
    max_soil_moist: 50,
    min_light_lux: 1200,
    max_light_lux: 5500,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Haustiere bei Verzehr (Schleimhautreizung).",
      en: "Toxic to cats and dogs."
    },
    difficulty: "easy",
    pruning: {
      de: "Lange Ranken im Frühjahr zurückschneiden für buschigeren Wuchs.",
      en: "Trim long vines to stimulate branching."
    },
    propagation: {
      de: "Kopfstecklinge in Wasser oder feuchtem Moos bewurzeln.",
      en: "Root tip cuttings in water or damp sphagnum moss."
    },
    origin: { de: "Südostasien (Indonesien, Thailand, Philippinen)", en: "Southeast Asia (Indonesia, Thailand, Philippines)" }
  },
  {
    id: "houseplant_spathiphyllum_wallisii",
    name: { de: "Einblatt (Friedenslilie)", en: "Peace Lily (Spathiphyllum)" },
    scientificName: "Spathiphyllum wallisii",
    synonyms: ["Friedenslilie", "Einblatt", "Spathiphyllum", "Peace Lily", "Scheidenblatt", "Blattfahne"],
    category: "aroid",
    watering_interval_days: 5,
    fertilizer_interval_days: 21,
    sunlight: "partial_shade",
    sunlight_text: {
      de: "Halbschatten bis Schatten. Verträgt keine direkte Sonneneinstrahlung (Verbrennungsgefahr der Blüten).",
      en: "Low to moderate indirect light. Never direct sun."
    },
    watering_text: {
      de: "Gleichmäßig feucht halten. Zeigt Wassermangel durch dramatisch herabhängende Blätter, erholt sich nach dem Gießen rasch.",
      en: "Keep evenly moist. Leaves dramatically droop when thirsty and bounce back quickly after watering."
    },
    min_temp: 16,
    max_temp: 26,
    min_env_humid: 55,
    min_soil_moist: 35,
    max_soil_moist: 70,
    min_light_lux: 800,
    max_light_lux: 4000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen und Hunde (Mundbrennen, Erbrechen). Von Haustieren fernhalten.",
      en: "Toxic to dogs and cats (calcium oxalates)."
    },
    difficulty: "easy",
    pruning: {
      de: "Verblühte weiße Hochblätter und gelbe Blätter an der Basis bodennah abschneiden.",
      en: "Cut faded flower spathes and yellowed leaves at the base."
    },
    propagation: {
      de: "Teilung des Wurzelballens beim Umtopfen im Frühjahr.",
      en: "Division of rhizome root clumps during repotting in spring."
    },
    origin: { de: "Kolumbien, Venezuela", en: "Colombia, Venezuela" }
  },
  {
    id: "houseplant_philodendron_hederaceum",
    name: { de: "Herzblatt-Philodendron", en: "Heartleaf Philodendron" },
    scientificName: "Philodendron hederaceum",
    synonyms: ["Philodendron scandens", "Kletternder Philodendron", "Herzblatt-Philodendron", "Heartleaf Philodendron"],
    category: "aroid",
    watering_interval_days: 7,
    fertilizer_interval_days: 21,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Halbschattig bis hell ohne direkte Sonne. Äußerst tolerant gegenüber unterschiedlichen Lichtverhältnissen.",
      en: "Medium to bright indirect light, tolerates low light."
    },
    watering_text: {
      de: "Mäßig gießen: Obere Erdhälfte antrocknen lassen. Staunässe führt schnell zu Wurzelfäule.",
      en: "Allow top half of soil to dry before watering again."
    },
    min_temp: 15,
    max_temp: 28,
    min_env_humid: 45,
    min_soil_moist: 25,
    max_soil_moist: 55,
    min_light_lux: 1000,
    max_light_lux: 5500,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Haustiere (Calciumoxalate).",
      en: "Toxic to pets."
    },
    difficulty: "easy",
    pruning: {
      de: "Beliebig einkürzbar. Kann als Kletter- oder Hängepflanze gehalten werden.",
      en: "Prune freely to shape or encourage bushier growth."
    },
    propagation: {
      de: "Stammstecklinge mit Knoten bewurzeln zuverlässig im Wasserglas.",
      en: "Stem cuttings root reliably in water."
    },
    origin: { de: "Mittelamerika & Karibik", en: "Central America & Caribbean" }
  },
  {
    id: "houseplant_philodendron_birkin",
    name: { de: "Philodendron Birkin", en: "Philodendron Birkin" },
    scientificName: "Philodendron 'Birkin'",
    synonyms: ["Birkin", "Philodendron Birkin", "Weißgestreifter Philodendron"],
    category: "aroid",
    watering_interval_days: 7,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht. Benötigt gutes Licht, um die markanten weißen Blattstreifen auszubilden.",
      en: "Bright indirect light is required to maintain crisp white variegation."
    },
    watering_text: {
      de: "Oberste 3 cm antrocknen lassen. Kein stehendes Wasser im Übertopf dulden.",
      en: "Let top 3 cm dry. Sensitive to wet feet."
    },
    min_temp: 16,
    max_temp: 28,
    min_env_humid: 50,
    min_soil_moist: 25,
    max_soil_moist: 60,
    min_light_lux: 1800,
    max_light_lux: 7000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Haustiere (Reizung der Mundschleimhäute).",
      en: "Toxic to pets."
    },
    difficulty: "easy",
    pruning: {
      de: "Wächst kompakt und bildet keinen Stamm. Nur vertrocknete untere Blätter entfernen.",
      en: "Compact growth habit; only remove dead lower leaves."
    },
    propagation: {
      de: "Kopfstecklinge oder Seitentriebe beim Umtopfen abtrennen.",
      en: "Propagate via basal shoot separation or stem cuttings."
    },
    origin: { de: "Kulturform (Hybrid)", en: "Cultivar (Hybrid)" }
  },
  {
    id: "houseplant_philodendron_pink_princess",
    name: { de: "Philodendron Pink Princess", en: "Philodendron Pink Princess" },
    scientificName: "Philodendron erubescens 'Pink Princess'",
    synonyms: [
      "Philodendron Pink Princess",
      "Pink Princess",
      "PPP",
      "Philodendron erubescens 'Pink Princess'",
      "Philodendron erubescens Pink Princess",
      "Rosa Philodendron"
    ],
    category: "aroid",
    watering_interval_days: 7,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht – entscheidend für die pinke Panaschierung. Zu dunkel lässt Blätter vergrünen; direkte Sonne verbrennt die rosa Stellen.",
      en: "Bright indirect light is essential to preserve pink variegation. Direct sun scorches pink patches."
    },
    watering_text: {
      de: "Mäßig gießen: Obere 2-4 cm Substrat antrocknen lassen. Staunässe führt rasch zu Wurzelfäule; lockeres Substrat und Rankhilfe empfohlen.",
      en: "Allow top 2-4 cm of soil to dry out between waterings. Use chunky, well-draining aroid mix."
    },
    min_temp: 18,
    max_temp: 29,
    min_env_humid: 55,
    min_soil_moist: 25,
    max_soil_moist: 55,
    min_light_lux: 1800,
    max_light_lux: 8000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen, Hunde und Pferde laut ASPCA (Calciumoxalat-Kristalle).",
      en: "Toxic to cats, dogs, and horses according to ASPCA (calcium oxalate crystals)."
    },
    difficulty: "medium",
    pruning: {
      de: "Rein grüne oder komplett pinke Triebe bis zu einem schön zweifarbigen Knoten zurückschneiden, um die Panaschierung zu stabilisieren.",
      en: "Prune reverted all-green or all-pink stems back to a well-variegated node to encourage balanced foliage."
    },
    propagation: {
      de: "Kopf- oder Stammstecklinge mit Knoten und Luftwurzelansatz in Wasser oder feuchtem Sphagnum-Moos bewurzeln.",
      en: "Stem or tip cuttings with a node root well in water or damp sphagnum moss."
    },
    origin: { de: "Kulturform (Ursprung Kolumbien)", en: "Cultivar (Native to Colombia)" }
  },
  {
    id: "houseplant_philodendron_prince_of_orange",
    name: { de: "Philodendron Prince of Orange", en: "Philodendron Prince of Orange" },
    scientificName: "Philodendron 'Prince of Orange'",
    synonyms: [
      "Prince of Orange",
      "Philodendron Prince of Orange",
      "Oranger Philodendron"
    ],
    category: "aroid",
    watering_interval_days: 8,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht – entscheidend für das leuchtende Orange neuer Austriebe (im Schatten bleiben Blätter blassgrün). Keine pralle Sonne.",
      en: "Bright indirect light maintains vibrant orange new foliage. Avoid scorching direct sun."
    },
    watering_text: {
      de: "Mäßig gießen: Obere 2-4 cm Erde vor dem Gießen abtrocknen lassen. Staunässe vermeiden.",
      en: "Allow top 2-4 cm of soil to dry out between waterings. Avoid soggy soil."
    },
    min_temp: 15,
    max_temp: 29,
    min_env_humid: 50,
    min_soil_moist: 25,
    max_soil_moist: 55,
    min_light_lux: 1500,
    max_light_lux: 7500,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen, Hunde und Pferde laut ASPCA (Calciumoxalat-Kristalle).",
      en: "Toxic to cats, dogs, and horses per ASPCA (calcium oxalate crystals)."
    },
    difficulty: "easy",
    pruning: {
      de: "Wächst aufrecht in Rosettenform ohne Rankhilfe. Nur alte, vergilbte Außenblätter an der Basis abschneiden.",
      en: "Self-heading upright growth; only remove aged yellowing lower leaves at the base."
    },
    propagation: {
      de: "Abtrennen von Seitentrieben/Kindeln an der Basis beim Umtopfen.",
      en: "Separate basal offsets/pups during repotting."
    },
    origin: { de: "Kulturform (Hybrid)", en: "Cultivar (Hybrid)" }
  },
  {
    id: "houseplant_philodendron_gloriosum",
    name: { de: "Kriechender Samt-Philodendron (Gloriosum)", en: "Philodendron Gloriosum" },
    scientificName: "Philodendron gloriosum",
    synonyms: [
      "Philodendron gloriosum",
      "Gloriosum",
      "Samt-Philodendron",
      "Kriechender Philodendron",
      "Philodendron"
    ],
    category: "aroid",
    watering_interval_days: 7,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht (Ostfenster oder schattiertes Süd-/Westfenster). Direkte Sonne verbrennt die großen, samtigen Herzblätter.",
      en: "Bright indirect light; protect large velvety heart leaves from direct sun."
    },
    watering_text: {
      de: "Obere 2-4 cm Substrat antrocknen lassen. Breiter, flacher Topf statt tiefem Standardtopf empfohlen – das kriechende Rhizom darf NICHT vergraben werden (Fäulnisgefahr!).",
      en: "Allow top 2-4 cm to dry; plant in a wide shallow pot and keep crawling rhizome above soil line to prevent stem rot."
    },
    min_temp: 18,
    max_temp: 27,
    min_env_humid: 65,
    min_soil_moist: 25,
    max_soil_moist: 55,
    min_light_lux: 1500,
    max_light_lux: 7000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen und Hunde (Calciumoxalat-Kristalle).",
      en: "Toxic to cats and dogs (calcium oxalate crystals)."
    },
    difficulty: "medium",
    pruning: {
      de: "Kein Rankstab nötig (wächst waagerecht über die Erde). Alte Blätter bodennah abschneiden.",
      en: "Terrestrial crawler (no moss pole needed); remove aged leaves near the rhizome."
    },
    propagation: {
      de: "Rhizom-Teilung: Kriechenden Stamm zwischen den Knoten mit Bewurzelung teilen.",
      en: "Divide rooted sections of the crawling rhizome."
    },
    origin: { de: "Kolumbien (Tropischer Regenwald)", en: "Colombia (Tropical Rainforest)" }
  },
  {
    id: "houseplant_philodendron_lickety_split",
    name: { de: "Philodendron 'Lickety Split'", en: "Philodendron 'Lickety Split'" },
    scientificName: "Thaumatophyllum bipinnatifidum 'Lickety Split'",
    synonyms: [
      "Lickety Split",
      "Philodendron Lickety Split",
      "Thaumatophyllum Lickety Split",
      "Thaumatophyllum bipinnatifidum",
      "Philodendron selloum",
      "Baum-Philodendron",
      "Philodendron"
    ],
    category: "aroid",
    watering_interval_days: 7,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht – fördert kompakten Wuchs und die tief geschlitzten Blätter. Verträgt auch Halbschatten, wächst dann aber langsamer; keine pralle Mittagssonne.",
      en: "Bright indirect light promotes dense, deeply lobed leaves; adapts to medium light, avoid harsh midday sun."
    },
    watering_text: {
      de: "Obere 3-5 cm des Substrats gut antrocknen lassen, dann durchdringend gießen. Staunässe führt schnell zu Wurzelfäule.",
      en: "Allow top 3-5 cm of soil to dry out between waterings; sensitive to soggy roots."
    },
    min_temp: 16,
    max_temp: 28,
    min_env_humid: 50,
    min_soil_moist: 25,
    max_soil_moist: 55,
    min_light_lux: 1800,
    max_light_lux: 8500,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen, Hunde und Pferde laut ASPCA (unlösliche Calciumoxalat-Kristalle).",
      en: "Toxic to cats, dogs, and horses per ASPCA (insoluble calcium oxalate crystals)."
    },
    difficulty: "easy",
    pruning: {
      de: "Wächst aufrecht und kompakt ohne Rankhilfe. Alte Außenblätter bodennah abschneiden.",
      en: "Self-heading upright growth habit (no moss pole needed); remove aged outer leaves at base."
    },
    propagation: {
      de: "Abtrennen von Seitensprossen/Basalkindeln mit eigenen Wurzeln beim Umtopfen.",
      en: "Separate rooted basal offsets during repotting."
    },
    origin: { de: "Kulturform (Ursprung Südamerika)", en: "Cultivar (Native to South America)" }
  },
  {
    id: "houseplant_philodendron_xanadu",
    name: { de: "Philodendron 'Xanadu'", en: "Philodendron 'Xanadu'" },
    scientificName: "Thaumatophyllum xanadu",
    synonyms: [
      "Xanadu",
      "Philodendron Xanadu",
      "Thaumatophyllum xanadu",
      "Zwerg-Baum-Philodendron",
      "Philodendron"
    ],
    category: "aroid",
    watering_interval_days: 7,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht für dichten, buschigen Wuchs mit vielen gelappten Blättern. Keine grelle Nachmittagssonne.",
      en: "Bright indirect light keeps dense, deeply lobed foliage compact; avoid harsh afternoon sun."
    },
    watering_text: {
      de: "Obere 3-4 cm Erde zwischen den Wassergaben abtrocknen lassen. Staunässe meiden.",
      en: "Allow top 3-4 cm of soil to dry out between waterings; avoid standing water."
    },
    min_temp: 15,
    max_temp: 28,
    min_env_humid: 50,
    min_soil_moist: 25,
    max_soil_moist: 55,
    min_light_lux: 1500,
    max_light_lux: 8000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen, Hunde und Pferde laut ASPCA (unlösliche Calciumoxalat-Kristalle).",
      en: "Toxic to cats, dogs, and horses per ASPCA (insoluble calcium oxalate crystals)."
    },
    difficulty: "easy",
    pruning: {
      de: "Bleibt kompakt und buschig ohne Rankstab; nur gelbe untere Blätter am Ansatz entfernen.",
      en: "Compact mounding habit without a trellis; trim only yellowed lower leaves at base."
    },
    propagation: {
      de: "Teilung mehrtriebiger Wurzelballen oder Abtrennen von Seitentrieben beim Umtopfen.",
      en: "Divide multi-stem clumps or separate basal pups during repotting."
    },
    origin: { de: "Brasilien (Kulturform)", en: "Brazil (Cultivar)" }
  },
  {
    id: "houseplant_philodendron_imperial_red",
    name: { de: "Philodendron 'Imperial Red'", en: "Philodendron 'Imperial Red'" },
    scientificName: "Philodendron erubescens 'Imperial Red'",
    synonyms: [
      "Imperial Red",
      "Philodendron Imperial Red",
      "Roter Philodendron",
      "Philodendron erubescens Imperial Red",
      "Philodendron"
    ],
    category: "aroid",
    watering_interval_days: 7,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht – wichtig, damit die neuen Blätter intensiv weinrot bis bordeauxrot austreiben. Keine pralle Mittagssonne.",
      en: "Bright indirect light preserves vivid burgundy and wine-red new foliage; avoid direct midday sun."
    },
    watering_text: {
      de: "Obere 2-4 cm des lockeren Aroid-Substrats trocknen lassen, dann gründlich gießen. Im Winter etwas sparsamer.",
      en: "Allow top 2-4 cm of chunky aroid mix to dry between waterings; reduce slightly in winter."
    },
    min_temp: 18,
    max_temp: 27,
    min_env_humid: 50,
    min_soil_moist: 25,
    max_soil_moist: 55,
    min_light_lux: 1800,
    max_light_lux: 8000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen, Hunde und Pferde laut ASPCA (Calciumoxalat-Kristalle).",
      en: "Toxic to cats, dogs, and horses per ASPCA (calcium oxalate crystals)."
    },
    difficulty: "easy",
    pruning: {
      de: "Selbsttragende Rosette ohne Rankhilfe. Alte Außenblätter am Ansatz sauber abschneiden.",
      en: "Self-heading rosette; cleanly remove aged outer leaves at the base."
    },
    propagation: {
      de: "Seitentriebe abtrennen oder Kopfstecklinge im Wasserglas bewurzeln.",
      en: "Separate basal offshoots or root stem cuttings in water."
    },
    origin: { de: "Kulturform (Ursprung Kolumbien)", en: "Cultivar (Native to Colombia)" }
  },
  {
    id: "houseplant_philodendron_micans",
    name: { de: "Samt-Philodendron 'Micans'", en: "Velvet Leaf Philodendron (Philodendron micans)" },
    scientificName: "Philodendron hederaceum 'Micans'",
    synonyms: [
      "Micans",
      "Philodendron Micans",
      "Philodendron micans",
      "Samt-Philodendron",
      "Velvet Leaf Philodendron",
      "Philodendron"
    ],
    category: "aroid",
    watering_interval_days: 7,
    fertilizer_interval_days: 21,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht für schimmerndes bronze-grünes Samtlaub. Direkte Sonne verbrennt die zarten Samtblätter.",
      en: "Bright indirect light keeps iridescent bronze-green velvet sheen; direct sun scorches delicate leaves."
    },
    watering_text: {
      de: "Obere 2-3 cm des lockeren Substrats abtrocknen lassen, dann durchdringend wässern. Staunässe meiden.",
      en: "Allow top 2-3 cm of chunky mix to dry between waterings; avoid soggy soil."
    },
    min_temp: 18,
    max_temp: 27,
    min_env_humid: 55,
    min_soil_moist: 25,
    max_soil_moist: 55,
    min_light_lux: 1200,
    max_light_lux: 6500,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen, Hunde und Pferde laut ASPCA (Calciumoxalat-Kristalle).",
      en: "Toxic to cats, dogs, and horses per ASPCA (calcium oxalate crystals)."
    },
    difficulty: "easy",
    pruning: {
      de: "Perfekt als Hängepflanze oder am Moosstab; Ranken jederzeit über einem Knoten einkürzbar.",
      en: "Great trailing or climbing on a moss pole; trim vines above a node anytime."
    },
    propagation: {
      de: "Stammstecklinge mit Knoten bewurzeln extrem leicht im Wasserglas.",
      en: "Single-node stem cuttings root very easily in water."
    },
    origin: { de: "Mittelamerika & Karibik", en: "Central America & Caribbean" }
  },
  {
    id: "houseplant_alocasia_amazonica",
    name: { de: "Skelettblatt-Alokasie (Polly)", en: "Alocasia Amazonica (Polly)" },
    scientificName: "Alocasia x amazonica",
    synonyms: ["Alokasie", "Alocasia", "Pfeilblatt", "Skelettblatt", "Alocasia Polly", "Amazonas-Pfeilblatt"],
    category: "aroid",
    watering_interval_days: 6,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Sehr hell, aber strikt ohne pralle Mittagssonne. Braucht ausreichend Licht für kräftige Blätter.",
      en: "Bright, filtered light. Sensitive to direct hot sun."
    },
    watering_text: {
      de: "Gleichmäßig mäßig feucht halten. Ballentrockenheit führt zu Blattverlust, Staunässe zu Knollenfäule.",
      en: "Keep soil lightly moist. Avoid drought and wet feet to protect the tuber."
    },
    min_temp: 18,
    max_temp: 28,
    min_env_humid: 65,
    min_soil_moist: 30,
    max_soil_moist: 60,
    min_light_lux: 2000,
    max_light_lux: 8000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Stark giftig für Hunde und Katzen. Enthält scharfen Pflanzensaft mit Oxalatkristallen.",
      en: "Toxic to cats and dogs (calcium oxalate crystals)."
    },
    difficulty: "medium",
    pruning: {
      de: "Ältere Blätter welken naturbedingt, sobald ein neues Blatt austreibt – bodennah abschneiden.",
      en: "Older outer leaves naturally decline when new leaves emerge; cut close to tuber."
    },
    propagation: {
      de: "Vermehrung über Knöllchen (Rhizom-Corms) beim Umtopfen im Frühjahr.",
      en: "Separate small corms attached to root system during repotting."
    },
    origin: { de: "Kulturform (Zucht aus asiatischen Alocasia-Arten)", en: "Cultivar (Hybrid of Asian Alocasia species)" }
  },
  {
    id: "houseplant_alocasia_zebrina",
    name: { de: "Zebra-Alokasie", en: "Alocasia Zebrina (Zebra Plant)" },
    scientificName: "Alocasia zebrina",
    synonyms: ["Zebra-Alokasie", "Zebrapflanze", "Alocasia Zebrina", "Zebrina"],
    category: "aroid",
    watering_interval_days: 6,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Viel indirektes Licht. Neigt dazu, sich stark zum Licht zu neigen – regelmäßig drehen.",
      en: "Lots of bright indirect light. Rotate pot periodically for upright stems."
    },
    watering_text: {
      de: "Im Sommer regelmäßig mäßig gießen, im Winter sparsamer. Auf hohe Luftfeuchte achten.",
      en: "Water moderately; avoid standing water in the drainage tray."
    },
    min_temp: 18,
    max_temp: 28,
    min_env_humid: 60,
    min_soil_moist: 30,
    max_soil_moist: 60,
    min_light_lux: 2200,
    max_light_lux: 8500,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Haustiere.",
      en: "Toxic to dogs and cats."
    },
    difficulty: "medium",
    pruning: {
      de: "Verwelkte Blattstiele erst entfernen, wenn sie vollständig abgetrocknet sind.",
      en: "Trim expired leaf stems once they have naturally dried out."
    },
    propagation: {
      de: "Über Knollen/Corms beim Umtopfen.",
      en: "Propagate via corms found in root ball."
    },
    origin: { de: "Philippinen", en: "Philippines" }
  },
  {
    id: "houseplant_alocasia_macrorrhizos",
    name: { de: "Elefantenohr (Riesen-Alokasie)", en: "Giant Taro / Elephant Ear (Alocasia macrorrhizos)" },
    scientificName: "Alocasia macrorrhizos",
    synonyms: [
      "Elefantenohr",
      "Riesen-Alokasie",
      "Alocasia macrorrhizos",
      "Alocasia odora",
      "Elephant Ear",
      "Alokasie",
      "Alocasia",
      "Tropisches Elefantenohr"
    ],
    category: "aroid",
    watering_interval_days: 6,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Sehr hell bis halbschattig, keine pralle Mittagssonne (Verbrennungsgefahr der großen Blätter).",
      en: "Bright indirect light; protect large leaves from harsh midday sun."
    },
    watering_text: {
      de: "In der Wachstumszeit gleichmäßig leicht feucht halten (oberste 2-3 cm antrocknen lassen). Im Winter deutlich sparsamer gießen (Teilruhe).",
      en: "Keep lightly moist during spring/summer (top 2-3 cm dry). Reduce watering significantly in winter dormancy."
    },
    min_temp: 15,
    max_temp: 29,
    min_env_humid: 60,
    min_soil_moist: 30,
    max_soil_moist: 60,
    min_light_lux: 2000,
    max_light_lux: 8500,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen, Hunde und Pferde laut ASPCA (unlösliche Calciumoxalat-Kristalle). Beim Schnitt Handschuhe tragen.",
      en: "Toxic to cats, dogs, and horses per ASPCA (calcium oxalate crystals). Wear gloves when pruning."
    },
    difficulty: "medium",
    pruning: {
      de: "Alte Außenblätter welken natürlich beim Neuaustrieb – erst abschneiden, wenn der Stiel komplett gelb/eingezogen ist.",
      en: "Older outer leaves naturally die back as new ones emerge; cut near base once fully yellowed."
    },
    propagation: {
      de: "Abtrennen von Tochterknollen (Rhizom-Corms) oder Seitentrieben beim Umtopfen im Frühjahr.",
      en: "Separate corm offsets or basal shoots during spring repotting."
    },
    origin: { de: "Südostasien & Pazifische Inseln", en: "Southeast Asia & Pacific Islands" }
  },
  {
    id: "houseplant_alocasia_dragon_scale",
    name: { de: "Drachenschuppen-Alokasie (Dragon Scale)", en: "Dragon Scale Alocasia (Alocasia baginda)" },
    scientificName: "Alocasia baginda 'Dragon Scale'",
    synonyms: [
      "Dragon Scale",
      "Alocasia Dragon Scale",
      "Alocasia baginda",
      "Drachenschuppen-Alokasie",
      "Drachenhaut-Alokasie",
      "Alokasie",
      "Alocasia"
    ],
    category: "aroid",
    watering_interval_days: 6,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht ohne pralle Mittagssonne. Bei zu wenig Licht droht Wurzelfäule, direkte Sonne verbrennt die dicken Blätter.",
      en: "Bright indirect light; protect from harsh afternoon sun which scorches leaves."
    },
    watering_text: {
      de: "Obere 25-40 % des sehr lockeren Aroid-Substrats antrocknen lassen, nicht völlig austrocknen. Kalkarmes/gefiltertes Wasser empfohlen.",
      en: "Allow top 25-40% of chunky aroid mix to dry between waterings; filtered or rainwater preferred."
    },
    min_temp: 18,
    max_temp: 29,
    min_env_humid: 60,
    min_soil_moist: 30,
    max_soil_moist: 60,
    min_light_lux: 1800,
    max_light_lux: 7500,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Hunde und Katzen laut ASPCA (unlösliche Calciumoxalat-Kristalle).",
      en: "Toxic to dogs and cats per ASPCA (insoluble calcium oxalate crystals)."
    },
    difficulty: "medium",
    pruning: {
      de: "Alte Blätter erst bodennah abschneiden, wenn sie vollständig vergilbt und eingezogen sind.",
      en: "Cut outer leaves at the base only after they fully yellow and die back."
    },
    propagation: {
      de: "Tochterknöllchen (Rhizom-Corms) beim Umtopfen im Frühjahr abtrennen.",
      en: "Separate rhizome corms during spring repotting."
    },
    origin: { de: "Borneo (Kalimantan)", en: "Borneo (Kalimantan)" }
  },
  {
    id: "houseplant_alocasia_black_velvet",
    name: { de: "Samt-Alokasie 'Black Velvet'", en: "Black Velvet Alocasia (Alocasia reginula)" },
    scientificName: "Alocasia reginula 'Black Velvet'",
    synonyms: [
      "Black Velvet",
      "Alocasia Black Velvet",
      "Alocasia reginula",
      "Samt-Alokasie",
      "Alokasie",
      "Alocasia"
    ],
    category: "aroid",
    watering_interval_days: 7,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht – zu viel Sonne bleicht das tiefschwarze Samtlaub aus; niemals direkt in die Mittagssonne stellen.",
      en: "Bright indirect light; direct sun fades dark velvety leaves."
    },
    watering_text: {
      de: "Obere Erdschicht (ca. 30-50 %) antrocknen lassen. Sehr luftiges Substrat verwenden, da die kompakten Knollen Staunässe nicht vertragen.",
      en: "Allow top 30-50% of chunky mix to dry; tuber is sensitive to soggy soil."
    },
    min_temp: 18,
    max_temp: 29,
    min_env_humid: 60,
    min_soil_moist: 25,
    max_soil_moist: 55,
    min_light_lux: 1500,
    max_light_lux: 6500,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Hunde und Katzen laut ASPCA (Calciumoxalat-Kristalle).",
      en: "Toxic to dogs and cats per ASPCA (calcium oxalate crystals)."
    },
    difficulty: "medium",
    pruning: {
      de: "Samtblätter nicht direkt mit Wasser besprühen (Fleckengefahr); alte Blätter am Grund abschneiden.",
      en: "Avoid misting velvety foliage directly; trim aged outer leaves at base."
    },
    propagation: {
      de: "Über kleine Brutknollen (Corms) im Substrat beim Umtopfen.",
      en: "Propagate from small corms found in the potting mix."
    },
    origin: { de: "Borneo (Sabah)", en: "Borneo (Sabah)" }
  },
  {
    id: "houseplant_alocasia_frydek",
    name: { de: "Grüne Samt-Alokasie 'Frydek'", en: "Green Velvet Alocasia 'Frydek' (Alocasia micholitziana)" },
    scientificName: "Alocasia micholitziana 'Frydek'",
    synonyms: [
      "Frydek",
      "Alocasia Frydek",
      "Alocasia micholitziana",
      "Grüne Samt-Alokasie",
      "Green Velvet Alocasia",
      "Alokasie",
      "Alocasia"
    ],
    category: "aroid",
    watering_interval_days: 6,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Sehr helles, indirektes Licht für kräftige Stiele und leuchtend weiße Blattadern. Keine pralle Sonne.",
      en: "Bright indirect light keeps stems upright and leaf veins crisp; avoid direct sun."
    },
    watering_text: {
      de: "Mäßig gießen: Obere 25-40 % des Substrats antrocknen lassen, dann durchdringend mit weichem/gefiltertem Wasser gießen.",
      en: "Allow top 25-40% of chunky aroid mix to dry before watering with filtered or rain water."
    },
    min_temp: 18,
    max_temp: 29,
    min_env_humid: 60,
    min_soil_moist: 30,
    max_soil_moist: 60,
    min_light_lux: 1800,
    max_light_lux: 7500,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Hunde und Katzen laut ASPCA (Calciumoxalat-Kristalle).",
      en: "Toxic to dogs and cats per ASPCA (calcium oxalate crystals)."
    },
    difficulty: "medium",
    pruning: {
      de: "Vergilbte Außenblätter erst nach vollständigem Einziehen bodennah entfernen.",
      en: "Trim yellowed outer leaves close to the base once fully spent."
    },
    propagation: {
      de: "Tochterknöllchen (Corms) beim Umtopfen abtrennen und in feuchtem Sphagnum-Moos vorziehen.",
      en: "Separate corms during repotting and sprout in damp sphagnum moss."
    },
    origin: { de: "Philippinen (Luzon)", en: "Philippines (Luzon)" }
  },
  {
    id: "houseplant_alocasia_frydek_variegata",
    name: { de: "Alocasia 'Frydek' Variegata", en: "Variegated Frydek Alocasia (Alocasia micholitziana 'Frydek' Variegata)" },
    scientificName: "Alocasia micholitziana 'Frydek' Variegata",
    synonyms: [
      "Alocasia Frydek Variegata",
      "Frydek Variegata",
      "Alocasia micholitziana Variegata",
      "Panaschierte Frydek",
      "Panaschierte Samt-Alokasie",
      "Variegated Frydek",
      "Alocasia Frydek",
      "Alokasie",
      "Alocasia"
    ],
    category: "aroid",
    watering_interval_days: 6,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Sehr helles, indirektes Licht – durch den hohen Weißanteil (weniger Chlorophyll) braucht sie deutlich mehr Licht als die grüne Frydek, aber keine pralle Mittagssonne (Verbrennungsgefahr weißer Blattstellen).",
      en: "Very bright indirect light — needs noticeably more light than the standard green Frydek due to white chlorophyll-free sectors, while avoiding harsh midday sun."
    },
    watering_text: {
      de: "Gleichmäßig leicht feucht in sehr luftigem Aroid-Substrat (obere 25–35 % antrocknen lassen). Sowohl Staunässe als auch Trockenstress und trockene Luft lassen weiße Blattpartien schnell braun werden; im Winter deutlich sparsamer gießen.",
      en: "Allow top 25–35% of chunky, airy aroid mix to dry before watering with filtered water. Both overwatering and dry conditions quickly brown white sectors; reduce watering in winter."
    },
    min_temp: 18,
    max_temp: 29,
    min_env_humid: 65,
    min_soil_moist: 30,
    max_soil_moist: 58,
    min_light_lux: 2200,
    max_light_lux: 8500,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen, Hunde und Pferde laut ASPCA (unlösliche Calciumoxalat-Kristalle verursachen Schleimhautreizungen).",
      en: "Toxic to cats, dogs, and horses per ASPCA (insoluble calcium oxalate crystals)."
    },
    difficulty: "hard",
    pruning: {
      de: "Braune/vergilbte Außenblätter erst entfernen, wenn die Pflanze sie komplett eingezogen hat. Rein weiße Blätter kosten Energie, können aber belassen werden, solange sie vital sind.",
      en: "Remove yellowed outer leaves only after fully spent; avoid cutting stems while still green."
    },
    propagation: {
      de: "Tochterknöllchen (Corms) beim Umtopfen ernten und in feuchtem Sphagnum-Moos oder Perlit bei hoher Luftfeuchte (75–85 %) vorziehen.",
      en: "Harvest corms during repotting and sprout in damp sphagnum moss or perlite at high humidity (75–85%)."
    },
    origin: { de: "Kulturform (Ursprung Philippinen / Luzon)", en: "Cultivar (Native to Philippines / Luzon)" }
  },
  {
    id: "houseplant_syngonium_podophyllum",
    name: { de: "Purpurtute (Pfeilblatt)", en: "Arrowhead Plant (Syngonium)" },
    scientificName: "Syngonium podophyllum",
    synonyms: ["Purpurtute", "Pfeilblatt-Syngonium", "Syngonium", "Arrowhead Plant"],
    category: "aroid",
    watering_interval_days: 6,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell bis halbschattig. Sorten mit Pink- oder Weißanteil brauchen mehr Licht.",
      en: "Bright indirect light to light shade. Pink/variegated varieties need brighter light."
    },
    watering_text: {
      de: "Substrat antrocknen lassen, dann durchdringend gießen. Staunässe meiden.",
      en: "Allow top layer to dry out slightly between waterings."
    },
    min_temp: 16,
    max_temp: 27,
    min_env_humid: 55,
    min_soil_moist: 25,
    max_soil_moist: 60,
    min_light_lux: 1200,
    max_light_lux: 6000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Haustiere (Calciumoxalate).",
      en: "Toxic to pets."
    },
    difficulty: "easy",
    pruning: {
      de: "Triebspitzen stutzen für kompakten Wuchs, oder an einem Moosstab klettern lassen.",
      en: "Pinch climbing stems to maintain bushiness or train onto trellis."
    },
    propagation: {
      de: "Stammstecklinge wurzeln sehr zügig im Wasser.",
      en: "Stem cuttings root easily in water."
    },
    origin: { de: "Mittel- und Südamerika", en: "Central and South America" }
  },
  {
    id: "houseplant_aglaonema_commutatum",
    name: { de: "Kolbenfaden", en: "Chinese Evergreen (Aglaonema)" },
    scientificName: "Aglaonema commutatum",
    synonyms: ["Kolbenfaden", "Aglaonema", "Chinese Evergreen"],
    category: "aroid",
    watering_interval_days: 9,
    fertilizer_interval_days: 28,
    sunlight: "partial_shade",
    sunlight_text: {
      de: "Halbschatten bis schattig. Gehört zu den schattenverträglichsten Zimmerpflanzen überhaupt.",
      en: "Low light to moderate indirect light. Exceptionally shade-tolerant."
    },
    watering_text: {
      de: "Wenig gießen: Erde zwischen den Wassergaben zu 50% abtrocknen lassen.",
      en: "Low water needs: Let half the soil dry out before watering again."
    },
    min_temp: 16,
    max_temp: 26,
    min_env_humid: 45,
    min_soil_moist: 15,
    max_soil_moist: 45,
    min_light_lux: 600,
    max_light_lux: 4000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Haustiere bei Verzehr.",
      en: "Toxic to cats and dogs."
    },
    difficulty: "easy",
    pruning: {
      de: "Kaum Schnitt nötig. Unansehnliche Blätter am Grund kappen.",
      en: "Minimal pruning; clip yellow leaves at base."
    },
    propagation: {
      de: "Teilung beim Umtopfen oder Kopfstecklinge.",
      en: "Divide root clumps during repotting."
    },
    origin: { de: "Südostasien (Philippinen, Malaysia)", en: "Southeast Asia (Philippines, Malaysia)" }
  },
  {
    id: "houseplant_dieffenbachia_seguine",
    name: { de: "Dieffenbachie", en: "Dumb Cane (Dieffenbachia)" },
    scientificName: "Dieffenbachia seguine",
    synonyms: ["Dieffenbachie", "Giftaron", "Dumb Cane", "Dieffenbachia"],
    category: "aroid",
    watering_interval_days: 7,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell ohne direkte Sonne. Bei zu wenig Licht verblasst die spektakuläre Blattmusterung.",
      en: "Bright indirect light. Variegation fades in low light."
    },
    watering_text: {
      de: "Mäßig feucht halten, oberste 2 cm antrocknen lassen. Ballentrockenheit vermeiden.",
      en: "Keep moderately moist; avoid soggy soil and complete drying."
    },
    min_temp: 17,
    max_temp: 27,
    min_env_humid: 55,
    min_soil_moist: 25,
    max_soil_moist: 55,
    min_light_lux: 1500,
    max_light_lux: 6000,
    pet_toxic: true,
    toxicity_notes: {
      de: "STARK GIFTIG! Pflanzensaft schädigt Schleimhäute und kann Stimmbandlähmung auslösen. Handschuhe tragen, absolut unzugänglich für Haustiere aufstellen.",
      en: "HIGHLY TOXIC! Sap irritates skin and mucous membranes. Keep strictly away from pets and small children."
    },
    difficulty: "easy",
    pruning: {
      de: "Bei Rückschnitt zwingend Handschuhe tragen! Saft nicht berühren.",
      en: "Always wear gloves when pruning due to irritating sap."
    },
    propagation: {
      de: "Stammabschnitte waagerecht auf feuchte Erde legen.",
      en: "Root cane sections horizontally on damp substrate."
    },
    origin: { de: "Tropisches Amerika & Karibik", en: "Tropical America & Caribbean" }
  },
  {
    id: "houseplant_caladium_bicolor_red",
    name: { de: "Buntwurz / Kaladie Rot & Rosa (z. B. Red Flash)", en: "Red & Pink Caladium (Angel Wings)" },
    scientificName: "Caladium bicolor",
    synonyms: [
      "Buntwurz",
      "Kaladie",
      "Caladium",
      "Caladium bicolor",
      "Caladium Red Flash",
      "Caladium Pink Beauty",
      "Caladium Florida Sweetheart",
      "Engelsflügel",
      "Angel Wings"
    ],
    category: "aroid",
    watering_interval_days: 5,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Sehr helles, indirektes Licht bis sanfte Morgen-/Abendsonne. Kräftig rote und rosa Sorten (z. B. 'Red Flash', 'Florida Sweetheart') vertragen und brauchen mehr Licht als weiße Kaladien, damit die Farben leuchten und Stiele kompakt bleiben.",
      en: "Bright indirect light with gentle morning sun. Deep red and pink cultivars ('Red Flash', 'Florida Sweetheart') tolerate and need brighter light than white varieties to keep vivid color and compact stems."
    },
    watering_text: {
      de: "In der Wachstumsphase (Frühling/Sommer) gleichmäßig feucht halten, oberste 2 cm leicht antrocknen lassen; idealerweise weiches Wasser nutzen. Im Herbst ziehen die Blätter natürlich ein (Winterruhe!): dann Gießen stark reduzieren und Knolle kühl-trocken (13–16 °C) überwintern.",
      en: "Keep evenly moist during active spring/summer growth once top 2 cm dry out. Foliage naturally dies back for fall/winter dormancy: reduce watering sharply and store the tuber nearly dry at 13–16 °C."
    },
    min_temp: 18,
    max_temp: 28,
    min_env_humid: 60,
    min_soil_moist: 35,
    max_soil_moist: 65,
    min_light_lux: 1800,
    max_light_lux: 8500,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen, Hunde und Pferde laut ASPCA (unlösliche Calciumoxalat-Kristalle in Blättern, Stielen und Knollen). Beim Teilen von Knollen Handschuhe tragen.",
      en: "Toxic to cats, dogs, and horses per ASPCA (insoluble calcium oxalate crystals in foliage and tubers). Wear gloves when handling tubers."
    },
    difficulty: "medium",
    pruning: {
      de: "Unscheinbare Blütenkolben meist ausbrechen, damit die Kraft in die bunten Blätter geht. Im Herbst eingezogene Stiele erst bodennah abschneiden, wenn sie ganz trocken sind.",
      en: "Pinch off small spathe blooms to favor foliage vigor; trim collapsed stems cleanly once dry in autumn."
    },
    propagation: {
      de: "Knollenteilung im Frühjahr vor dem Neuaustrieb (jedes Teilstück braucht mindestens ein sichtbares Auge/Triebknospe; Schnittflächen antrocknen lassen).",
      en: "Divide dormant tubers in spring before sprouting, ensuring at least one eye/bud per piece and letting cuts callus."
    },
    origin: { de: "Tropisches Südamerika (Brasilien, Amazonas)", en: "Tropical South America (Brazil, Amazon Basin)" }
  },
  {
    id: "houseplant_caladium_candidum",
    name: { de: "Weiße Buntwurz / Kaladie 'Candidum'", en: "White Caladium 'Candidum' (White Queen)" },
    scientificName: "Caladium bicolor 'Candidum'",
    synonyms: [
      "Weiße Buntwurz",
      "Weisse Buntwurz",
      "Caladium Candidum",
      "Candidum",
      "Caladium White Queen",
      "Caladium White Christmas",
      "Weiße Kaladie",
      "Weisse Kaladie",
      "Buntwurz",
      "Kaladie",
      "Caladium"
    ],
    category: "aroid",
    watering_interval_days: 5,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Heller Halbschatten bis weiches, indirektes Licht (Ostfenster oder schattierter Platz). Die papierdünnen, fast weißen Blätter haben wenig Chlorophyll und verbrennen in direkter Sonne viel schneller als rote Sorten.",
      en: "Bright shade to soft indirect light (east window or filtered light). Paper-thin white foliage lacks chlorophyll and scorches much faster in direct sun than red/pink varieties."
    },
    watering_text: {
      de: "Von Frühling bis Spätsommer gleichmäßig feucht halten (keine Staunässe, da Knollen schnell faulen) und nicht besprühen (Flecken auf weißen Blättern). Im Herbst zieht sie vollständig ein (Ruhephase): trocken halten, Knolle bei 13–16 °C ruhen lassen und im Frühjahr neu antreiben.",
      en: "Keep soil evenly moist in spring/summer without waterlogging; avoid misting delicate white leaves. Withhold water almost completely during autumn/winter tuber dormancy (13–16 °C) until spring sprouting."
    },
    min_temp: 18,
    max_temp: 27,
    min_env_humid: 65,
    min_soil_moist: 35,
    max_soil_moist: 65,
    min_light_lux: 1200,
    max_light_lux: 5500,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen, Hunde und Pferde laut ASPCA (unlösliche Calciumoxalat-Kristalle in allen Pflanzenteilen und Knollen).",
      en: "Toxic to cats, dogs, and horses per ASPCA (insoluble calcium oxalate crystals in all plant parts and tubers)."
    },
    difficulty: "medium",
    pruning: {
      de: "Braun geränderte oder im Herbst vergilbte Blätter sauber bodennah abschneiden; Knolle im Topf nicht beschädigen.",
      en: "Trim scorched or autumn-yellowed leaves cleanly at the base without disturbing the tuber."
    },
    propagation: {
      de: "Teilung der Ruheknolle im Frühjahr (Teilstücke mit je mindestens einem Wachstumspunkt; vor dem Einpflanzen Schnittstellen 24 h antrocknen lassen).",
      en: "Divide tubers in early spring with at least one growing eye per section; let cut surfaces callus for 24 h."
    },
    origin: { de: "Kulturform (Ursprung Tropisches Südamerika)", en: "Cultivar (Native to Tropical South America)" }
  },

  // ==========================================================================
  // 2. SUKKULENTEN & WÜSTENPFLANZEN (Sansevieria, Zamioculcas, Crassula, etc.)
  // ==========================================================================
  {
    id: "houseplant_zamioculcas_zamiifolia",
    name: { de: "Glücksfeder (Zamioculcas)", en: "ZZ Plant (Zamioculcas)" },
    scientificName: "Zamioculcas zamiifolia",
    synonyms: ["Glücksfeder", "Gluecksfeder", "Zamioculcas", "Zamie", "ZZ Plant", "Kartonpapier-Palme", "Smaragdpalme"],
    category: "succulent",
    watering_interval_days: 18,
    fertilizer_interval_days: 45,
    sunlight: "partial_shade",
    sunlight_text: {
      de: "Schattig bis hell, verträgt fast jeden Standort außer pralle sengende Mittagssonne. Extrem robust.",
      en: "Low light to bright indirect light. One of the most resilient indoor plants."
    },
    watering_text: {
      de: "Sehr sparsam gießen! Speichert Wasser in knollenartigen Rhizomen. Vor dem Gießen Erde komplett abtrocknen lassen. Überwässerung ist Todesursache Nr. 1.",
      en: "Water very sparingly. Stores water in bulbous rhizomes. Allow soil to dry completely between waterings."
    },
    min_temp: 15,
    max_temp: 32,
    min_env_humid: 30,
    min_soil_moist: 10,
    max_soil_moist: 35,
    min_light_lux: 500,
    max_light_lux: 5000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen und Hunde (Oxalate). Kann bei Verzehr Magen-Darm-Beschwerden auslösen.",
      en: "Toxic to pets upon ingestion."
    },
    difficulty: "easy",
    pruning: {
      de: "Gelbe oder alte Triebe ganz unten an der Knolle abschneiden. Kein Formschnitt nötig.",
      en: "Clip old yellowed stalks flush with the soil line."
    },
    propagation: {
      de: "Teilung der Wurzelknollen beim Umtopfen oder über einzelne Fiederblättchen in Anzuchterde.",
      en: "Rhizome division during repotting or leaf cuttings in soil."
    },
    origin: { de: "Ostafrika (Kenia, Sansibar, Tansania)", en: "East Africa (Kenya, Zanzibar, Tanzania)" }
  },
  {
    id: "houseplant_sansevieria_trifasciata",
    name: { de: "Bogenhanf (Schwiegermutterzunge)", en: "Snake Plant (Sansevieria)" },
    scientificName: "Dracaena trifasciata",
    synonyms: ["Bogenhanf", "Schwiegermutterzunge", "Sansevieria", "Sansevierie", "Snake Plant", "Sansevieria trifasciata", "Bogenhanfpflanze"],
    category: "succulent",
    watering_interval_days: 18,
    fertilizer_interval_days: 45,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Sonne bis Schatten. Wächst bei hellem Licht schneller, überlebt aber problemlos dunkle Ecken.",
      en: "Tolerates full sun down to low light. Thrives on neglect."
    },
    watering_text: {
      de: "Sehr sparsam gießen. Das Substrat muss vor dem nächsten Wässern vollständig austrocknen.",
      en: "Very drought tolerant. Soil must be completely dry before watering."
    },
    min_temp: 12,
    max_temp: 32,
    min_env_humid: 30,
    min_soil_moist: 10,
    max_soil_moist: 30,
    min_light_lux: 600,
    max_light_lux: 8000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Hunde und Katzen durch Saponine (Übelkeit, Speicheln).",
      en: "Toxic to cats and dogs (saponins cause nausea)."
    },
    difficulty: "easy",
    pruning: {
      de: "Beschädigte Außenblätter an der Basis abschneiden. Nicht die Blattspitzen kürzen.",
      en: "Cut damaged outer blades at ground level; do not trim tips."
    },
    propagation: {
      de: "Ausläufer/Kindel beim Umtopfen abtrennen oder Blattstecklinge (ca. 8 cm) in Erde setzen.",
      en: "Divide root pups or take leaf cuttings."
    },
    origin: { de: "Westafrika (Nigeria, Kongo)", en: "West Africa (Nigeria, Congo)" }
  },
  {
    id: "houseplant_sansevieria_cylindrica",
    name: { de: "Zylindrischer Bogenhanf", en: "Cylindrical Snake Plant" },
    scientificName: "Dracaena cylindrica",
    synonyms: ["Zylindrischer Bogenhanf", "Sansevieria cylindrica", "Stabbogenhanf", "Afrikanischer Bogenhanf"],
    category: "succulent",
    watering_interval_days: 20,
    fertilizer_interval_days: 45,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell bis vollsonnig. Kommt auch mit Halbschatten zurecht.",
      en: "Bright indirect to full sun. Tolerates partial shade."
    },
    watering_text: {
      de: "Alle 2-3 Wochen schlückchenweise gießen. Im Winter oft nur 1x pro Monat.",
      en: "Water every 2-3 weeks in summer, once a month in winter."
    },
    min_temp: 12,
    max_temp: 32,
    min_env_humid: 30,
    min_soil_moist: 10,
    max_soil_moist: 30,
    min_light_lux: 800,
    max_light_lux: 10000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Haustiere (Saponine).",
      en: "Toxic to pets."
    },
    difficulty: "easy",
    pruning: {
      de: "Kein Schnitt nötig.",
      en: "No pruning required."
    },
    propagation: {
      de: "Über Kindel/Ausläufer.",
      en: "Propagate by separating pups."
    },
    origin: { de: "Angola", en: "Angola" }
  },
  {
    id: "houseplant_crassula_ovata",
    name: { de: "Geldbaum (Pfennigbaum)", en: "Jade Plant (Money Tree)" },
    scientificName: "Crassula ovata",
    synonyms: ["Geldbaum", "Pfennigbaum", "Dickblatt", "Jade Plant", "Crassula", "Glücksbaum"],
    category: "succulent",
    watering_interval_days: 14,
    fertilizer_interval_days: 30,
    sunlight: "full_sun",
    sunlight_text: {
      de: "Vollsonnig bis sehr hell. Braucht direktes Sonnenlicht für kompakte Wuchsform und rote Blattränder.",
      en: "Full sun to very bright light. Direct sunlight promotes compact growth."
    },
    watering_text: {
      de: "Durchdringend gießen, danach Erde völlig austrocknen lassen. Fette Blätter speichern wochenlang Wasser.",
      en: "Soak and dry method: Allow soil to dry out thoroughly between waterings."
    },
    min_temp: 10,
    max_temp: 32,
    min_env_humid: 30,
    min_soil_moist: 10,
    max_soil_moist: 35,
    min_light_lux: 3000,
    max_light_lux: 25000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen und Hunde (führt zu Erbrechen, Lethargie und verlangsamtem Puls).",
      en: "Toxic to cats and dogs (causes vomiting and lethargy)."
    },
    difficulty: "easy",
    pruning: {
      de: "Kann problemlos zurückgeschnitten werden, um eine baumartige Krone zu formen.",
      en: "Responds great to pruning to develop a bonsai-like trunk and canopy."
    },
    propagation: {
      de: "Blatt- oder Kopfstecklinge 2 Tage antrocknen lassen, dann in feine Kakteenerde stecken.",
      en: "Leaf or stem cuttings calloused for 2 days, then planted in cactus mix."
    },
    origin: { de: "Südafrika, Mosambik", en: "South Africa, Mozambique" }
  },
  {
    id: "houseplant_beaucarnea_recurvata",
    name: { de: "Elefantenfuß (Flaschenbaum)", en: "Ponytail Palm (Elephant Foot)" },
    scientificName: "Beaucarnea recurvata",
    synonyms: ["Elefantenfuß", "Elefantenfuss", "Flaschenbaum", "Ponytail Palm", "Wasserpalme", "Nolina"],
    category: "succulent",
    watering_interval_days: 16,
    fertilizer_interval_days: 30,
    sunlight: "full_sun",
    sunlight_text: {
      de: "Sehr hell bis vollsonnig. Liebt Fensterplätze mit direkter Sonneneinstrahlung.",
      en: "Bright direct sunlight to bright indirect light."
    },
    watering_text: {
      de: "Wenig gießen: Der dicke, knollige Stamm (Caudex) dient als riesiger Wasserspeicher. Vor dem nächsten Gießen komplett austrocknen lassen.",
      en: "Water sparingly: Bulbous trunk stores large reserves of water. Allow soil to dry completely."
    },
    min_temp: 10,
    max_temp: 30,
    min_env_humid: 35,
    min_soil_moist: 10,
    max_soil_moist: 35,
    min_light_lux: 2500,
    max_light_lux: 20000,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Katzen und Hunde! Katzen spielen gern mit den herabhängenden Blättern.",
      en: "🐾 PET SAFE: Non-toxic to cats and dogs according to ASPCA."
    },
    difficulty: "easy",
    pruning: {
      de: "Braune Blattspitzen mit der Schere vorsichtig stutzen, dabei einen feinen braunen Rand stehen lassen.",
      en: "Trim brown tips with shears; do not cut into green tissue."
    },
    propagation: {
      de: "Abtrennung von Nebentrieben an der Stammbasis (anspruchsvoll).",
      en: "Separation of side offshoots in spring."
    },
    origin: { de: "Ost-Mexiko", en: "Eastern Mexico" }
  },
  {
    id: "houseplant_aloe_vera",
    name: { de: "Echte Aloe (Aloe Vera)", en: "Aloe Vera" },
    scientificName: "Aloe vera",
    synonyms: ["Aloe Vera", "Echte Aloe", "Wüstenlilie", "Aloe"],
    category: "succulent",
    watering_interval_days: 14,
    fertilizer_interval_days: 30,
    sunlight: "full_sun",
    sunlight_text: {
      de: "Sonnig bis vollsonnig. Ideal für Südfenster.",
      en: "Full sun to bright direct light."
    },
    watering_text: {
      de: "Mäßig gießen: Substrat vollständig abtrocknen lassen. Keinesfalls Wasser in die Rosette gießen (Fäulnisgefahr).",
      en: "Soak and dry. Never pour water into the central rosette."
    },
    min_temp: 10,
    max_temp: 35,
    min_env_humid: 30,
    min_soil_moist: 10,
    max_soil_moist: 35,
    min_light_lux: 3000,
    max_light_lux: 25000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Hunde und Katzen (Aloin in der Blattrinde führt zu Durchfall und Lethargie).",
      en: "Toxic to cats and dogs (aloin causes lethargy and diarrhea)."
    },
    difficulty: "easy",
    pruning: {
      de: "Untere, verbrauchte Blätter direkt an der Basis vorsichtig abschneiden.",
      en: "Harvest or prune outer mature leaves at the base."
    },
    propagation: {
      de: "Bildet zahlreiche Kindel (Seitensprosse), die einfach mit Wurzeln abgetrennt und eingetopft werden.",
      en: "Readily produces pups (offsets) around base."
    },
    origin: { de: "Arabische Halbinsel", en: "Arabian Peninsula" }
  },
  {
    id: "houseplant_senecio_rowleyanus",
    name: { de: "Erbsenpflanze (Perlenschnur)", en: "String of Pearls" },
    scientificName: "Curio rowleyanus",
    synonyms: ["Erbsenpflanze", "Perlenschnur", "String of Pearls", "Senecio rowleyanus", "Erbsenkette"],
    category: "succulent",
    watering_interval_days: 14,
    fertilizer_interval_days: 30,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Sehr hell mit etwas milder Morgen- oder Abendsonne. Auf ausreichende Beleuchtung der Oberseite im Topf achten.",
      en: "Bright indirect light with a few hours of gentle morning sun. Ensure top of pot gets light."
    },
    watering_text: {
      de: "Erst gießen, wenn die kugeligen 'Erbsen' leicht einschrumpeln und das Substrat trocken ist. Extrem anfällig für Wurzelfäule.",
      en: "Water only when pearls slightly shrivel and soil is dry."
    },
    min_temp: 13,
    max_temp: 28,
    min_env_humid: 35,
    min_soil_moist: 10,
    max_soil_moist: 30,
    min_light_lux: 2500,
    max_light_lux: 12000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Haustiere bei Verzehr (Pyrrolizidinalkaloide). Unbedingt hoch aufhängen.",
      en: "Toxic to cats and dogs."
    },
    difficulty: "medium",
    pruning: {
      de: "Zu lange Perlenstränge einkürzen; Schnittreste oben auf die Erde legen, um die Pflanze dichter zu machen.",
      en: "Trim long strands and coil cuttings back into pot to create full crown."
    },
    propagation: {
      de: "Triebstücke einfach flach auf feuchte Kakteenerde legen – sie wurzeln an den Knoten an.",
      en: "Lay vine cuttings on moist soil; nodes root within weeks."
    },
    origin: { de: "Südwestafrika (Namibia)", en: "Southwestern Africa (Namibia)" }
  },
  {
    id: "houseplant_ceropegia_woodii",
    name: { de: "Leuchterblume (String of Hearts)", en: "String of Hearts (Rosary Vine)" },
    scientificName: "Ceropegia woodii",
    synonyms: ["Leuchterblume", "String of Hearts", "Herzenkette", "Herzblattranke", "Ceropegia"],
    category: "succulent",
    watering_interval_days: 12,
    fertilizer_interval_days: 30,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Sehr hell, verträgt sanfte Morgen-/Abendsonne. Bei viel Licht färben sich die Blattunterseiten rosa-lila.",
      en: "Bright indirect light with some direct morning sun. Light intensifies pink undersides."
    },
    watering_text: {
      de: "Erde zwischen den Wassergaben vollständig austrocknen lassen. Bildet kleine Knöllchen an den Trieben.",
      en: "Allow soil to dry completely between waterings."
    },
    min_temp: 14,
    max_temp: 28,
    min_env_humid: 40,
    min_soil_moist: 10,
    max_soil_moist: 35,
    min_light_lux: 2000,
    max_light_lux: 10000,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Katzen und Hunde! Tolle tierfreundliche Hängepflanze.",
      en: "🐾 PET SAFE: Non-toxic to dogs and cats."
    },
    difficulty: "easy",
    pruning: {
      de: "Ranken können beliebig auf Wunschlänge gekürzt werden.",
      en: "Trim tendrils to desired hanging length."
    },
    propagation: {
      de: "Triebstücke oder Knöllchen (Tuberkel) auf feuchtes Moos oder Erde legen.",
      en: "Root vine cuttings or tubers pinned into soil."
    },
    origin: { de: "Südafrika, Simbabwe", en: "South Africa, Zimbabwe" }
  },
  {
    id: "houseplant_echeveria",
    name: { de: "Echeveria (Rosetten-Sukkulente)", en: "Echeveria" },
    scientificName: "Echeveria",
    synonyms: [
      "Echeveria",
      "Echeverie",
      "Rosettensukkulente",
      "Rosetten-Sukkulente",
      "Steinrose"
    ],
    category: "succulent",
    watering_interval_days: 18,
    fertilizer_interval_days: 45,
    sunlight: "full_sun",
    sunlight_text: {
      de: "Vollsonnig (mind. 4–6 Stunden direkte Sonne täglich am Süd- oder Westfenster). Bei Lichtmangel schießt sie lang und verliert die kompakte Rosettenform.",
      en: "Bright direct sun (4-6 hours daily at south/west window); stretches out (etiolates) in low light."
    },
    watering_text: {
      de: "Durchdringend gießen, danach komplett austrocknen lassen. KEIN Wasser in die Blattrosette gießen (Fäulnisgefahr). Im Winter nur sehr selten wässern.",
      en: "Soak and dry completely between waterings; never pool water inside the central rosette."
    },
    min_temp: 10,
    max_temp: 32,
    min_env_humid: 30,
    min_soil_moist: 5,
    max_soil_moist: 25,
    min_light_lux: 4000,
    max_light_lux: 30000,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Katzen, Hunde und Pferde laut ASPCA!",
      en: "🐾 PET SAFE: Non-toxic to cats, dogs, and horses according to ASPCA."
    },
    difficulty: "easy",
    pruning: {
      de: "Untere vertrocknete Blätter vorsichtig abzupfen; verblühte Blütenstiele abschneiden.",
      en: "Gently remove dried lower leaves; clip spent flower stalks."
    },
    propagation: {
      de: "Gesunde Einzelblätter abdrehen, 2–3 Tage antrocknen lassen und flach auf trockene Kakteenerde legen.",
      en: "Twist off healthy leaves, callous 2-3 days, and lay flat on dry cactus mix."
    },
    origin: { de: "Mexiko & Mittelamerika", en: "Mexico & Central America" }
  },
  {
    id: "houseplant_haworthiopsis_attenuata",
    name: { de: "Zebra-Haworthia (Zebrawarze)", en: "Zebra Plant (Haworthiopsis attenuata)" },
    scientificName: "Haworthiopsis attenuata",
    synonyms: [
      "Haworthia",
      "Haworthiopsis",
      "Haworthiopsis attenuata",
      "Haworthia fasciata",
      "Zebrawarze",
      "Zebra-Haworthia",
      "Zebrasukkulente"
    ],
    category: "succulent",
    watering_interval_days: 18,
    fertilizer_interval_days: 45,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht – verträgt anders als Echeverien auch Halbschatten gut. Pralle Mittagssonne meiden (Blätter verfärben sich sonst braunrot).",
      en: "Bright indirect light; tolerates partial shade better than most succulents. Harsh sun turns leaves reddish-brown."
    },
    watering_text: {
      de: "Substrat zwischen den Wassergaben vollständig abtrocknen lassen; im Winter ca. 1x pro Monat leicht gießen. Staunässe vermeiden.",
      en: "Allow soil to dry completely between waterings (about once a month in winter)."
    },
    min_temp: 10,
    max_temp: 28,
    min_env_humid: 30,
    min_soil_moist: 5,
    max_soil_moist: 30,
    min_light_lux: 1500,
    max_light_lux: 10000,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Katzen, Hunde und Pferde laut ASPCA! (Nur auf die steifen Blattspitzen achten.)",
      en: "🐾 PET SAFE: Chemically non-toxic to cats, dogs, and horses per ASPCA."
    },
    difficulty: "easy",
    pruning: {
      de: "Kein Schnitt nötig; nur komplett vertrocknete Außenblätter entfernen.",
      en: "No pruning needed; remove only fully dried outer leaves."
    },
    propagation: {
      de: "Bildet rund um die Mutterpflanze zahlreiche Kindel, die beim Umtopfen leicht abgetrennt werden können.",
      en: "Produces numerous basal offsets (pups) easily separated when repotting."
    },
    origin: { de: "Südafrika (Ostkap)", en: "South Africa (Eastern Cape)" }
  },
  {
    id: "houseplant_agave_desmettiana",
    name: { de: "Glatte Agave (Agave desmettiana)", en: "Smooth Agave (Agave desmettiana)" },
    scientificName: "Agave desmettiana",
    synonyms: [
      "Agave desmettiana",
      "Glatte Agave",
      "Smooth Agave",
      "Dwarf Century Plant",
      "Agave",
      "Agave Variegata"
    ],
    category: "succulent",
    watering_interval_days: 14,
    fertilizer_interval_days: 45,
    sunlight: "full_sun",
    sunlight_text: {
      de: "Sehr sonnig bis hell (Süd-/Westfenster oder sonniger Balkon im Sommer). Bunte Formen ('Variegata') vertragen im Hochsommer leichte Nachmittagsschattierung.",
      en: "Full sun to very bright light (south/west window or sunny patio in summer); variegated forms appreciate light afternoon shade in peak heat."
    },
    watering_text: {
      de: "Durchdringend gießen und Substrat danach komplett abtrocknen lassen. Durch dünnere, glatte Blätter etwas durstiger als Wüsten-Agaven; im Winter bei kühlerem Stand nur alle 4 Wochen minimal gießen.",
      en: "Water thoroughly then let fast-draining cactus mix dry completely; water sparingly once a month in cool winter rest."
    },
    min_temp: 8,
    max_temp: 32,
    min_env_humid: 25,
    min_soil_moist: 5,
    max_soil_moist: 30,
    min_light_lux: 3500,
    max_light_lux: 30000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen und Hunde (Saponine und Oxalat-Kristalle im Pflanzensaft reizen Haut, Maul und Magen). Glatte Blattränder, aber spitzer Enddorn!",
      en: "Toxic to cats and dogs (saponins and calcium oxalate crystals in irritating sap); spineless leaf edges, but sharp terminal spine."
    },
    difficulty: "easy",
    pruning: {
      de: "Vertrocknete untere Blätter sauber am Stamm abschneiden; wegen reizendem Pflanzensaft Handschuhe tragen.",
      en: "Trim dried lower leaves cleanly at base; wear gloves to avoid sap irritation."
    },
    propagation: {
      de: "Bildet Kindel (Ableger) an der Basis und Bulbillen nach einer Blüte, die sich nach 2–3 Tagen Antrocknen in Kakteenerde einpflanzen lassen.",
      en: "Separate basal pups, let callous 2-3 days, and pot in gritty cactus mix."
    },
    origin: { de: "Mexiko (Kulturform)", en: "Mexico (Cultivated)" }
  },
  {
    id: "houseplant_agave_attenuata",
    name: { de: "Schwanenhals-Agave (Agave attenuata)", en: "Fox Tail Agave (Agave attenuata)" },
    scientificName: "Agave attenuata",
    synonyms: [
      "Agave attenuata",
      "Schwanenhals-Agave",
      "Schwanenhalsagave",
      "Fox Tail Agave",
      "Lion's Tail Agave",
      "Stachellose Agave",
      "Agave"
    ],
    category: "succulent",
    watering_interval_days: 14,
    fertilizer_interval_days: 45,
    sunlight: "full_sun",
    sunlight_text: {
      de: "Sehr hell bis sonnig – im Zimmer am Süd-/Westfenster. Anders als harte Wüsten-Agaven bevorzugt sie im heißen Hochsommer leicht gefilterte Mittagssonne.",
      en: "Bright light to full sun (south/west window); prefers light afternoon filtering during intense summer heat."
    },
    watering_text: {
      de: "Substrat zwischen den Wassergaben gut abtrocknen lassen; Staunässe führt schnell zu Stammfäule. Im kühlen Winter (10–15 °C) fast trocken halten.",
      en: "Allow cactus mix to dry thoroughly between waterings to prevent stem rot; keep mostly dry in cool winter."
    },
    min_temp: 8,
    max_temp: 30,
    min_env_humid: 30,
    min_soil_moist: 5,
    max_soil_moist: 30,
    min_light_lux: 3000,
    max_light_lux: 25000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Saft leicht giftig/reizend für Katzen, Hunde und Haut (Saponine & Calciumoxalate), ABER völlig ohne Stacheln und Enddorn – mechanisch sicherer als fast alle anderen Agaven.",
      en: "Sap is mildly toxic/irritating to cats, dogs, and skin, though completely spineless and soft-tipped."
    },
    difficulty: "easy",
    pruning: {
      de: "Alte, welke Unterblätter am Stamm entfernen (es entsteht mit den Jahren ein typischer kurzer Palmen-Stamm).",
      en: "Remove yellowing lower leaves along the short developing trunk."
    },
    propagation: {
      de: "Stammkindel abtrennen, Schnittstelle 3–4 Tage trocknen lassen und in mineralische Sukkulentenerde setzen.",
      en: "Detach basal offsets, callous 3-4 days, and root in gritty succulent soil."
    },
    origin: { de: "Zentral-Mexiko (Jalisco)", en: "Central Mexico (Jalisco)" }
  },
  {
    id: "houseplant_agave_victoriae_reginae",
    name: { de: "Königin-Viktoria-Agave (Agave victoriae-reginae)", en: "Queen Victoria Agave (Agave victoriae-reginae)" },
    scientificName: "Agave victoriae-reginae",
    synonyms: [
      "Agave victoriae-reginae",
      "Königin-Viktoria-Agave",
      "Koenigin-Viktoria-Agave",
      "Queen Victoria Agave",
      "Viktoria-Agave",
      "Agave"
    ],
    category: "succulent",
    watering_interval_days: 21,
    fertilizer_interval_days: 60,
    sunlight: "full_sun",
    sunlight_text: {
      de: "Vollsonnig – braucht so viel direkte Sonne wie möglich (Südfenster), damit die kompakte Kugelrosette mit den weißen Zeichnungen nicht vergeilt.",
      en: "Full direct sun (brightest south window) to maintain the tight spherical rosette and crisp white leaf markings."
    },
    watering_text: {
      de: "Extrem sparsam gießen: Erst wässern, wenn das sehr mineralische Substrat komplett durchgetrocknet ist. Im kühlen Winter (5–12 °C) praktisch trocken halten.",
      en: "Very drought-tolerant: water deeply only when gritty mineral mix is completely dry; keep almost dry in cool winter."
    },
    min_temp: 5,
    max_temp: 35,
    min_env_humid: 20,
    min_soil_moist: 5,
    max_soil_moist: 20,
    min_light_lux: 5000,
    max_light_lux: 35000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen und Hunde durch reizenden Pflanzensaft (Saponine/Oxalate) UND extrem harte, scharfe Enddornen – außerhalb der Reichweite von Kindern und Tieren platzieren.",
      en: "Toxic sap to cats and dogs plus very hard, needle-sharp terminal leaf spines; place well out of reach."
    },
    difficulty: "easy",
    pruning: {
      de: "Wächst sehr langsam und kompakt; kein Rückschnitt außer Entfernen vollständig vertrockneter Altblätter.",
      en: "Very slow, compact grower; remove only completely dried bottom leaves."
    },
    propagation: {
      de: "Über seltene Basiskindel (vorsichtig mit festem Handschutz abtrennen) oder Aussaat.",
      en: "From occasional basal pups (handled with thick gloves) or seeds."
    },
    origin: { de: "Nordost-Mexiko (Chihuahua-Wüste)", en: "Northeastern Mexico (Chihuahuan Desert)" }
  },

  // ==========================================================================
  // 2b. KAKTEEN (Cacti)
  // ==========================================================================
  {
    id: "houseplant_schlumbergera",
    name: { de: "Weihnachtskaktus (Gliederkaktus)", en: "Christmas / Thanksgiving Cactus (Schlumbergera)" },
    scientificName: "Schlumbergera truncata",
    synonyms: [
      "Weihnachtskaktus",
      "Gliederkaktus",
      "Schlumbergera",
      "Schlumbergera truncata",
      "Christmas Cactus",
      "Thanksgiving Cactus",
      "Kaktus"
    ],
    category: "cactus",
    watering_interval_days: 9,
    fertilizer_interval_days: 28,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht (Epiphyt aus dem Regenwald, kein Wüstenkaktus!). Pralle Nachmittagssonne meiden, sonst färben sich Triebe rötlich.",
      en: "Bright indirect light (tropical jungle epiphyte, not a desert cactus). Avoid harsh afternoon sun."
    },
    watering_text: {
      de: "Gießen, wenn die obersten 2-3 cm der Erde trocken sind. Nicht staunass halten, aber anders als Wüstenkakteen nicht wochenlang völlig austrocknen lassen.",
      en: "Water when top 2-3 cm of soil is dry; do not leave bone-dry for extended periods or soggy."
    },
    min_temp: 12,
    max_temp: 25,
    min_env_humid: 50,
    min_soil_moist: 20,
    max_soil_moist: 50,
    min_light_lux: 1500,
    max_light_lux: 7500,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Katzen, Hunde und Pferde laut ASPCA! Dornenloser Kaktus ideal für Tierhaushalte.",
      en: "🐾 PET SAFE: Non-toxic to cats, dogs, and horses per ASPCA (spineless cactus)."
    },
    difficulty: "easy",
    pruning: {
      de: "Nach der Blüte einzelne Triebglieder abdrehen für kompakteren Wuchs; ab Herbst kühler (ca. 12–15 °C) und dunkler stellen regt neue Blütenknospen an.",
      en: "Twist off segments after blooming to keep compact; cooler autumn nights trigger new buds."
    },
    propagation: {
      de: "Abgedrehte Triebabschnitte (2–3 Glieder) 1–2 Tage antrocknen lassen und in leicht feuchte Kakteenerde stecken.",
      en: "Callous 2-3 segment cuttings for 1-2 days, then insert into lightly moist cactus mix."
    },
    origin: { de: "Südost-Brasilien (Regenwald)", en: "Southeastern Brazil (Rainforest)" }
  },
  {
    id: "houseplant_opuntia_microdasys",
    name: { de: "Hasenohrkaktus (Feigenkaktus)", en: "Bunny Ears Cactus (Opuntia microdasys)" },
    scientificName: "Opuntia microdasys",
    synonyms: [
      "Hasenohrkaktus",
      "Hasenohr-Kaktus",
      "Opuntia microdasys",
      "Opuntia",
      "Feigenkaktus",
      "Bunny Ears Cactus",
      "Kaktus"
    ],
    category: "cactus",
    watering_interval_days: 20,
    fertilizer_interval_days: 45,
    sunlight: "full_sun",
    sunlight_text: {
      de: "Vollsonnig am Süd- oder Westfenster. Braucht mehrere Stunden direkte Sonne täglich für kompakten Wuchs.",
      en: "Full sun (south or west window). Needs several hours of direct sunlight daily."
    },
    watering_text: {
      de: "Sehr sparsam gießen: Substrat zwischen den Wassergaben vollständig austrocknen lassen. Im Winter bei kühlem Stand kaum bis gar nicht gießen.",
      en: "Allow potting mix to dry completely between waterings. Water very sparingly in winter."
    },
    min_temp: 8,
    max_temp: 35,
    min_env_humid: 25,
    min_soil_moist: 5,
    max_soil_moist: 25,
    min_light_lux: 4000,
    max_light_lux: 30000,
    pet_toxic: false,
    toxicity_notes: {
      de: "Chemisch UNGIFTIG laut ASPCA, ABER ⚠️ mechanisch gefährlich: trägt winzige Widerhaken-Borsten (Glochidien), die bei Berührung schmerzhaft in Haut, Pfoten und Maul stecken bleiben!",
      en: "Chemically non-toxic per ASPCA, BUT mechanical hazard: tiny barbed glochids detach on touch and lodge in skin/paws/mouth."
    },
    difficulty: "easy",
    pruning: {
      de: "Immer nur mit dicken Lederhandschuhen oder Grillzange anfassen! Abgebrochene Ohren lassen sich leicht neu bewurzeln.",
      en: "Handle only with thick gloves or tongs due to fine glochids."
    },
    propagation: {
      de: "Einzelnes 'Ohr' (Kladodium) abtrennen, Schnittstelle 5–7 Tage trocknen lassen und auf mineralische Kakteenerde setzen.",
      en: "Allow detached pad to callous for 5-7 days, then plant shallowly in gritty cactus soil."
    },
    origin: { de: "Zentral- und Nordmexiko", en: "Central and Northern Mexico" }
  },
  {
    id: "houseplant_echinocactus_grusonii",
    name: { de: "Schwiegermuttersitz (Goldkugelkaktus)", en: "Golden Barrel Cactus (Echinocactus grusonii)" },
    scientificName: "Echinocactus grusonii",
    synonyms: [
      "Schwiegermuttersitz",
      "Goldkugelkaktus",
      "Kugelkaktus",
      "Echinocactus grusonii",
      "Golden Barrel Cactus",
      "Kaktus"
    ],
    category: "cactus",
    watering_interval_days: 21,
    fertilizer_interval_days: 60,
    sunlight: "full_sun",
    sunlight_text: {
      de: "Maximale direkte Sonne (Südfenster). Bei zu wenig Licht verliert er die Kugelform und vergeilt.",
      en: "Maximum direct sunlight (south window). Insufficient light distorts its spherical shape."
    },
    watering_text: {
      de: "Sehr selten gießen: Erst wieder wässern, wenn das mineralische Substrat restlos trocken ist. Im Winter (Nov–März) bei kühlem Standort komplett trocken halten.",
      en: "Water deeply only when gritty mix is completely dry. Keep dry through cool winter dormancy."
    },
    min_temp: 6,
    max_temp: 35,
    min_env_humid: 25,
    min_soil_moist: 5,
    max_soil_moist: 25,
    min_light_lux: 5000,
    max_light_lux: 35000,
    pet_toxic: false,
    toxicity_notes: {
      de: "Chemisch ungiftig, aber ⚠️ mechanisches Verletzungsrisiko durch lange, harte und sehr spitze goldene Dornen!",
      en: "Chemically non-toxic, but significant mechanical hazard from dense, sharp rigid spines."
    },
    difficulty: "easy",
    pruning: {
      de: "Kein Schnitt nötig. Beim Umtopfen Zeitungspapier-Schlaufe oder dicke Schutzhandschuhe verwenden.",
      en: "No pruning needed; wrap in folded newspaper or heavy gloves when repotting."
    },
    propagation: {
      de: "Über Samen (bildet selten Basalsprosse im hohen Alter).",
      en: "Propagated primarily via seed (rarely offsets when mature)."
    },
    origin: { de: "Zentral-Mexiko (Querétaro & Hidalgo)", en: "Central Mexico (Querétaro & Hidalgo)" }
  },
  {
    id: "houseplant_mammillaria",
    name: { de: "Warzenkaktus (Mammillaria)", en: "Pincushion Cactus (Mammillaria)" },
    scientificName: "Mammillaria",
    synonyms: [
      "Warzenkaktus",
      "Mammillaria",
      "Mammillaria fragilis",
      "Nadelkissenkaktus",
      "Pincushion Cactus",
      "Kaktus"
    ],
    category: "cactus",
    watering_interval_days: 18,
    fertilizer_interval_days: 45,
    sunlight: "full_sun",
    sunlight_text: {
      de: "Hell bis vollsonnig (mind. 4–6 Stunden direkte Sonne täglich) für kompakten Wuchs und typische Blütenkränze.",
      en: "Bright direct sunlight (4-6 hours daily) promotes compact form and flower rings."
    },
    watering_text: {
      de: "Erde zwischen den Wassergaben vollständig abtrocknen lassen; extrem empfindlich auf Staunässe. Im Winter kaum gießen.",
      en: "Allow soil to dry completely between soakings; water minimally in winter."
    },
    min_temp: 7,
    max_temp: 35,
    min_env_humid: 25,
    min_soil_moist: 5,
    max_soil_moist: 25,
    min_light_lux: 4000,
    max_light_lux: 30000,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 Chemisch UNGIFTIG laut ASPCA (z. B. Mammillaria fragilis), jedoch ⚠️ Verletzungsgefahr durch feine oder hakige Dornen.",
      en: "🐾 Chemically non-toxic per ASPCA (e.g. Mammillaria fragilis), though sharp/hooked spines pose a physical hazard."
    },
    difficulty: "easy",
    pruning: {
      de: "Kein Schnitt nötig; vertrocknete Blütenreste vorsichtig mit Pinzette entfernen.",
      en: "No pruning needed; remove spent dry blooms carefully with tweezers."
    },
    propagation: {
      de: "Viele Arten bilden reichlich Seitensprosse (Kindel), die nach 3–5 Tagen Antrocknen in Kakteenerde wurzeln.",
      en: "Many species produce offsets easily rooted in cactus mix after callousing 3-5 days."
    },
    origin: { de: "Mexiko & Südwesten der USA", en: "Mexico & Southwestern USA" }
  },
  {
    id: "houseplant_rhipsalis",
    name: { de: "Korallenkaktus (Binsenkaktus)", en: "Mistletoe Cactus (Rhipsalis)" },
    scientificName: "Rhipsalis baccifera",
    synonyms: [
      "Rhipsalis",
      "Rhipsalis baccifera",
      "Korallenkaktus",
      "Binsenkaktus",
      "Mistletoe Cactus",
      "Hängekaktus",
      "Kaktus"
    ],
    category: "cactus",
    watering_interval_days: 7,
    fertilizer_interval_days: 28,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht (Regenwald-Epiphyt, kein Wüstenkaktus!). Sanfte Morgensonne wird vertragen, pralle Nachmittagssonne verbrennt die Triebe.",
      en: "Bright indirect light (tropical epiphyte, not a desert cactus); avoid harsh afternoon sun."
    },
    watering_text: {
      de: "In der Wachstumszeit leicht feucht halten (oberste 1-2 cm antrocknen lassen). Im Winter seltener gießen, aber niemals so lange austrocknen lassen wie Wüstenkakteen.",
      en: "Keep lightly moist in spring/summer (top 1-2 cm dry); never allow prolonged full drought like desert cacti."
    },
    min_temp: 14,
    max_temp: 27,
    min_env_humid: 55,
    min_soil_moist: 20,
    max_soil_moist: 55,
    min_light_lux: 1200,
    max_light_lux: 6500,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Katzen, Hunde und Pferde laut ASPCA! Dornenloser Hängekaktus ideal für Tierhaushalte.",
      en: "🐾 PET SAFE: Non-toxic to cats, dogs, and horses per ASPCA (spineless trailing cactus)."
    },
    difficulty: "easy",
    pruning: {
      de: "Zu lange Triebe lassen sich jederzeit einfach an einem Glied abschneiden.",
      en: "Trim overly long trailing stems cleanly at any joint."
    },
    propagation: {
      de: "Abgeschnittene Triebstücke 1–2 Tage antrocknen lassen und direkt in lockere, humose Kakteenerde stecken.",
      en: "Callous stem cuttings 1-2 days, then insert into airy cactus/epiphyte mix."
    },
    origin: { de: "Mittel- und Südamerika (Regenwald)", en: "Central and South America (Rainforest)" }
  },

  // ==========================================================================
  // 3. FEIGEN- & FICUS-ARTEN (Ficus elastica, benjamina, lyrata)
  // ==========================================================================
  {
    id: "houseplant_ficus_elastica",
    name: { de: "Gummibaum", en: "Rubber Tree (Ficus elastica)" },
    scientificName: "Ficus elastica",
    synonyms: ["Gummibaum", "Ficus elastica", "Kautschukbaum", "Rubber Tree", "Rubber Plant"],
    category: "ficus",
    watering_interval_days: 8,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Viel helles, indirektes Licht. Etwas Vormittagssonne wird sehr gut vertragen.",
      en: "Bright indirect light with some gentle morning sun."
    },
    watering_text: {
      de: "Erst gießen, wenn die obere Hälfte des Substrats trocken ist. Staunässe führt zu Blattfall.",
      en: "Allow top half of soil to dry out. Dislikes soggy roots."
    },
    min_temp: 15,
    max_temp: 28,
    min_env_humid: 45,
    min_soil_moist: 20,
    max_soil_moist: 50,
    min_light_lux: 1800,
    max_light_lux: 10000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Haustiere (Milchsaft enthält Ficin und Kautschuk; reizt Haut und Magen).",
      en: "Toxic to cats and dogs (milky sap causes skin and oral irritation)."
    },
    difficulty: "easy",
    pruning: {
      de: "Kappen des Haupttriebs im Frühjahr regt Verzweigung an. Wunde mit feuchtem Tuch tupfen (Milchsaft).",
      en: "Prune top stem in spring to encourage bushy branching. Dab milky sap with damp cloth."
    },
    propagation: {
      de: "Kopfstecklinge oder Moosabmoosen im Sommer.",
      en: "Tip cuttings or air layering in spring/summer."
    },
    origin: { de: "Südostasien (Indien, Malaysia)", en: "Southeast Asia (India, Malaysia)" }
  },
  {
    id: "houseplant_ficus_elastica_tineke",
    name: { de: "Buntblättriger Gummibaum 'Tineke'", en: "Variegated Rubber Tree (Ficus elastica 'Tineke')" },
    scientificName: "Ficus elastica 'Tineke'",
    synonyms: [
      "Ficus elastica Tineke",
      "Ficus elastica 'Tineke'",
      "Ficus Tineke",
      "Tineke",
      "Gummibaum Tineke",
      "Panaschierter Gummibaum"
    ],
    category: "ficus",
    watering_interval_days: 8,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Sehr helles, indirektes Licht (mehr Licht als beim grünen Gummibaum nötig, sonst verblassen die cremefarbenen Ränder). Sanfte Morgensonne tut gut.",
      en: "Bright indirect light with gentle morning sun to keep creamy variegation crisp. Avoid harsh midday sun."
    },
    watering_text: {
      de: "Obere 4-5 cm Erde vor dem nächsten Gießen gut abtrocknen lassen. Staunässe führt rasch zu braunen Flecken und Blattabwurf.",
      en: "Allow top 5 cm of soil to dry out before watering. Sensitive to wet feet."
    },
    min_temp: 16,
    max_temp: 29,
    min_env_humid: 45,
    min_soil_moist: 20,
    max_soil_moist: 50,
    min_light_lux: 2200,
    max_light_lux: 11000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen, Hunde und Pferde laut ASPCA (Milchsaft mit Ficin und Ficusin reizt Haut, Mund und Magen).",
      en: "Toxic to cats, dogs, and horses per ASPCA (milky latex sap causes oral and skin irritation)."
    },
    difficulty: "easy",
    pruning: {
      de: "Haupttrieb im Frühjahr kappen regt Verzweigung an. Austretenden Milchsaft mit feuchtem Tuch abtupfen (Handschuhe empfohlen).",
      en: "Prune top stem in spring to encourage branching. Dab milky sap with damp cloth (wear gloves)."
    },
    propagation: {
      de: "Kopfstecklinge oder Abmoosen im Frühjahr/Sommer.",
      en: "Tip cuttings or air layering in spring/summer."
    },
    origin: { de: "Kulturform (Ursprung Südostasien)", en: "Cultivar (Native to Southeast Asia)" }
  },
  {
    id: "houseplant_ficus_elastica_ruby",
    name: { de: "Rot-Bunter Gummibaum 'Ruby'", en: "Ruby Rubber Tree (Ficus elastica 'Ruby')" },
    scientificName: "Ficus elastica 'Ruby'",
    synonyms: [
      "Ficus elastica Ruby",
      "Ficus elastica 'Ruby'",
      "Ficus Ruby",
      "Ruby",
      "Gummibaum Ruby",
      "Rosa Gummibaum"
    ],
    category: "ficus",
    watering_interval_days: 8,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Sehr helles, indirektes Licht mit milder Morgen-/Abendsonne. Ohne viel Licht verliert der Austrieb sein intensives Korallen-Rosa.",
      en: "Very bright indirect light with gentle morning sun to keep vibrant pink and ruby tones."
    },
    watering_text: {
      de: "Obere 4-5 cm des Substrats abtrocknen lassen, dann durchdringend gießen. Im Winter deutlich sparsamer.",
      en: "Allow top 5 cm of soil to dry out between waterings; reduce in winter."
    },
    min_temp: 16,
    max_temp: 29,
    min_env_humid: 45,
    min_soil_moist: 20,
    max_soil_moist: 50,
    min_light_lux: 2500,
    max_light_lux: 12000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen, Hunde und Pferde laut ASPCA (Milchsaft reizt Schleimhäute und Haut).",
      en: "Toxic to cats, dogs, and horses per ASPCA (milky sap irritates skin and GI tract)."
    },
    difficulty: "easy",
    pruning: {
      de: "Rückschnitt im Frühjahr fördert buschigen Wuchs. Beim Schneiden Handschuhe gegen den Milchsaft tragen.",
      en: "Prune in spring for fuller shape; wear gloves to avoid sap irritation."
    },
    propagation: {
      de: "Kopfstecklinge oder Moosabmoosen im Sommer.",
      en: "Stem tip cuttings or air layering in warm months."
    },
    origin: { de: "Kulturform (Ursprung Südostasien)", en: "Cultivar (Native to Southeast Asia)" }
  },
  {
    id: "houseplant_ficus_benjamina",
    name: { de: "Birkenfeige (Benjamini)", en: "Weeping Fig (Ficus benjamina)" },
    scientificName: "Ficus benjamina",
    synonyms: ["Birkenfeige", "Benjamini", "Ficus benjamina", "Benjaminsfeige", "Weeping Fig"],
    category: "ficus",
    watering_interval_days: 7,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Sehr hell, keine pralle Mittagssonne. Reagiert empfindlich auf Standortwechsel und Zugluft mit Blattabwurf.",
      en: "Bright indirect light. Drops leaves if moved frequently or exposed to drafts."
    },
    watering_text: {
      de: "Gleichmäßig feucht halten, oberste 2 cm antrocknen lassen. Ballentrockenheit und Staunässe vermeiden.",
      en: "Keep moderately moist; avoid both drought and waterlogging."
    },
    min_temp: 15,
    max_temp: 28,
    min_env_humid: 50,
    min_soil_moist: 25,
    max_soil_moist: 55,
    min_light_lux: 1800,
    max_light_lux: 9000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Hunde und Katzen (Milchsaft).",
      en: "Toxic to pets."
    },
    difficulty: "medium",
    pruning: {
      de: "Sehr schnittverträglich! Im Frühjahr beliebig in Form schneiden.",
      en: "Tolerates heavy pruning in spring to maintain desired shape."
    },
    propagation: {
      de: "Halbverholzte Stecklinge in Wasser oder Anzuchterde.",
      en: "Semi-hardwood cuttings in water."
    },
    origin: { de: "Süd- und Südostasien, Australien", en: "South and Southeast Asia, Australia" }
  },
  {
    id: "houseplant_ficus_lyrata",
    name: { de: "Geigenfeige", en: "Fiddle Leaf Fig (Ficus lyrata)" },
    scientificName: "Ficus lyrata",
    synonyms: ["Geigenfeige", "Ficus lyrata", "Geigenblatt-Feige", "Fiddle Leaf Fig"],
    category: "ficus",
    watering_interval_days: 8,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Sehr hell mit einigen Stunden milder Sonne. Benötigt viel Licht für die riesigen Blätter.",
      en: "High bright indirect light with several hours of gentle sun."
    },
    watering_text: {
      de: "Gründlich gießen, dann obere Erdhälfte abtrocknen lassen. Auf braune Flecken (oft Überwässerung) achten.",
      en: "Thorough soak, then allow top half of soil to dry. Brown spots usually mean overwatering."
    },
    min_temp: 16,
    max_temp: 28,
    min_env_humid: 55,
    min_soil_moist: 20,
    max_soil_moist: 55,
    min_light_lux: 2500,
    max_light_lux: 12000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Haustiere (Milchsaft).",
      en: "Toxic to cats and dogs."
    },
    difficulty: "medium",
    pruning: {
      de: "Spitze im Frühjahr einkürzen, um Kronenbildung anzuregen.",
      en: "Pinch top bud to stimulate branch growth."
    },
    propagation: {
      de: "Kopfstecklinge im Wasserglas oder Abmoosen.",
      en: "Stem tip cuttings or air layering."
    },
    origin: { de: "Westafrika (Kamerun bis Sierra Leone)", en: "West Africa (Cameroon to Sierra Leone)" }
  },
  {
    id: "houseplant_ficus_pumila",
    name: { de: "Kletterfeige (Zwergfeige)", en: "Creeping Fig (Ficus pumila)" },
    scientificName: "Ficus pumila",
    synonyms: [
      "Kletterfeige",
      "Zwergfeige",
      "Ficus pumila",
      "Creeping Fig",
      "Teppichfeige",
      "Ficus"
    ],
    category: "ficus",
    watering_interval_days: 4,
    fertilizer_interval_days: 21,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht bis halbschattig. Keine pralle Mittagssonne auf die zarten, kleinen Blätter.",
      en: "Bright indirect to medium light; avoid harsh midday sun on delicate foliage."
    },
    watering_text: {
      de: "Anders als andere Ficus-Arten DAUERHAFT leicht feucht halten (oberste 2 cm antrocknen lassen). Trocknet der Ballen komplett aus, vertrocknen Triebe sehr rasch!",
      en: "Unlike tree Ficus species, keep evenly moist (top 2 cm dry); low drought tolerance and crisps quickly if dried out."
    },
    min_temp: 15,
    max_temp: 25,
    min_env_humid: 60,
    min_soil_moist: 35,
    max_soil_moist: 65,
    min_light_lux: 1200,
    max_light_lux: 6000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen, Hunde und Pferde laut ASPCA (Milchsaft mit Ficin und Psoralenen reizt Haut, Augen und Magen).",
      en: "Toxic to cats, dogs, and horses per ASPCA (milky sap causes dermatitis and GI upset)."
    },
    difficulty: "medium",
    pruning: {
      de: "Sehr wuchsfreudig: Zu lange Ranken einfach mit sauberer Schere in Form schneiden.",
      en: "Fast grower; trim trailing or climbing vines cleanly anytime."
    },
    propagation: {
      de: "Triebstecklinge mit Haftwurzeln in feuchtem Moos oder Anzuchterde unter hoher Luftfeuchte bewurzeln.",
      en: "Root vine cuttings with rootlets in damp moss or soil under high humidity."
    },
    origin: { de: "Ostasien (China, Japan, Vietnam)", en: "East Asia (China, Japan, Vietnam)" }
  },
  {
    id: "houseplant_ficus_ginseng",
    name: { de: "Ficus Ginseng (Bonsai-Feige)", en: "Ginseng Ficus Bonsai (Ficus microcarpa)" },
    scientificName: "Ficus microcarpa 'Ginseng'",
    synonyms: [
      "Ficus Ginseng",
      "Ficus microcarpa",
      "Ficus microcarpa Ginseng",
      "Ficus retusa",
      "Lorbeerfeige",
      "Bonsai",
      "Ginseng Bonsai",
      "Zimmerbonsai",
      "Ficus"
    ],
    category: "ficus",
    watering_interval_days: 6,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Sehr hell, indirektes Licht bis sanfte Morgen-/Abendsonne (Süd-/Westfenster mit Abstand oder direkt Ostfenster). Standortwechsel oder Lichtmangel quittiert er mit Blattabwurf.",
      en: "Bright indirect light with gentle morning sun; dislikes low light, drafts, or frequent moving (causes leaf drop)."
    },
    watering_text: {
      de: "Gleichmäßig leicht feucht halten: Gießen, sobald die obere 1–2 cm Schicht in der flachen Bonsaischale angetrocknet ist. Keine Staunässe im Übertopf (Wurzelfäule an der dicken Knolle!).",
      en: "Keep evenly lightly moist; water once top 1-2 cm of shallow bonsai mix dries, draining all excess saucer water."
    },
    min_temp: 15,
    max_temp: 26,
    min_env_humid: 50,
    min_soil_moist: 25,
    max_soil_moist: 55,
    min_light_lux: 2000,
    max_light_lux: 10000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen und Hunde laut ASPCA (weißer Milchsaft mit Ficin und Ficusin reizt Maul, Magen und Haut).",
      en: "Toxic to cats and dogs per ASPCA (milky latex sap causes GI upset and skin irritation)."
    },
    difficulty: "easy",
    pruning: {
      de: "Sehr schnittverträglich: Lange Neutriebe während der Wachstumszeit regelmäßig auf 2–3 Blätter zurückschneiden, um eine dichte Bonsai-Krone zu halten.",
      en: "Very pruning-tolerant: trim long shoots back to 2-3 leaves during active growth to keep a dense bonsai canopy."
    },
    propagation: {
      de: "Abgeschnittene Zweigstecklinge bewurzeln leicht in feuchter Anzuchterde oder Wasser (bilden aber erst nach Jahren die typischen Speicherwurzeln).",
      en: "Softwood cuttings root readily in damp soil or water."
    },
    origin: { de: "Tropisches Asien & Australien (Kulturform)", en: "Tropical Asia & Australia (Cultivar)" }
  },

  // ==========================================================================
  // 4. PALMEN (Howea, Dypsis, Chamaedorea, etc.)
  // ==========================================================================
  {
    id: "houseplant_howea_forsteriana",
    name: { de: "Kentiapalme (Forsterpalme)", en: "Kentia Palm (Howea forsteriana)" },
    scientificName: "Howea forsteriana",
    synonyms: ["Kentiapalme", "Kentia Palm", "Forsterpalme", "Howea", "Paradiespalme"],
    category: "palm",
    watering_interval_days: 8,
    fertilizer_interval_days: 28,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell bis halbschattig. Eine der elegantesten und schattentolerantesten Palmen.",
      en: "Medium to bright indirect light; tolerates lower light levels well."
    },
    watering_text: {
      de: "Gleichmäßig mäßig feucht halten. Ballentrockenheit und stehende Nässe gleichermaßen meiden.",
      en: "Keep soil lightly moist. Never allow root ball to completely dry out."
    },
    min_temp: 14,
    max_temp: 26,
    min_env_humid: 50,
    min_soil_moist: 25,
    max_soil_moist: 55,
    min_light_lux: 1200,
    max_light_lux: 7000,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Katzen und Hunde! Die perfekte große Zimmerpalme für Haustierhalter.",
      en: "🐾 PET SAFE: Completely non-toxic to dogs and cats according to ASPCA."
    },
    difficulty: "easy",
    pruning: {
      de: "Nur vollständig braune, vertrocknete Palmwedel an der Stammbasis abschneiden. Niemals den Haupttrieb kappen!",
      en: "Only remove completely browned fronds near the base. Never cut the apical bud."
    },
    propagation: {
      de: "Nur über Samen (in der Wohnung kaum durchführbar; Jungpflanzen kaufen).",
      en: "Propagated commercially via seed."
    },
    origin: { de: "Lord-Howe-Insel (Australien)", en: "Lord Howe Island (Australia)" }
  },
  {
    id: "houseplant_dypsis_lutescens",
    name: { de: "Goldfruchtpalme (Areca-Palme)", en: "Areca Palm (Golden Cane Palm)" },
    scientificName: "Dypsis lutescens",
    synonyms: ["Goldfruchtpalme", "Arecapalme", "Areca-Palme", "Chrysalidocarpus lutescens", "Schmetterlingspalme"],
    category: "palm",
    watering_interval_days: 6,
    fertilizer_interval_days: 21,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Sehr hell, verträgt sanfte Morgen-/Abendsonne. Braucht reichlich Licht, um Wedel nicht abzuwerfen.",
      en: "Bright indirect light. Needs good light to maintain dense fronds."
    },
    watering_text: {
      de: "Regelmäßig gießen: Feucht halten, aber kalkarmes Wasser verwenden (empfindlich gegen Kalk).",
      en: "Keep soil consistently moist using soft water."
    },
    min_temp: 16,
    max_temp: 28,
    min_env_humid: 60,
    min_soil_moist: 30,
    max_soil_moist: 60,
    min_light_lux: 2000,
    max_light_lux: 9000,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Katzen und Hunde! Sicher für Tierhaushalte.",
      en: "🐾 PET SAFE: Non-toxic to cats and dogs."
    },
    difficulty: "medium",
    pruning: {
      de: "Braune Wedel unten entfernen. Gelbe Spitzen deuten auf zu trockene Luft hin (regelmäßig besprühen).",
      en: "Trim expired brown fronds; mist regularly to prevent brown leaf tips."
    },
    propagation: {
      de: "Teilung von Horsten beim Umtopfen.",
      en: "Clump division during repotting."
    },
    origin: { de: "Madagaskar", en: "Madagascar" }
  },
  {
    id: "houseplant_chamaedorea_elegans",
    name: { de: "Bergpalme", en: "Parlour Palm (Chamaedorea)" },
    scientificName: "Chamaedorea elegans",
    synonyms: ["Bergpalme", "Parlour Palm", "Chamaedorea", "Mexikanische Bergpalme"],
    category: "palm",
    watering_interval_days: 7,
    fertilizer_interval_days: 28,
    sunlight: "partial_shade",
    sunlight_text: {
      de: "Halbschatten bis mäßig hell. Verträgt dunklere Standorte erstaunlich gut.",
      en: "Low to moderate indirect light. Very forgiving in dimmer rooms."
    },
    watering_text: {
      de: "Mäßig gießen: Obere Erdschicht antrocknen lassen.",
      en: "Water moderately; allow topsoil to dry between waterings."
    },
    min_temp: 14,
    max_temp: 26,
    min_env_humid: 50,
    min_soil_moist: 25,
    max_soil_moist: 50,
    min_light_lux: 800,
    max_light_lux: 5000,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Haustiere (Hunde & Katzen). Klassische sichere Anfängerpalme.",
      en: "🐾 PET SAFE: Non-toxic to dogs and cats."
    },
    difficulty: "easy",
    pruning: {
      de: "Alte Wedel an der Basis abschneiden.",
      en: "Remove browned lower fronds at base."
    },
    propagation: {
      de: "Teilung beim Umtopfen.",
      en: "Division of multi-stem clumps."
    },
    origin: { de: "Mexiko, Guatemala", en: "Mexico, Guatemala" }
  },

  // ==========================================================================
  // 5. BLATTSCHMUCK & MARANTEN (Calathea, Maranta, Pilea, Chlorophytum)
  // ==========================================================================
  {
    id: "houseplant_pilea_peperomioides",
    name: { de: "Ufopflanze (Chinesischer Geldbaum)", en: "Chinese Money Plant (Pilea)" },
    scientificName: "Pilea peperomioides",
    synonyms: ["Ufopflanze", "Glückstaler", "Pilea", "Bauchnabelpflanze", "Missionarspflanze", "Pancake Plant", "Pilea peperomioides", "Chinesischer Geldbaum"],
    category: "foliage",
    watering_interval_days: 6,
    fertilizer_interval_days: 21,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Viel helles, indirektes Licht. Einmal wöchentlich drehen, damit die Pflanze rundherum gleichmäßig wächst.",
      en: "Bright indirect light. Rotate weekly for balanced umbrella-like shape."
    },
    watering_text: {
      de: "Erde antrocknen lassen, dann durchdringend gießen. Staunässe lässt die Blätter abfallen.",
      en: "Allow soil to dry out between waterings. Sensitive to overwatering."
    },
    min_temp: 14,
    max_temp: 28,
    min_env_humid: 45,
    min_soil_moist: 20,
    max_soil_moist: 50,
    min_light_lux: 1500,
    max_light_lux: 7500,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Katzen und Hunde! Perfekt geeignet für jeden Tierhaushalt.",
      en: "🐾 PET SAFE: Completely non-toxic to dogs and cats."
    },
    difficulty: "easy",
    pruning: {
      de: "Vergilbte untere Blätter entfernen. Wenn der Stamm zu lang wird, kann der Kopf gekappt und neu bewurzelt werden.",
      en: "Trim yellowed lower leaves; decapitate leggy plants to restart compact crown."
    },
    propagation: {
      de: "Bildet fleißig eigene 'Babys' (Kindel) aus der Erde, die mit kleinen Wurzeln abgetrennt und eingepflanzt werden können.",
      en: "Prolific producer of root pups that can be severed and repotted directly."
    },
    origin: { de: "Südwest-China (Yunnan)", en: "Southwestern China (Yunnan)" }
  },
  {
    id: "houseplant_chlorophytum_comosum",
    name: { de: "Grünlilie (Brautschleppe)", en: "Spider Plant (Chlorophytum)" },
    scientificName: "Chlorophytum comosum",
    synonyms: ["Grünlilie", "Gruenlilie", "Brautschleppe", "Spider Plant", "Fliegender Holländer", "Sachsenblume"],
    category: "foliage",
    watering_interval_days: 6,
    fertilizer_interval_days: 21,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell bis halbschattig. Extrem anspruchslos und luftreinigend.",
      en: "Bright indirect to low light. Outstanding air-purifying qualities."
    },
    watering_text: {
      de: "Mäßig gießen: Die fleischigen Speicherwurzeln verzeihen Trockenheit, faulen aber bei dauerhafter Nässe.",
      en: "Tuberous roots store water well. Allow soil to dry moderately."
    },
    min_temp: 10,
    max_temp: 28,
    min_env_humid: 40,
    min_soil_moist: 20,
    max_soil_moist: 55,
    min_light_lux: 1000,
    max_light_lux: 7000,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Katzen und Hunde! Katzen kauen wegen der grasartigen Blätter gerne darauf herum.",
      en: "🐾 PET SAFE: Safe for pets. Cats love chewing on the grassy blades."
    },
    difficulty: "easy",
    pruning: {
      de: "Vertrocknete Spitzen stutzen. Blütenstängel nach Verblühen kürzen.",
      en: "Trim brown tips; remove old bloom stems."
    },
    propagation: {
      de: "Bildet an langen Ausläufern unzählige fertige Jungpflanzen ('Kindel'), die einfach bewurzelt werden.",
      en: "Produces abundant spiderettes on long runners that root instantly."
    },
    origin: { de: "Südafrika", en: "South Africa" }
  },
  {
    id: "houseplant_calathea_orbifolia",
    name: { de: "Korbmarante (Calathea Orbifolia)", en: "Calathea Orbifolia" },
    scientificName: "Goeppertia orbifolia",
    synonyms: ["Calathea Orbifolia", "Korbmarante", "Calathea", "Rundblättrige Korbmarante", "Goeppertia"],
    category: "foliage",
    watering_interval_days: 5,
    fertilizer_interval_days: 21,
    sunlight: "partial_shade",
    sunlight_text: {
      de: "Halbschatten, absolut keine direkte Sonne. Liebt gefiltertes, weiches Licht.",
      en: "Medium indirect light to light shade. Direct sun burns delicate leaves."
    },
    watering_text: {
      de: "Substrat stets leicht feucht halten, niemals nass. Nur kalkarmes Wasser (Regenwasser / gefiltert) verwenden – reagiert empfindlich auf Leitungswasser!",
      en: "Keep soil consistently lightly moist. Sensitive to tap water minerals; use distilled or rain water."
    },
    min_temp: 18,
    max_temp: 26,
    min_env_humid: 65,
    min_soil_moist: 35,
    max_soil_moist: 65,
    min_light_lux: 1000,
    max_light_lux: 4500,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Hunde und Katzen! Ideal für tierliebe Pflanzenfans.",
      en: "🐾 PET SAFE: Non-toxic to cats and dogs."
    },
    difficulty: "hard",
    pruning: {
      de: "Verwelkte Blätter am Stielansatz bodennah abschneiden.",
      en: "Cut browned leaves down at the base."
    },
    propagation: {
      de: "Vorsichtige Wurzelteilung beim Umtopfen im Frühsommer.",
      en: "Careful rhizome clump division during repotting."
    },
    origin: { de: "Bolivien", en: "Bolivia" }
  },
  {
    id: "houseplant_calathea_lancifolia",
    name: { de: "Lanzen-Korbmarante (Calathea Lancifolia)", en: "Rattlesnake Plant (Calathea lancifolia)" },
    scientificName: "Goeppertia insignis",
    synonyms: [
      "Calathea lancifolia",
      "Calathea Lancifolia",
      "Goeppertia insignis",
      "Lanzen-Korbmarante",
      "Klapperschlangenpflanze",
      "Rattlesnake Plant",
      "Calathea"
    ],
    category: "foliage",
    watering_interval_days: 5,
    fertilizer_interval_days: 21,
    sunlight: "partial_shade",
    sunlight_text: {
      de: "Halbschattig bis mäßig hell, streng ohne direkte Sonne (sonst verblassen die dunklen Flecken). Klappt Blätter abends nach oben.",
      en: "Medium to bright indirect light; strictly no direct sun. Folds leaves upright at night."
    },
    watering_text: {
      de: "Gleichmäßig leicht feucht halten (oberste 2 cm leicht antrocknen lassen). Nur kalkarmes/gefiltertes Wasser oder Regenwasser verwenden!",
      en: "Keep consistently lightly moist. Use filtered, distilled, or rainwater to prevent brown leaf tips."
    },
    min_temp: 18,
    max_temp: 30,
    min_env_humid: 60,
    min_soil_moist: 35,
    max_soil_moist: 65,
    min_light_lux: 1000,
    max_light_lux: 5000,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Katzen, Hunde und Pferde laut ASPCA! Sicher für jeden Tierhaushalt.",
      en: "🐾 PET SAFE: Non-toxic to cats, dogs, and horses according to ASPCA."
    },
    difficulty: "medium",
    pruning: {
      de: "Braune Blattspitzen oder alte Blätter bodennah am Stielansatz abschneiden.",
      en: "Cut brown leaf tips or aged stems down at the base."
    },
    propagation: {
      de: "Teilung des Wurzelballens (Rhizome) beim Umtopfen im Frühjahr.",
      en: "Divide rhizome root clumps during spring repotting."
    },
    origin: { de: "Brasilien (Rio de Janeiro)", en: "Brazil (Rio de Janeiro)" }
  },
  {
    id: "houseplant_maranta_leuconeura",
    name: { de: "Gebetspflanze (Pfeilwurz)", en: "Prayer Plant (Maranta)" },
    scientificName: "Maranta leuconeura",
    synonyms: ["Gebetspflanze", "Maranta", "Pfeilwurz", "Prayer Plant", "Marante"],
    category: "foliage",
    watering_interval_days: 5,
    fertilizer_interval_days: 21,
    sunlight: "partial_shade",
    sunlight_text: {
      de: "Halbschattig bis hell indirekt. Klappt ihre Blätter abends wie betende Hände nach oben zusammen.",
      en: "Medium indirect light. Folds leaves upward at night like hands in prayer."
    },
    watering_text: {
      de: "Gleichmäßig feucht halten mit kalkarmem Wasser. Liebt hohe Luftfeuchtigkeit.",
      en: "Keep evenly moist with soft water. Appreciates high humidity."
    },
    min_temp: 17,
    max_temp: 26,
    min_env_humid: 60,
    min_soil_moist: 30,
    max_soil_moist: 60,
    min_light_lux: 1000,
    max_light_lux: 4500,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Katzen und Hunde!",
      en: "🐾 PET SAFE: Safe for dogs and cats."
    },
    difficulty: "medium",
    pruning: {
      de: "Im Herbst zurückschneiden für buschigeren Wuchs im nächsten Frühjahr.",
      en: "Trim back stems in autumn to stimulate compact bushy growth."
    },
    propagation: {
      de: "Stammstecklinge mit Knoten oder Wurzelteilung.",
      en: "Stem cuttings taken below nodes root quickly in water."
    },
    origin: { de: "Brasilien (Tropischer Regenwald)", en: "Brazil (Tropical Rainforest)" }
  },
  {
    id: "houseplant_tradescantia_zebrina",
    name: { de: "Zebrakraut (Dreimasterblume)", en: "Wandering Dude (Tradescantia zebrina)" },
    scientificName: "Tradescantia zebrina",
    synonyms: ["Zebrakraut", "Dreimasterblume", "Tradescantia", "Zebra-Ampelkraut", "Wandering Dude", "Inch Plant"],
    category: "foliage",
    watering_interval_days: 6,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, etwas sanfte Sonne intensiviert die lila-silberne Blattzeichnung.",
      en: "Bright indirect light with some gentle sun to maintain vivid purple hues."
    },
    watering_text: {
      de: "Mäßig gießen: Obere Erdschicht antrocknen lassen. Wächst extrem schnell.",
      en: "Allow topsoil to dry slightly; fast-growing trailing plant."
    },
    min_temp: 14,
    max_temp: 28,
    min_env_humid: 45,
    min_soil_moist: 25,
    max_soil_moist: 55,
    min_light_lux: 1500,
    max_light_lux: 7000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Leicht giftig: Pflanzensaft kann bei Haustieren Hautreizungen und Magenverstimmungen auslösen.",
      en: "Mildly toxic to pets (sap can cause skin and stomach irritation)."
    },
    difficulty: "easy",
    pruning: {
      de: "Regelmäßiges Einkürzen verhindert das Verkahlen an der Basis.",
      en: "Pinch regularly to prevent bald patches near the pot rim."
    },
    propagation: {
      de: "Triebspitzen wurzeln innerhalb von 3 Tagen im Wasserglas – unzerstörbar.",
      en: "Cuttings root in water within 3-5 days."
    },
    origin: { de: "Mexiko, Guatemala", en: "Mexico, Guatemala" }
  },
  {
    id: "houseplant_peperomia_obtusifolia",
    name: { de: "Fleischiges Zwergpfeffer", en: "Baby Rubber Plant (Peperomia)" },
    scientificName: "Peperomia obtusifolia",
    synonyms: ["Zwergpfeffer", "Peperomie", "Peperomia obtusifolia", "Zierpfeffer", "Baby Rubber Plant"],
    category: "foliage",
    watering_interval_days: 9,
    fertilizer_interval_days: 28,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell bis halbschattig ohne direkte Mittagssonne.",
      en: "Medium to bright indirect light."
    },
    watering_text: {
      de: "Mäßig gießen: Halbsukkulente dicke Blätter speichern Wasser. Substrat vor dem Gießen gut abtrocknen lassen.",
      en: "Semi-succulent: Allow soil to dry out 50% between waterings."
    },
    min_temp: 15,
    max_temp: 26,
    min_env_humid: 45,
    min_soil_moist: 15,
    max_soil_moist: 45,
    min_light_lux: 1200,
    max_light_lux: 5500,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Katzen und Hunde! Tolle sichere Kompaktpflanze.",
      en: "🐾 PET SAFE: Safe and non-toxic to dogs and cats."
    },
    difficulty: "easy",
    pruning: {
      de: "Spitzen im Frühjahr stutzen für kompakten, buschigen Wuchs.",
      en: "Pinch in spring to encourage dense foliage."
    },
    propagation: {
      de: "Blatt- oder Triebstecklinge in Wasser oder Erde.",
      en: "Leaf or stem cuttings."
    },
    origin: { de: "Florida, Mexiko, Karibik", en: "Florida, Mexico, Caribbean" }
  },
  {
    id: "houseplant_dracaena_marginata",
    name: { de: "Gerandeter Drachenbaum", en: "Dragon Tree (Dracaena marginata)" },
    scientificName: "Dracaena marginata",
    synonyms: ["Drachenbaum", "Dracaena", "Gerandeter Drachenbaum", "Dracaena reflexa var. angustifolia", "Dragon Tree"],
    category: "dracaena",
    watering_interval_days: 10,
    fertilizer_interval_days: 28,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell bis halbschattig. Kommt auch mit geringerer Helligkeit zurecht.",
      en: "Medium to bright indirect light, tolerates low light."
    },
    watering_text: {
      de: "Mäßig gießen: Erst wässern, wenn die obere Erdhälfte trocken ist. Staunässe führt zu Stammfäule.",
      en: "Allow top half of soil to dry before watering again."
    },
    min_temp: 15,
    max_temp: 28,
    min_env_humid: 40,
    min_soil_moist: 15,
    max_soil_moist: 45,
    min_light_lux: 1000,
    max_light_lux: 6500,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen und Hunde durch Saponine (Erbrechen, geweitete Pupillen bei Katzen).",
      en: "Toxic to cats and dogs (saponins cause vomiting and dilated pupils)."
    },
    difficulty: "easy",
    pruning: {
      de: "Kann bei zu langem Stamm einfach abgesägt werden; treibt unterhalb der Schnittstelle mehrfach neu aus.",
      en: "Stems can be topped; new clusters of shoots will emerge below cut."
    },
    propagation: {
      de: "Abgeschnittene Schöpfe als Kopfstecklinge im Wasserglas bewurzeln.",
      en: "Root severed crowns in water."
    },
    origin: { de: "Madagaskar", en: "Madagascar" }
  },
  {
    id: "houseplant_dracaena_fragrans",
    name: { de: "Duftender Drachenbaum (Massangeana)", en: "Corn Plant (Dracaena fragrans)" },
    scientificName: "Dracaena fragrans",
    synonyms: [
      "Dracaena fragrans",
      "Duftender Drachenbaum",
      "Massangeana",
      "Dracaena Massangeana",
      "Corn Plant",
      "Drachenbaum",
      "Dracaena"
    ],
    category: "dracaena",
    watering_interval_days: 10,
    fertilizer_interval_days: 28,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht (Ost-/Westfenster). Toleriert Halbschatten, wächst dort aber langsamer; direkte Sonne verbrennt die Blätter.",
      en: "Bright indirect light; tolerates medium light, avoid harsh direct sunlight."
    },
    watering_text: {
      de: "Obere 3-5 cm Erde gut abtrocknen lassen. Stark empfindlich gegen Fluorid/Kalk im Leitungswasser (braune Blattspitzen) – abgestandenes oder gefiltertes Wasser nutzen.",
      en: "Allow top 3-5 cm to dry before watering. Sensitive to fluoride/chlorine in tap water; use filtered or rainwater."
    },
    min_temp: 15,
    max_temp: 28,
    min_env_humid: 45,
    min_soil_moist: 15,
    max_soil_moist: 45,
    min_light_lux: 1000,
    max_light_lux: 6500,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen und Hunde laut ASPCA durch Saponine (Erbrechen, Speicheln, geweitete Pupillen bei Katzen).",
      en: "Toxic to cats and dogs per ASPCA (saponins cause vomiting, drooling, and dilated pupils in cats)."
    },
    difficulty: "easy",
    pruning: {
      de: "Braune Blattspitzen schräg nachschneiden; zu hoch gewachsene Stämme lassen sich im Frühjahr kappen.",
      en: "Trim brown leaf tips; tall canes can be topped in spring to encourage branching."
    },
    propagation: {
      de: "Abgeschnittene Triebspitzen oder Stammabschnitte im Wasser oder in Anzuchterde bewurzeln.",
      en: "Root stem tip cuttings or cane sections in water or soil."
    },
    origin: { de: "Tropisches Afrika (Elfenbeinküste bis Mosambik)", en: "Tropical Africa (Ivory Coast to Mozambique)" }
  },
  {
    id: "houseplant_dracaena_reflexa",
    name: { de: "Drachenbaum 'Song of India'", en: "Song of India (Dracaena reflexa)" },
    scientificName: "Dracaena reflexa",
    synonyms: [
      "Dracaena reflexa",
      "Song of India",
      "Drachenbaum Song of India",
      "Song of Jamaica",
      "Drachenbaum",
      "Dracaena"
    ],
    category: "dracaena",
    watering_interval_days: 9,
    fertilizer_interval_days: 28,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht – panaschierte Sorten wie 'Song of India' brauchen viel Licht für ihre gelben Blattränder. Keine pralle Mittagssonne.",
      en: "Bright indirect light needed to keep variegated yellow margins vibrant; avoid scorching midday sun."
    },
    watering_text: {
      de: "Obere Erdhälfte abtrocknen lassen, Staunässe vermeiden. Möglichst kalk-/fluoridarmes Wasser verwenden.",
      en: "Allow top half of soil to dry out; avoid waterlogging and use soft/filtered water."
    },
    min_temp: 15,
    max_temp: 28,
    min_env_humid: 45,
    min_soil_moist: 15,
    max_soil_moist: 45,
    min_light_lux: 1500,
    max_light_lux: 7500,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen und Hunde laut ASPCA (Saponine).",
      en: "Toxic to cats and dogs per ASPCA (saponins)."
    },
    difficulty: "easy",
    pruning: {
      de: "Im Frühjahr zurückschneiden für dichten, verzweigten Wuchs.",
      en: "Prune stems in spring to stimulate denser branching."
    },
    propagation: {
      de: "Kopfstecklinge bewurzeln zuverlässig im Wasserglas.",
      en: "Stem tip cuttings root reliably in water."
    },
    origin: { de: "Madagaskar & Inseln im Indischen Ozean", en: "Madagascar & Indian Ocean Islands" }
  },
  {
    id: "houseplant_dracaena_sanderiana",
    name: { de: "Glücksbambus (Dracaena sanderiana)", en: "Lucky Bamboo (Dracaena sanderiana)" },
    scientificName: "Dracaena sanderiana",
    synonyms: [
      "Glücksbambus",
      "Gluecksbambus",
      "Lucky Bamboo",
      "Dracaena sanderiana",
      "Dracaena braunii",
      "Drachenbaum",
      "Dracaena"
    ],
    category: "dracaena",
    watering_interval_days: 7,
    fertilizer_interval_days: 30,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht (verträgt auch etwas Halbschatten). Direkte Sonne lässt Stangen und Blätter vergilben.",
      en: "Bright indirect light; tolerates moderate shade. Direct sun yellows foliage."
    },
    watering_text: {
      de: "Im Topf mit Erde gleichmäßig leicht feucht halten (obere 2 cm antrocknen lassen). In der Vase wöchentlich frisches, kalk- und chlorfreies Wasser wechseln.",
      en: "In soil keep lightly moist; in water change weekly using filtered or settled low-fluoride water."
    },
    min_temp: 15,
    max_temp: 29,
    min_env_humid: 40,
    min_soil_moist: 25,
    max_soil_moist: 60,
    min_light_lux: 1000,
    max_light_lux: 6000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen und Hunde laut ASPCA (Saponine – kein echter Bambus, sondern ein Drachenbaum!).",
      en: "Toxic to cats and dogs per ASPCA (saponins — botanically a Dracaena, not true bamboo)."
    },
    difficulty: "easy",
    pruning: {
      de: "Seitentriebe lassen sich über einem Wachstumsknoten einkürzen; bei Bedarf in Wasser neu bewurzeln.",
      en: "Trim offshoots above a node and root cuttings in water."
    },
    propagation: {
      de: "Abgeschnittene Seitentriebe direkt im Wasserglas bewurzeln.",
      en: "Root side-shoot cuttings directly in water."
    },
    origin: { de: "Zentralafrika (Kamerun)", en: "Central Africa (Cameroon)" }
  },
  {
    id: "houseplant_phalaenopsis",
    name: { de: "Schmetterlingsorchidee (Phalaenopsis)", en: "Moth Orchid (Phalaenopsis)" },
    scientificName: "Phalaenopsis",
    synonyms: ["Orchidee", "Schmetterlingsorchidee", "Phalaenopsis", "Moth Orchid", "Nachtfalter-Orchidee"],
    category: "flowering",
    watering_interval_days: 8,
    fertilizer_interval_days: 21,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Sehr hell, aber keine direkte brennende Mittagssonne. Ost- oder Westfenster sind optimal.",
      en: "Bright indirect light. East or west-facing windows are ideal."
    },
    watering_text: {
      de: "Tauchbad-Methode: Alle 7-10 Tage Topf für 15 Min. in zimmertemperiertes Wasser tauchen, danach gründlich abtropfen lassen. Luftwurzeln grün = satt, silbrig-grau = durstig.",
      en: "Soak method: Immerse inner pot for 15 mins weekly, then drain fully. Silver roots mean thirsty, green means hydrated."
    },
    min_temp: 18,
    max_temp: 28,
    min_env_humid: 55,
    min_soil_moist: 20,
    max_soil_moist: 50,
    min_light_lux: 1500,
    max_light_lux: 8000,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Katzen und Hunde! Vollkommen unbedenkliche Blütenpflanze.",
      en: "🐾 PET SAFE: Non-toxic to dogs and cats."
    },
    difficulty: "medium",
    pruning: {
      de: "Verblühte Stängel über dem 2. oder 3. Auge einkürzen, um neuen Blütenaustrieb zu fördern.",
      en: "Cut spent flower spikes back above the 2nd or 3rd node to stimulate re-blooming."
    },
    propagation: {
      de: "Kindel (Keikis) an den Blütenstängeln abtrennen, sobald sie eigene Wurzeln haben.",
      en: "Separate keikis from flower stems once they have 3-4 roots."
    },
    origin: { de: "Tropisches Asien & Australien", en: "Tropical Asia & Australia" }
  },
  {
    id: "houseplant_anthurium_andraeanum",
    name: { de: "Flamingoblume (Anthurium)", en: "Flamingo Flower (Anthurium andraeanum)" },
    scientificName: "Anthurium andraeanum",
    synonyms: [
      "Flamingoblume",
      "Anthurium",
      "Anthurie",
      "Anthurium andraeanum",
      "Flamingo Flower",
      "Blattfahne rot"
    ],
    category: "flowering",
    watering_interval_days: 6,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht. Keine pralle Mittagssonne (verbrennt Blätter und bleicht die roten Hochblätter aus).",
      en: "Bright indirect light; harsh direct sun scorches leaves and bleaches bright spathes."
    },
    watering_text: {
      de: "Obere 2-4 cm des lockeren Substrats antrocknen lassen, dann durchdringend gießen. Staunässe führt rasch zu Wurzelfäule.",
      en: "Allow top 2-4 cm of chunky mix to dry between waterings; never sit in standing water."
    },
    min_temp: 16,
    max_temp: 28,
    min_env_humid: 60,
    min_soil_moist: 25,
    max_soil_moist: 60,
    min_light_lux: 1500,
    max_light_lux: 7500,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Hunde, Katzen und Pferde laut ASPCA (unlösliche Calciumoxalat-Kristalle).",
      en: "Toxic to dogs, cats, and horses per ASPCA (insoluble calcium oxalate crystals)."
    },
    difficulty: "easy",
    pruning: {
      de: "Verblühte oder vergrünte Blütenstände sowie alte Gelbblätter bodennah am Ansatz abschneiden.",
      en: "Cut spent or faded flower stalks and yellowed leaves cleanly at the base."
    },
    propagation: {
      de: "Teilung von Seitentrieben/Horsten mit eigenen Wurzeln beim Umtopfen im Frühjahr.",
      en: "Divide basal shoots with established roots during spring repotting."
    },
    origin: { de: "Kolumbien & Ecuador", en: "Colombia & Ecuador" }
  },
  {
    id: "houseplant_anthurium_black_beauty",
    name: { de: "Schwarze Flamingoblume 'Black Beauty'", en: "Black Flamingo Flower 'Black Beauty' (Anthurium)" },
    scientificName: "Anthurium andraeanum 'Black Beauty'",
    synonyms: [
      "Black Beauty",
      "Beauty Black",
      "Anthurium Black Beauty",
      "Anthurium Beauty Black",
      "Anthurium andraeanum Beauty Black",
      "Anthurium andraeanum Black Beauty",
      "Black Love",
      "Schwarze Flamingoblume",
      "Flamingoblume",
      "Anthurium"
    ],
    category: "flowering",
    watering_interval_days: 6,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht – zu wenig Licht lässt die fast schwarzen Hochblätter verblassen, pralle Mittagssonne verbrennt das Laub.",
      en: "Bright indirect light maintains deep dark spathes; low light dulls color and direct sun scorches leaves."
    },
    watering_text: {
      de: "Gleichmäßig leicht feucht halten (oberste 2-4 cm des groben Substrats antrocknen lassen). Überschusswasser sofort abgießen (Wurzelfäulegefahr).",
      en: "Keep evenly moist (dry top 2-4 cm of chunky bark/perlite mix); discard saucer water to prevent root rot."
    },
    min_temp: 16,
    max_temp: 28,
    min_env_humid: 60,
    min_soil_moist: 25,
    max_soil_moist: 60,
    min_light_lux: 1800,
    max_light_lux: 7500,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen, Hunde und Pferde laut ASPCA (unlösliche Calciumoxalat-Kristalle).",
      en: "Toxic to cats, dogs, and horses per ASPCA (insoluble calcium oxalate crystals)."
    },
    difficulty: "easy",
    pruning: {
      de: "Verwelkte oder vergrünte Blütenstände und alte Gelbblätter sauber bodennah abschneiden.",
      en: "Cut faded flower stalks and yellowing outer leaves cleanly at the base."
    },
    propagation: {
      de: "Teilung von Seitentrieben mit eigenen Wurzeln beim Umtopfen in grobes Substrat.",
      en: "Divide rooted basal offshoots when repotting into airy mix."
    },
    origin: { de: "Kulturform (Ursprung Kolumbien & Ecuador)", en: "Cultivar (Native to Colombia & Ecuador)" }
  },
  {
    id: "houseplant_anthurium_clarinervium",
    name: { de: "Samt-Anthurie (Anthurium Clarinervium)", en: "Velvet Cardboard Anthurium (Anthurium clarinervium)" },
    scientificName: "Anthurium clarinervium",
    synonyms: [
      "Anthurium clarinervium",
      "Clarinervium",
      "Samt-Anthurie",
      "Herzblatt-Anthurium",
      "Velvet Cardboard Anthurium",
      "Anthurium"
    ],
    category: "flowering",
    watering_interval_days: 6,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht ohne jede direkte Mittagssonne (schützt die dunkelgrünen Samtblätter mit silberweißen Blattadern).",
      en: "Bright indirect light; protect velvety heart-shaped leaves with silver veins from direct sun."
    },
    watering_text: {
      de: "Obere 2-3 cm des extrem groben Epiphyten-Substrats (Rinde, Perlit, Kohle) antrocknen lassen. Wurzeln brauchen viel Sauerstoff – niemals staunass halten!",
      en: "Allow top 2-3 cm of very chunky airy mix (bark/perlite/charcoal) to dry; thick roots require high aeration."
    },
    min_temp: 18,
    max_temp: 27,
    min_env_humid: 65,
    min_soil_moist: 30,
    max_soil_moist: 60,
    min_light_lux: 1500,
    max_light_lux: 6500,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen, Hunde und Pferde laut ASPCA (Calciumoxalat-Kristalle).",
      en: "Toxic to cats, dogs, and horses per ASPCA (calcium oxalate crystals)."
    },
    difficulty: "medium",
    pruning: {
      de: "Alte Blätter erst schneiden, wenn sie komplett gelb sind; dicke Luftwurzeln am Stamm mit feuchtem Moos abdecken.",
      en: "Trim outer leaves only once fully yellowed; wrap exposed aerial roots with damp moss."
    },
    propagation: {
      de: "Stammteilung (Kopfsteckling mit Luftwurzeln) oder über Beeren-Samen.",
      en: "Stem division (top cutting with aerial roots) or fresh seeds."
    },
    origin: { de: "Mexiko (Chiapas)", en: "Mexico (Chiapas)" }
  },
  {
    id: "houseplant_anthurium_crystallinum",
    name: { de: "Kristall-Anthurie (Anthurium Crystallinum)", en: "Crystal Anthurium (Anthurium crystallinum)" },
    scientificName: "Anthurium crystallinum",
    synonyms: [
      "Anthurium crystallinum",
      "Crystallinum",
      "Kristall-Anthurie",
      "Crystal Anthurium",
      "Anthurium"
    ],
    category: "flowering",
    watering_interval_days: 5,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Helles, gefiltertes Licht (Ostfenster oder Vitrine). Direkte Sonne lässt die funkelnden, samtigen Blätter verbrennen.",
      en: "Bright filtered light (east window or cabinet); direct sunlight quickly burns velvety leaves."
    },
    watering_text: {
      de: "Gleichmäßig leicht feucht halten in sehr luftigem Substrat (Rinde, Perlit, Moos) – empfindlich auf Austrocknen und Staunässe. Kalkarmes Wasser empfohlen.",
      en: "Keep lightly moist in chunky aerated mix; sensitive to both drought and soggy roots. Soft water preferred."
    },
    min_temp: 18,
    max_temp: 28,
    min_env_humid: 70,
    min_soil_moist: 35,
    max_soil_moist: 65,
    min_light_lux: 1500,
    max_light_lux: 6500,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen, Hunde und Pferde laut ASPCA (unlösliche Calciumoxalat-Kristalle).",
      en: "Toxic to cats, dogs, and horses per ASPCA (insoluble calcium oxalate crystals)."
    },
    difficulty: "medium",
    pruning: {
      de: "Vertrocknete Blattspitzen durch trockene Luft vermeiden (Luftbefeuchter hilft); gelbe Blätter am Grund abschneiden.",
      en: "Prevent crispy tips with > 65% humidity; remove fully yellowed outer leaves at base."
    },
    propagation: {
      de: "Kopfstecklinge oder Rhizom-/Stammteilung beim Umtopfen nach kräftiger Bewurzelung in Sphagnum-Moos.",
      en: "Root stem divisions or top cuttings with aerial roots in damp sphagnum moss."
    },
    origin: { de: "Kolumbien & Panama", en: "Colombia & Panama" }
  },
  {
    id: "houseplant_euphorbia_pulcherrima",
    name: { de: "Weihnachtsstern (Adventsstern)", en: "Poinsettia (Euphorbia pulcherrima)" },
    scientificName: "Euphorbia pulcherrima",
    synonyms: [
      "Weihnachtsstern",
      "Adventsstern",
      "Christstern",
      "Euphorbia pulcherrima",
      "Poinsettia"
    ],
    category: "flowering",
    watering_interval_days: 5,
    fertilizer_interval_days: 21,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht für mind. 6 Stunden täglich. Zugluft meiden; nicht zu dunkel stellen, sonst wirft er Blätter ab.",
      en: "Bright indirect light at least 6 hours daily. Avoid cold drafts and deep shade."
    },
    watering_text: {
      de: "Gleichmäßig leicht feucht halten: Gießen, wenn die obersten 2 cm trocken sind; Überschusswasser im Untersetzer sofort wegschütten.",
      en: "Water when top 2 cm feel dry and drain saucer immediately; avoid soggy roots and full wilting."
    },
    min_temp: 15,
    max_temp: 24,
    min_env_humid: 45,
    min_soil_moist: 25,
    max_soil_moist: 55,
    min_light_lux: 1800,
    max_light_lux: 8500,
    pet_toxic: true,
    toxicity_notes: {
      de: "Leicht giftig für Katzen und Hunde laut ASPCA (weißer Milchsaft reizt Mund, Haut und Magen; Gefährlichkeit wird oft überschätzt).",
      en: "Mildly toxic / irritant to cats and dogs per ASPCA (milky sap causes mild oral/stomach irritation)."
    },
    difficulty: "medium",
    pruning: {
      de: "Nach der Blüte im Frühjahr um ca. die Hälfte zurückschneiden; für erneute Rotfärbung ab Herbst 8 Wochen lang 12–14 Std. täglich absolut dunkel stellen.",
      en: "Cut back by half in spring; requires 12-14 hours of uninterrupted darkness daily in autumn to recolor bracts."
    },
    propagation: {
      de: "Kopfstecklinge im Frühsommer (Schnittstelle kurz in warmes Wasser tauchen, um Milchsaftfluss zu stoppen).",
      en: "Stem tip cuttings in early summer (dip cut end in warm water to stop milky sap)."
    },
    origin: { de: "Mexiko", en: "Mexico" }
  },
  {
    id: "houseplant_begonia_maculata",
    name: { de: "Forellenbegonie (Polka Dot Begonia)", en: "Polka Dot Begonia (Begonia maculata)" },
    scientificName: "Begonia maculata",
    synonyms: [
      "Forellenbegonie",
      "Begonia maculata",
      "Begonie",
      "Polka Dot Begonia",
      "Gepunktete Begonie"
    ],
    category: "flowering",
    watering_interval_days: 6,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht für kräftige Silberpunkte, rote Blattunterseiten und rosa Blüten. Keine heiße Nachmittagssonne.",
      en: "Bright indirect light preserves silver dots and blooms; avoid harsh afternoon sun."
    },
    watering_text: {
      de: "Obere Erdschicht antrocknen lassen, dann durchdringend gießen. Blätter niemals besprühen (Gefahr von Echtem Mehltau!).",
      en: "Allow topsoil to dry between waterings. Never mist foliage directly (risk of powdery mildew)."
    },
    min_temp: 16,
    max_temp: 26,
    min_env_humid: 55,
    min_soil_moist: 25,
    max_soil_moist: 55,
    min_light_lux: 1500,
    max_light_lux: 7000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Hunde, Katzen und Pferde laut ASPCA (lösliche Calciumoxalate, höchste Konzentration in Wurzeln/Rhizomen).",
      en: "Toxic to dogs, cats, and horses per ASPCA (soluble calcium oxalates, highest in roots/tubers)."
    },
    difficulty: "medium",
    pruning: {
      de: "Lange, verkahlt wirkende Stängel im Frühjahr über einem Blattknoten einkürzen für kompakten Wuchs.",
      en: "Prune leggy canes above a leaf node in spring to stimulate bushier branching."
    },
    propagation: {
      de: "Stammstecklinge mit mindestens einem Knoten im Wasserglas bewurzeln.",
      en: "Root stem cuttings with at least one node in water."
    },
    origin: { de: "Südost-Brasilien", en: "Southeastern Brazil" }
  },
  {
    id: "houseplant_dendrobium",
    name: { de: "Bambus-Orchidee (Dendrobium)", en: "Dendrobium Orchid" },
    scientificName: "Dendrobium nobile",
    synonyms: [
      "Dendrobium",
      "Dendrobium nobile",
      "Bambus-Orchidee",
      "Bambusorchidee",
      "Orchidee"
    ],
    category: "flowering",
    watering_interval_days: 9,
    fertilizer_interval_days: 21,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Sehr hell, indirektes Licht (Ostfenster oder leicht geschütztes Süd-/Westfenster). Verträgt etwas mehr Licht als Phalaenopsis.",
      en: "Bright indirect light; tolerates slightly higher light than Phalaenopsis."
    },
    watering_text: {
      de: "Tauchbad, sobald das Rindensubstrat fast trocken ist. Nobile-Sorten brauchen im Winter eine kühlere (10–13 °C), deutlich trockenere Ruhephase zur Blütenbildung.",
      en: "Soak when bark mix approaches dryness. Nobile types need a cooler (10-13 °C), drier winter rest to trigger buds."
    },
    min_temp: 12,
    max_temp: 26,
    min_env_humid: 50,
    min_soil_moist: 15,
    max_soil_moist: 45,
    min_light_lux: 2000,
    max_light_lux: 10000,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Katzen, Hunde und Pferde laut ASPCA! Sicher für Tierhaushalte.",
      en: "🐾 PET SAFE: Non-toxic to cats, dogs, and horses according to ASPCA."
    },
    difficulty: "medium",
    pruning: {
      de: "Alte, blattlose Bulben (Speicherstämme) nicht abschneiden – sie versorgen neue Triebe mit Wasser und Nährstoffen.",
      en: "Do not cut old leafless canes; they store water and nutrients for new shoots."
    },
    propagation: {
      de: "Kindel (Keikis) an den Bulben abtrennen, sobald sie mehrere eigene Wurzeln gebildet haben, oder Teilung beim Umtopfen.",
      en: "Separate keikis once rooted or divide clumps during repotting."
    },
    origin: { de: "Asien (Himalaya bis Südchina & Südostasien)", en: "Asia (Himalayas to Southern China & Southeast Asia)" }
  },
  {
    id: "houseplant_paphiopedilum",
    name: { de: "Frauenschuh-Orchidee (Paphiopedilum)", en: "Slipper Orchid (Paphiopedilum)" },
    scientificName: "Paphiopedilum",
    synonyms: [
      "Frauenschuh",
      "Frauenschuh-Orchidee",
      "Venusschuh",
      "Paphiopedilum",
      "Slipper Orchid",
      "Orchidee"
    ],
    category: "flowering",
    watering_interval_days: 6,
    fertilizer_interval_days: 28,
    sunlight: "partial_shade",
    sunlight_text: {
      de: "Mittelhell, indirektes Licht ohne direkte Sonne (Ost- oder helles Nordfenster). Etwas schattenverträglicher als andere Orchideen.",
      en: "Medium indirect light without direct sun (east or bright north window)."
    },
    watering_text: {
      de: "Gleichmäßig leicht feucht halten, niemals vollständig austrocknen lassen (besitzt keine Pseudobulben als Wasserspeicher!). Kein Wasser im Blattherz stehen lassen.",
      en: "Keep evenly lightly moist (lacks water-storing pseudobulbs); avoid water pooling in central leaf crown."
    },
    min_temp: 15,
    max_temp: 26,
    min_env_humid: 50,
    min_soil_moist: 30,
    max_soil_moist: 60,
    min_light_lux: 1000,
    max_light_lux: 5500,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Katzen, Hunde und Pferde laut ASPCA!",
      en: "🐾 PET SAFE: Non-toxic to cats, dogs, and horses according to ASPCA."
    },
    difficulty: "medium",
    pruning: {
      de: "Verblühten Blütenstiel nach dem Abwelken bodennah abschneiden (ein Fächer blüht nur einmal, bildet dann neue Fächer).",
      en: "Cut spent flower stem near base after bloom fades; plant produces new growth fans for future blooms."
    },
    propagation: {
      de: "Teilung mehrtriebiger Horste beim Umtopfen in frisches, feinkörniges Orchideensubstrat (mind. 2–3 Fächer pro Teilstück belassen).",
      en: "Divide multi-fan clumps during repotting (keep 2-3 fans per division)."
    },
    origin: { de: "Südostasien, Indien & Südchina", en: "Southeast Asia, India & Southern China" }
  },
  {
    id: "houseplant_oncidium",
    name: { de: "Oncidium-Orchidee (Dancing Lady)", en: "Dancing Doll Orchid (Oncidium)" },
    scientificName: "Oncidium",
    synonyms: [
      "Oncidium",
      "Dancing Lady",
      "Dancing Doll Orchid",
      "Tigerorchidee",
      "Orchidee"
    ],
    category: "flowering",
    watering_interval_days: 7,
    fertilizer_interval_days: 21,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht (Ostfenster oder leicht schattiertes Südfenster). Braucht gutes Licht für reiche Blütenrispen.",
      en: "Bright indirect light (east or filtered south window) for abundant flower spikes."
    },
    watering_text: {
      de: "Durchdringend gießen, wenn das feine Orchideensubstrat fast trocken ist – nicht wochenlang staubtrocken stehen lassen. Ziehharmonika-Falten an Blättern deuten auf zu trockene Luft/Wurzeln.",
      en: "Water thoroughly as media approaches dryness. Accordion-pleated new leaves signal dry air or inconsistent watering."
    },
    min_temp: 15,
    max_temp: 27,
    min_env_humid: 55,
    min_soil_moist: 20,
    max_soil_moist: 55,
    min_light_lux: 1800,
    max_light_lux: 9000,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Katzen, Hunde und Pferde laut ASPCA!",
      en: "🐾 PET SAFE: Non-toxic to cats, dogs, and horses according to ASPCA."
    },
    difficulty: "medium",
    pruning: {
      de: "Verblühte Rispen tief am Grund abschneiden; Pseudobulben (verdickte Speicherknollen) stehen lassen.",
      en: "Cut spent flower spikes at base; keep plump pseudobulbs intact."
    },
    propagation: {
      de: "Teilung beim Umtopfen (jedes Teilstück sollte mindestens 3 kräftige Pseudobulben behalten).",
      en: "Divide during repotting, keeping at least 3 mature pseudobulbs per division."
    },
    origin: { de: "Mittel- und Südamerika", en: "Central and South America" }
  },
  {
    id: "houseplant_macodes_petola",
    name: { de: "Juwelenorchidee (Macodes petola)", en: "Jewel Orchid (Macodes petola)" },
    scientificName: "Macodes petola",
    synonyms: [
      "Juwelenorchidee",
      "Macodes petola",
      "Macodes",
      "Jewel Orchid",
      "Goldader-Orchidee",
      "Erdorchidee",
      "Orchidee"
    ],
    category: "foliage",
    watering_interval_days: 5,
    fertilizer_interval_days: 28,
    sunlight: "partial_shade",
    sunlight_text: {
      de: "Halbschatten bis sanftes, indirektes Licht (Nord- oder schattiertes Ostfenster). Als Waldboden-Orchidee verträgt sie keine direkte Sonne – zu helles Licht bleicht die samtigen Blätter und Goldadern aus.",
      en: "Low to medium indirect light (north or shaded east window). Never expose to direct sun, which bleaches or scorches the velvety gold-veined leaves."
    },
    watering_text: {
      de: "Im Gegensatz zu Epiphyten-Orchideen wächst sie terrestrisch in feinem Moos-Rinden-Mix: Gleichmäßig leicht feucht halten, niemals komplett austrocknen oder im Wasser stehen lassen. Unbedingt weiches/gefiltertes Wasser verwenden.",
      en: "Terrestrial orchid: keep airy moss-bark substrate evenly lightly moist without drying out completely or turning soggy. Use rainwater, distilled, or filtered water to avoid mineral buildup."
    },
    min_temp: 18,
    max_temp: 27,
    min_env_humid: 70,
    min_soil_moist: 35,
    max_soil_moist: 65,
    min_light_lux: 600,
    max_light_lux: 3000,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Katzen, Hunde und Pferde laut ASPCA (wie andere Juwelenorchideen). Wegen der sehr empfindlichen Blätter dennoch geschützt aufstellen.",
      en: "🐾 PET SAFE: Non-toxic to cats, dogs, and horses per ASPCA. Keep out of reach to protect the delicate, slow-growing foliage."
    },
    difficulty: "medium",
    pruning: {
      de: "Unscheinbare Blütenstiele werden meist früh gekappt, damit alle Energie in die spektakulären Samtblätter fließt. Alte Blätter erst bei vollständigem Vergilben entfernen.",
      en: "Pinch off inconspicuous flower spikes early to keep vigor in the foliage; trim yellow lower leaves cleanly."
    },
    propagation: {
      de: "Stamm-/Rhizomstecklinge mit mindestens 1–2 Knoten in feuchtem Sphagnum-Moos im geschlossenen Gefäß oder Terrarium bei hoher Luftfeuchte bewurzeln.",
      en: "Root stem/rhizome cuttings with 1–2 nodes in damp sphagnum moss inside a high-humidity prop box or terrarium."
    },
    origin: { de: "Südostasien (Malaysia, Indonesien, Philippinen, Neuguinea)", en: "Southeast Asia (Malaysia, Indonesia, Philippines, New Guinea)" }
  },
  {
    id: "houseplant_nephrolepis_exaltata",
    name: { de: "Schwertfarn (Bostonfarn)", en: "Boston Fern (Sword Fern)" },
    scientificName: "Nephrolepis exaltata",
    synonyms: ["Schwertfarn", "Bostonfarn", "Nephrolepis", "Boston Fern", "Zimmerfarn"],
    category: "fern",
    watering_interval_days: 5,
    fertilizer_interval_days: 21,
    sunlight: "partial_shade",
    sunlight_text: {
      de: "Halbschatten bis hell ohne direkte Sonne. Ideal für Badezimmer mit Fenster wegen hoher Luftfeuchte.",
      en: "Medium indirect light. Thrives in humid bathrooms."
    },
    watering_text: {
      de: "Gleichmäßig feucht halten, niemals austrocknen lassen. Kalkarmes Wasser verwenden.",
      en: "Keep soil consistently moist, never dry out completely."
    },
    min_temp: 16,
    max_temp: 25,
    min_env_humid: 65,
    min_soil_moist: 35,
    max_soil_moist: 65,
    min_light_lux: 1000,
    max_light_lux: 4500,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Katzen und Hunde! Sicherer Klassiker.",
      en: "🐾 PET SAFE: Non-toxic to pets."
    },
    difficulty: "medium",
    pruning: {
      de: "Vertrocknete oder braune Wedel an der Basis abschneiden.",
      en: "Trim dry brown fronds at ground level."
    },
    propagation: {
      de: "Teilung des Wurzelballens im Frühjahr.",
      en: "Clump division during spring repotting."
    },
    origin: { de: "Tropen weltweit", en: "Pantropical" }
  },
  {
    id: "houseplant_asplenium_nidus",
    name: { de: "Nestfarn (Asplenium)", en: "Bird's Nest Fern (Asplenium nidus)" },
    scientificName: "Asplenium nidus",
    synonyms: [
      "Nestfarn",
      "Asplenium",
      "Asplenium nidus",
      "Bird's Nest Fern",
      "Streifenfarn",
      "Farn"
    ],
    category: "fern",
    watering_interval_days: 5,
    fertilizer_interval_days: 28,
    sunlight: "partial_shade",
    sunlight_text: {
      de: "Mittelhell bis halbschattig ohne direkte Sonne (Nord- oder Ostfenster). Einer der anpassungsfähigsten Zimmerfarne.",
      en: "Medium to bright indirect light; tolerates lower light. No direct scorching sun."
    },
    watering_text: {
      de: "Leicht und gleichmäßig feucht halten (oberste 2 cm leicht antrocknen lassen). Immer am Topfrand gießen – niemals direkt in das Blattherz (Fäulnisgefahr!).",
      en: "Keep lightly moist; water around pot rim rather than directly into central rosette to prevent crown rot."
    },
    min_temp: 16,
    max_temp: 26,
    min_env_humid: 50,
    min_soil_moist: 30,
    max_soil_moist: 60,
    min_light_lux: 800,
    max_light_lux: 4500,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Katzen und Hunde! Sicherer, eleganter Zimmerfarn.",
      en: "🐾 PET SAFE: Non-toxic to cats and dogs."
    },
    difficulty: "easy",
    pruning: {
      de: "Nur komplett vergilbte oder braune Außenwedel bodennah abschneiden.",
      en: "Only remove completely browned or yellowed outer fronds at the base."
    },
    propagation: {
      de: "Vermehrung über Sporen (Wurzelteilung bei einzelnen Rosetten kaum möglich).",
      en: "Propagated via spores (single-rosette plants cannot easily be divided)."
    },
    origin: { de: "Tropisches Asien, Australien & Ostafrika", en: "Tropical Asia, Australia & East Africa" }
  },
  {
    id: "houseplant_platycerium_bifurcatum",
    name: { de: "Geweihfarn (Platycerium)", en: "Staghorn Fern (Platycerium bifurcatum)" },
    scientificName: "Platycerium bifurcatum",
    synonyms: [
      "Geweihfarn",
      "Platycerium",
      "Platycerium bifurcatum",
      "Staghorn Fern",
      "Hirschgeweihfarn",
      "Farn"
    ],
    category: "fern",
    watering_interval_days: 8,
    fertilizer_interval_days: 30,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, gefiltertes Licht (Ost- oder Westfenster). Leichte Morgensonne wird vertragen, pralle Mittagssonne meiden.",
      en: "Bright filtered light; tolerates gentle morning sun, avoid harsh midday rays."
    },
    watering_text: {
      de: "Auf Holz gebunden: Moosballen alle 7–10 Tage für 10–15 Min. tauchen, wenn er sich leicht anfühlt. Im Topf mit grober Rinde mäßig feucht halten.",
      en: "If mounted, soak root ball 10-15 mins every 7-10 days when light; in chunky bark mix let dry slightly."
    },
    min_temp: 15,
    max_temp: 27,
    min_env_humid: 55,
    min_soil_moist: 25,
    max_soil_moist: 55,
    min_light_lux: 1500,
    max_light_lux: 6500,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Katzen und Hunde laut ASPCA!",
      en: "🐾 PET SAFE: Non-toxic to cats and dogs according to ASPCA."
    },
    difficulty: "medium",
    pruning: {
      de: "Braune, runde Mantelblätter an der Basis NIEMALS abschneiden – sie schützen die Wurzeln und speichern Feuchtigkeit!",
      en: "Never remove brown basal shield fronds; they protect roots and retain moisture."
    },
    propagation: {
      de: "Abtrennen von Seitensprossen ('Pups') neben dem Hauptfarn im Frühjahr.",
      en: "Separate small side pups carefully during spring."
    },
    origin: { de: "Ostaustralien & Neuguinea", en: "Eastern Australia & New Guinea" }
  },
  {
    id: "houseplant_phlebodium_aureum",
    name: { de: "Blaufarn (Goldtüpfelfarn)", en: "Blue Star Fern (Phlebodium aureum)" },
    scientificName: "Phlebodium aureum",
    synonyms: [
      "Blaufarn",
      "Goldtüpfelfarn",
      "Phlebodium aureum",
      "Phlebodium",
      "Blue Star Fern",
      "Farn"
    ],
    category: "fern",
    watering_interval_days: 6,
    fertilizer_interval_days: 28,
    sunlight: "partial_shade",
    sunlight_text: {
      de: "Halbschattig bis hell ohne direkte Sonne. Sehr anpassungsfähig und verträgt auch etwas weniger Licht.",
      en: "Bright indirect to medium-low light; adaptable without direct sun."
    },
    watering_text: {
      de: "Gießen, wenn die oberen 2-3 cm des Substrats trocken sind (nicht direkt auf die pelzigen Rhizome gießen, sondern in die Erde daneben). Keine Staunässe.",
      en: "Water soil when top 2-3 cm dry; avoid pouring directly onto fuzzy surface rhizomes."
    },
    min_temp: 15,
    max_temp: 26,
    min_env_humid: 60,
    min_soil_moist: 30,
    max_soil_moist: 60,
    min_light_lux: 1000,
    max_light_lux: 5000,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Katzen, Hunde und Kinder!",
      en: "🐾 PET SAFE: Non-toxic to cats, dogs, and children."
    },
    difficulty: "easy",
    pruning: {
      de: "Alte Wedel bodennah abschneiden; pelzige oberirdische Kriechsprosse (Rhizome) niemals vergraben.",
      en: "Clip aged fronds near rhizomes; keep fuzzy creeping rhizomes above soil surface."
    },
    propagation: {
      de: "Teilung der pelzigen Rhizome (jedes Stück sollte mehrere Wedel und Wurzeln besitzen).",
      en: "Divide creeping rhizomes ensuring each section has fronds and roots."
    },
    origin: { de: "Tropisches & subtropisches Amerika", en: "Tropical & Subtropical Americas" }
  },
  {
    id: "houseplant_adiantum_raddianum",
    name: { de: "Frauenhaarfarn (Venushaar)", en: "Delta Maidenhair Fern (Adiantum)" },
    scientificName: "Adiantum raddianum",
    synonyms: [
      "Frauenhaarfarn",
      "Venushaar",
      "Venushaarfarn",
      "Adiantum",
      "Adiantum raddianum",
      "Maidenhair Fern",
      "Farn"
    ],
    category: "fern",
    watering_interval_days: 3,
    fertilizer_interval_days: 28,
    sunlight: "partial_shade",
    sunlight_text: {
      de: "Hell, aber streng ohne jede direkte Sonne (Nord- oder schattiges Ostfenster). Schon 1 Stunde Sonne verbrennt die zarten Blättchen.",
      en: "Bright diffused light with zero direct sun; delicate leaflets scorch instantly in direct rays."
    },
    watering_text: {
      de: "Wurzelballen DAUERHAFT feucht halten mit zimmerwarmem, kalkarmem Wasser (Regen-/Filterwasser). Einmaliges Austrocknen lässt alle Wedel binnen 24 Std. vertrocknen!",
      en: "Keep root ball consistently moist with soft/filtered water. Even one dry-out crisps fronds within 24 hours."
    },
    min_temp: 16,
    max_temp: 24,
    min_env_humid: 65,
    min_soil_moist: 45,
    max_soil_moist: 75,
    min_light_lux: 1000,
    max_light_lux: 4000,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Katzen und Hunde!",
      en: "🐾 PET SAFE: Non-toxic to cats and dogs."
    },
    difficulty: "hard",
    pruning: {
      de: "Falls er doch einmal eingetrocknet ist: Alle braunen Wedel komplett bodennah abschneiden und weiter feucht halten – oft treibt er aus dem Rhizom neu aus.",
      en: "If dried out, cut all brown fronds down to soil and keep moist — often resprouts from rhizomes."
    },
    propagation: {
      de: "Vorsichtige Teilung des Wurzelstocks im Frühjahr.",
      en: "Careful rootstock division in spring."
    },
    origin: { de: "Tropisches Amerika (Brasilien)", en: "Tropical America (Brazil)" }
  },
  {
    id: "houseplant_pachira_aquatica",
    name: { de: "Glückskastanie", en: "Money Tree (Pachira aquatica)" },
    scientificName: "Pachira aquatica",
    synonyms: ["Glückskastanie", "Glueckskastanie", "Pachira", "Money Tree", "Wasserkastanie", "Geflochtene Kastanie"],
    category: "foliage",
    watering_interval_days: 8,
    fertilizer_interval_days: 21,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell mit mäßiger indirekter Sonne. Verträgt keine Zugluft und keine kalten Standorte.",
      en: "Bright indirect light. Protect from cold drafts."
    },
    watering_text: {
      de: "Mäßig gießen: Erst wässern, wenn die obersten 3-4 cm trocken sind. Stamm speichert Wasser.",
      en: "Allow top 3-4 cm to dry out. Swollen trunk base stores moisture."
    },
    min_temp: 16,
    max_temp: 28,
    min_env_humid: 50,
    min_soil_moist: 20,
    max_soil_moist: 50,
    min_light_lux: 1500,
    max_light_lux: 7500,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Katzen und Hunde! Schöne tierfreundliche Baumform.",
      en: "🐾 PET SAFE: Non-toxic to cats and dogs according to ASPCA."
    },
    difficulty: "easy",
    pruning: {
      de: "Lange Triebe im Frühjahr stutzen, um die runde Baumkrone kompakt zu halten.",
      en: "Prune overgrown branches in spring to maintain round canopy."
    },
    propagation: {
      de: "Kopfstecklinge im Sommer.",
      en: "Stem cuttings rooted in water or moist soil."
    },
    origin: { de: "Mittel- und Südamerika", en: "Central and South America" }
  },
  {
    id: "houseplant_strelitzia_nicolai",
    name: { de: "Baum-Strelitzie (Weiße Paradiesvogelblume)", en: "White Bird of Paradise (Strelitzia nicolai)" },
    scientificName: "Strelitzia nicolai",
    synonyms: ["Strelitzie", "Baum-Strelitzie", "Paradiesvogelblume", "Strelitzia nicolai", "Bird of Paradise", "Weiße Strelitzie"],
    category: "foliage",
    watering_interval_days: 7,
    fertilizer_interval_days: 14,
    sunlight: "full_sun",
    sunlight_text: {
      de: "Sehr sonnig bis vollsonnig. Benötigt das hellste Fenster der Wohnung.",
      en: "Full sun to very bright direct light. Needs abundant light."
    },
    watering_text: {
      de: "Im Sommer reichlich gießen, aber keine Staunässe. Im Winter sparsamer.",
      en: "Water thoroughly in warm months; allow top 3 cm to dry out."
    },
    min_temp: 14,
    max_temp: 30,
    min_env_humid: 55,
    min_soil_moist: 25,
    max_soil_moist: 60,
    min_light_lux: 3000,
    max_light_lux: 25000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Leicht giftig für Haustiere (kann Übelkeit und Erbrechen hervorrufen).",
      en: "Mildly toxic to dogs and cats."
    },
    difficulty: "medium",
    pruning: {
      de: "Dass die Blätter mit der Zeit natürliche Risse bekommen, ist normal (Schutz vor Wind). Alte Blätter an der Basis entfernen.",
      en: "Leaves naturally split to let wind pass; remove old brown lower leaves."
    },
    propagation: {
      de: "Abtrennen von Wurzelausläufern beim Umtopfen.",
      en: "Root shoot division during repotting."
    },
    origin: { de: "Südafrika", en: "South Africa" }
  },
  {
    id: "houseplant_strelitzia_reginae",
    name: { de: "Königs-Strelitzie (Orange Paradiesvogelblume)", en: "Bird of Paradise (Strelitzia reginae)" },
    scientificName: "Strelitzia reginae",
    synonyms: [
      "Strelitzia reginae",
      "Königs-Strelitzie",
      "Strelitzie",
      "Orange Paradiesvogelblume",
      "Kranichblume",
      "Bird of Paradise"
    ],
    category: "foliage",
    watering_interval_days: 7,
    fertilizer_interval_days: 14,
    sunlight: "full_sun",
    sunlight_text: {
      de: "Vollsonnig bis sehr hell (Süd- oder Westfenster). Braucht viel direktes Licht, um im Alter die berühmten orange-blauen Blüten zu bilden.",
      en: "Bright direct light (south/west window). Needs abundant sunlight to eventually bloom."
    },
    watering_text: {
      de: "Frühjahr/Sommer durchdringend gießen, sobald die oberen 3-4 cm trocken sind. Im Winter trockener halten (obere Hälfte abtrocknen lassen); dicke Wurzeln faulen bei Nässe.",
      en: "Water thoroughly when top 3-4 cm dry in summer; let top half dry in winter to protect fleshy roots."
    },
    min_temp: 13,
    max_temp: 27,
    min_env_humid: 50,
    min_soil_moist: 20,
    max_soil_moist: 55,
    min_light_lux: 3500,
    max_light_lux: 25000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen, Hunde und Pferde laut ASPCA (insbesondere Blüten und Samen; verursacht Übelkeit und Erbrechen).",
      en: "Toxic to cats, dogs, and horses per ASPCA (mildly toxic; causes nausea and vomiting)."
    },
    difficulty: "medium",
    pruning: {
      de: "Verblühte Stängel und komplett gelbe/braune Außenblätter an der Basis sauber abschneiden.",
      en: "Cut spent flower stalks and yellowed outer leaves cleanly at the base."
    },
    propagation: {
      de: "Teilung großer, eingewachsener Horste beim Umtopfen im Frühjahr.",
      en: "Divide mature root clumps when repotting in spring."
    },
    origin: { de: "Südafrika (Ostkap)", en: "South Africa (Eastern Cape)" }
  },
  {
    id: "houseplant_musa_dwarf_cavendish",
    name: { de: "Zwergbanane (Musa Dwarf Cavendish)", en: "Dwarf Cavendish Banana (Musa acuminata)" },
    scientificName: "Musa acuminata 'Dwarf Cavendish'",
    synonyms: [
      "Musa Dwarf Cavendish",
      "Musa acuminata",
      "Zwergbanane",
      "Bananenpflanze",
      "Dwarf Cavendish",
      "Zimmerbanane",
      "Musa"
    ],
    category: "foliage",
    watering_interval_days: 4,
    fertilizer_interval_days: 14,
    sunlight: "full_sun",
    sunlight_text: {
      de: "Vollsonnig bis sehr hell (direkt am Süd- oder Westfenster). Absoluter Sonnenanbeter für kräftige, kompakte Blätter.",
      en: "Bright direct sunlight to full sun indoors. Thrives right at a south or west window."
    },
    watering_text: {
      de: "Im Sommer reichlich und regelmäßig gießen (Substrat leicht feucht halten, obere 2-3 cm antrocknen lassen). Im Winter bei weniger Licht deutlich reduzieren; keine Staunässe.",
      en: "Water generously in spring/summer keeping soil lightly moist; scale back significantly in winter. Avoid soggy roots."
    },
    min_temp: 16,
    max_temp: 30,
    min_env_humid: 55,
    min_soil_moist: 30,
    max_soil_moist: 65,
    min_light_lux: 3500,
    max_light_lux: 25000,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Katzen, Hunde und Pferde laut ASPCA! Sicherer Dschungel-Riese für Tierhaushalte.",
      en: "🐾 PET SAFE: Non-toxic to cats, dogs, and horses according to ASPCA."
    },
    difficulty: "medium",
    pruning: {
      de: "Alte, braune oder eingerissene Unterblätter am Scheinstamm abschneiden. Regelmäßig abwischen gegen Spinnmilben.",
      en: "Remove browned lower leaves along the pseudostem; wipe leaves to deter spider mites."
    },
    propagation: {
      de: "Bildet zahlreiche Tochtertriebe ('Kindel') neben dem Hauptstamm, die ab ca. 20 cm Höhe mit eigenen Wurzeln abgetrennt werden können.",
      en: "Produces abundant basal pups that can be separated with roots once ~20 cm tall."
    },
    origin: { de: "Südostasien / Südchina (Kulturform)", en: "Southeast Asia / Southern China (Cultivar)" }
  },

  // ==========================================================================
  // 8. WEITERE KLASSIKER (Hoya, Schefflera, Yucca, Efeu, Schusterpalme, Olive)
  // ==========================================================================
  {
    id: "houseplant_hoya_carnosa",
    name: { de: "Wachsblume (Porzellanblume)", en: "Wax Plant (Hoya carnosa)" },
    scientificName: "Hoya carnosa",
    synonyms: [
      "Wachsblume",
      "Porzellanblume",
      "Hoya",
      "Hoya carnosa",
      "Wax Plant",
      "Asklepiadee"
    ],
    category: "flowering",
    watering_interval_days: 10,
    fertilizer_interval_days: 28,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht (sanfte Morgensonne fördert die duftenden Sternblüten). Keine grelle Mittagssonne.",
      en: "Bright indirect light with gentle morning sun to encourage star-shaped blooms."
    },
    watering_text: {
      de: "Sparsam gießen: Die dicken, fleischigen Blätter speichern Wasser – Substrat vor dem nächsten Gießen fast vollständig abtrocknen lassen.",
      en: "Allow soil to dry almost completely between waterings; fleshy leaves store water."
    },
    min_temp: 15,
    max_temp: 27,
    min_env_humid: 45,
    min_soil_moist: 15,
    max_soil_moist: 45,
    min_light_lux: 1800,
    max_light_lux: 8500,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Katzen, Hunde und Pferde laut ASPCA!",
      en: "🐾 PET SAFE: Non-toxic to cats, dogs, and horses according to ASPCA."
    },
    difficulty: "easy",
    pruning: {
      de: "WICHTIG: Verblühte Blütenstiele (Blütensporne) NIEMALS abschneiden! Daraus bildet die Hoya in den nächsten Jahren neue Blüten.",
      en: "IMPORTANT: Never cut spent flower spurs (peduncles) — Hoyas re-bloom from the exact same spurs."
    },
    propagation: {
      de: "Triebstecklinge mit mindestens einem Knoten und zwei Blättern in Wasser, Moos oder Perlit bewurzeln.",
      en: "Root stem cuttings with at least one node in water, moss, or perlite."
    },
    origin: { de: "Ostasien & Australien", en: "East Asia & Australia" }
  },
  {
    id: "houseplant_schefflera_arboricola",
    name: { de: "Strahlenaralie (Schefflera)", en: "Dwarf Umbrella Tree (Schefflera arboricola)" },
    scientificName: "Schefflera arboricola",
    synonyms: [
      "Strahlenaralie",
      "Schefflera",
      "Schefflera arboricola",
      "Zwerg-Strahlenaralie",
      "Umbrella Tree"
    ],
    category: "foliage",
    watering_interval_days: 8,
    fertilizer_interval_days: 21,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, gefiltertes Licht. Kommt auch mit halbschattigen Plätzen zurecht; direkte pralle Sonne verbrennt die Blätter.",
      en: "Bright filtered light; adapts to medium light, avoid harsh direct sun."
    },
    watering_text: {
      de: "Obere 3-5 cm Erde antrocknen lassen, dann gründlich wässern. Staunässe führt schnell zu Wurzelfäule und plötzlichem Blattabwurf.",
      en: "Allow top 3-5 cm of soil to dry before watering thoroughly; sensitive to soggy roots."
    },
    min_temp: 14,
    max_temp: 25,
    min_env_humid: 45,
    min_soil_moist: 20,
    max_soil_moist: 50,
    min_light_lux: 1500,
    max_light_lux: 7500,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen und Hunde laut ASPCA (Calciumoxalat-Kristalle und reizender Pflanzensaft).",
      en: "Toxic to cats and dogs per ASPCA (calcium oxalate crystals; sap irritates skin)."
    },
    difficulty: "easy",
    pruning: {
      de: "Sehr schnittverträglich: Im Frühjahr zu lange Triebe einfach einkürzen für dichte Verzweigung.",
      en: "Very tolerant of pruning; trim leggy stems in spring to encourage bushy branching."
    },
    propagation: {
      de: "Halbverholzte Kopfstecklinge in Anzuchterde oder Wasser (bewurzelt zuverlässiger mit Wärmematte).",
      en: "Semi-hardwood stem tip cuttings in propagation mix or water."
    },
    origin: { de: "Taiwan & Hainan", en: "Taiwan & Hainan" }
  },
  {
    id: "houseplant_yucca_elephantipes",
    name: { de: "Palmlilie (Yucca-Palme)", en: "Spineless Yucca (Yucca gigantea)" },
    scientificName: "Yucca elephantipes",
    synonyms: [
      "Yucca",
      "Yucca-Palme",
      "Yuccapalme",
      "Palmlilie",
      "Yucca elephantipes",
      "Yucca gigantea",
      "Spineless Yucca"
    ],
    category: "succulent",
    watering_interval_days: 14,
    fertilizer_interval_days: 30,
    sunlight: "full_sun",
    sunlight_text: {
      de: "Vollsonnig bis maximal hell (Süd- oder Westfenster). Bei Lichtmangel werden die Blätter dünn, weich und hängen schlapp herab.",
      en: "Full sun to brightest window indoors; low light causes weak, floppy foliage."
    },
    watering_text: {
      de: "Sehr trockenheitsresistent durch den dicken Speicherstamm: Obere 5-7 cm komplett abtrocknen lassen. Im Winter kaum gießen – Überwässerung lässt den Stamm faulen.",
      en: "Allow top 5-7 cm to dry completely; water very sparingly in winter to prevent trunk rot."
    },
    min_temp: 10,
    max_temp: 30,
    min_env_humid: 30,
    min_soil_moist: 10,
    max_soil_moist: 35,
    min_light_lux: 3500,
    max_light_lux: 25000,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen, Hunde und Pferde laut ASPCA (Saponine verursachen Erbrechen und Durchfall).",
      en: "Toxic to cats, dogs, and horses per ASPCA (saponins)."
    },
    difficulty: "easy",
    pruning: {
      de: "Untere vertrocknete Blätter abziehen; zu hohe Stämme können im Frühjahr einfach abgesägt werden und treiben darunter neu aus.",
      en: "Remove dried lower leaves; tall canes can be cut back in spring to sprout new heads."
    },
    propagation: {
      de: "Abgeschnittene Schöpfe oder Stammstücke (mit Schnittfläche oben) in sandige Erde oder Wasser setzen.",
      en: "Root severed leaf crowns or cane cuttings in gritty mix or water."
    },
    origin: { de: "Mittelamerika (Mexiko, Guatemala)", en: "Central America (Mexico, Guatemala)" }
  },
  {
    id: "houseplant_hedera_helix",
    name: { de: "Zimmer-Efeu (Gemeiner Efeu)", en: "English Ivy (Hedera helix)" },
    scientificName: "Hedera helix",
    synonyms: [
      "Efeu",
      "Zimmer-Efeu",
      "Zimmerefeu",
      "Gemeiner Efeu",
      "Hedera helix",
      "Hedera",
      "English Ivy"
    ],
    category: "foliage",
    watering_interval_days: 6,
    fertilizer_interval_days: 21,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht (bevorzugt etwas kühlere Räume). Buntlaubige Sorten vergrünen bei Lichtmangel; pralle Mittagssonne meiden.",
      en: "Bright indirect light in cooler rooms; variegated types revert in low light."
    },
    watering_text: {
      de: "Mäßig feucht halten (oberste 2 cm antrocknen lassen). Trockene Heizungsluft lockt Spinnmilben an – Blätter regelmäßig abduschen oder Luftfeuchte erhöhen.",
      en: "Keep moderately moist (top 2 cm dry). Dry heated air invites spider mites; rinse foliage occasionally."
    },
    min_temp: 8,
    max_temp: 24,
    min_env_humid: 50,
    min_soil_moist: 25,
    max_soil_moist: 55,
    min_light_lux: 1200,
    max_light_lux: 6500,
    pet_toxic: true,
    toxicity_notes: {
      de: "Giftig für Katzen, Hunde und Pferde laut ASPCA (Triterpensaponine / Hederagenin führen zu Erbrechen, Bauchschmerzen und Durchfall).",
      en: "Toxic to cats, dogs, and horses per ASPCA (triterpenoid saponins)."
    },
    difficulty: "easy",
    pruning: {
      de: "Jederzeit beliebig einkürzbar, um dichte Ampeln zu fördern oder Kletterformen zu bändigen.",
      en: "Prune freely anytime to keep trailing baskets full and compact."
    },
    propagation: {
      de: "Rankenstücke mit Haftwurzeln bewurzeln innerhalb von 1–2 Wochen im Wasserglas.",
      en: "Vine cuttings with rootlets root in water within 1-2 weeks."
    },
    origin: { de: "Europa & Westasien", en: "Europe & Western Asia" }
  },
  {
    id: "houseplant_aspidistra_elatior",
    name: { de: "Schusterpalme (Metzgerpalme)", en: "Cast Iron Plant (Aspidistra elatior)" },
    scientificName: "Aspidistra elatior",
    synonyms: [
      "Schusterpalme",
      "Metzgerpalme",
      "Aspidistra",
      "Aspidistra elatior",
      "Cast Iron Plant",
      "Eisenpflanze"
    ],
    category: "foliage",
    watering_interval_days: 12,
    fertilizer_interval_days: 45,
    sunlight: "shade",
    sunlight_text: {
      de: "Schatten bis halbschattig – einer der extremsten Schattenkünstler für dunkle Flure. Direkte Sonne verbrennt die Blätter sofort.",
      en: "Low light to deep shade; tolerates dark corners where few plants survive. Avoid direct sun."
    },
    watering_text: {
      de: "Sparsam gießen (obere Erdhälfte gut abtrocknen lassen). Wächst sehr langsam und fault schnell bei Staunässe.",
      en: "Water sparingly (every 10-14 days); slow grower highly sensitive to overwatering."
    },
    min_temp: 5,
    max_temp: 27,
    min_env_humid: 30,
    min_soil_moist: 15,
    max_soil_moist: 45,
    min_light_lux: 400,
    max_light_lux: 4000,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Katzen, Hunde und Pferde laut ASPCA! Ideal für dunkle Zimmer in Tierhaushalten.",
      en: "🐾 PET SAFE: Non-toxic to cats, dogs, and horses according to ASPCA."
    },
    difficulty: "easy",
    pruning: {
      de: "Alte oder verletzte Blätter direkt an der Erde abschneiden. Blätter ab und zu entstauben.",
      en: "Cut old or damaged leaves at soil level; wipe dust off broad blades."
    },
    propagation: {
      de: "Teilung der unterirdischen Rhizome beim Umtopfen im Frühjahr.",
      en: "Divide underground rhizomes during spring repotting."
    },
    origin: { de: "Japan & Taiwan", en: "Japan & Taiwan" }
  },
  {
    id: "houseplant_olea_europaea",
    name: { de: "Olivenbaum (Topf-Olive)", en: "Olive Tree (Olea europaea)" },
    scientificName: "Olea europaea",
    synonyms: [
      "Olivenbaum",
      "Olive",
      "Olea europaea",
      "Olive Tree",
      "Ölbaum"
    ],
    category: "foliage",
    watering_interval_days: 8,
    fertilizer_interval_days: 28,
    sunlight: "full_sun",
    sunlight_text: {
      de: "Vollsonnig – braucht mind. 6 Stunden direkte Sonne täglich (direkt am Südfenster oder Balkon). Lichtmangel führt rasch zu Blattabwurf.",
      en: "Full direct sun (6+ hours daily at south/west window or balcony); low light causes leaf drop."
    },
    watering_text: {
      de: "Durchdringend gießen, danach die obere Erdhälfte gut abtrocknen lassen. Durchlässige, mineralische Erde nutzen; Staunässe ist tödlich. Mag trockene Luft.",
      en: "Water deeply then allow top half of well-draining soil to dry; prefers dry air and dislikes soggy roots."
    },
    min_temp: 4,
    max_temp: 29,
    min_env_humid: 25,
    min_soil_moist: 10,
    max_soil_moist: 40,
    min_light_lux: 5000,
    max_light_lux: 35000,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Katzen, Hunde und Pferde laut ASPCA!",
      en: "🐾 PET SAFE: Non-toxic to cats, dogs, and horses according to ASPCA."
    },
    difficulty: "medium",
    pruning: {
      de: "Im Frühjahr leicht in Form schneiden; im Winter idealerweise hell und kühl (ca. 4–10 °C) überwintern.",
      en: "Lightly shape in spring; appreciates a cool bright winter rest (4-10 °C) to set blooms."
    },
    propagation: {
      de: "Halbverholzte Stecklinge im Sommer (bewurzeln langsam mit Bewurzelungshormon).",
      en: "Semi-hardwood cuttings in summer."
    },
    origin: { de: "Mittelmeerraum", en: "Mediterranean" }
  },
  {
    id: "houseplant_gynura_aurantiaca",
    name: { de: "Samtpflanze (Purple Passion)", en: "Purple Passion Plant (Gynura aurantiaca)" },
    scientificName: "Gynura aurantiaca",
    synonyms: [
      "Samtpflanze",
      "Purple Passion",
      "Purple Passion Plant",
      "Gynura aurantiaca",
      "Gynura",
      "Samtblatt",
      "Violettes Samtblatt"
    ],
    category: "foliage",
    watering_interval_days: 5,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Sehr hell, indirektes Licht bis sanfte Morgensonne (Ost-/Westfenster). Bei zu wenig Licht verliert die Pflanze ihre intensiv lila Samtfärbung und vergeilt.",
      en: "Bright indirect light with gentle morning sun keeps its vivid purple velvet hairs intense; fades to green in shade."
    },
    watering_text: {
      de: "Gleichmäßig leicht feucht halten (oberste 2 cm antrocknen lassen). Unbedingt von unten oder direkt auf die Erde gießen — Wasser auf den samtigen Blättern führt zu Flecken und Fäulnis!",
      en: "Keep evenly moist (top 2 cm dry). Water at soil level or bottom-water — never wet or mist the velvety leaves (causes rot/spots)."
    },
    min_temp: 16,
    max_temp: 27,
    min_env_humid: 50,
    min_soil_moist: 30,
    max_soil_moist: 60,
    min_light_lux: 1800,
    max_light_lux: 7500,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Katzen, Hunde und Pferde laut ASPCA! Ideal für Haustierhaushalte.",
      en: "🐾 PET SAFE: Non-toxic to cats, dogs, and horses per ASPCA."
    },
    difficulty: "easy",
    pruning: {
      de: "Regelmäßig Spitzen entspitzen für kompakten, buschigen Wuchs (sonst rankt sie lang). Stinkende orange Blütenknospen meist früh ausknipsen.",
      en: "Pinch stem tips often to prevent leggy trailing; remove foul-smelling orange flower buds early."
    },
    propagation: {
      de: "Kopfstecklinge bewurzeln extrem leicht innerhalb von 1–2 Wochen im Wasserglas oder feuchter Erde (regelmäßig neu ziehen, da Mutterpflanzen nach 2 Jahren verkahlen).",
      en: "Stem cuttings root effortlessly in water or damp soil within 1-2 weeks."
    },
    origin: { de: "Indonesien (Java & Sulawesi)", en: "Indonesia (Java & Sulawesi)" }
  },
  {
    id: "houseplant_acer_palmatum",
    name: { de: "Japanischer Fächerahorn (Bonsai / Kübel)", en: "Japanese Maple (Acer palmatum)" },
    scientificName: "Acer palmatum",
    synonyms: [
      "Japanischer Fächerahorn",
      "Japanischer Faecherahorn",
      "Fächerahorn",
      "Faecherahorn",
      "Acer palmatum",
      "Japanese Maple",
      "Ahorn Bonsai",
      "Bonsai"
    ],
    category: "foliage",
    watering_interval_days: 3,
    fertilizer_interval_days: 14,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Outdoor-/Balkon- & Bonsai-Gehölz (KEINE reine Zimmerpflanze!). Hell mit Morgensonne, im Sommer vor heißer Mittagssonne und starkem Wind schützen (sonst verbrennen die feinen Blattränder).",
      en: "Outdoor patio/bonsai tree (NOT suited for heated indoor living rooms year-round). Morning sun with afternoon shade prevents leaf scorch."
    },
    watering_text: {
      de: "Im Sommer besonders in flachen Bonsaischalen täglich kontrollieren und gleichmäßig feucht halten — niemals austrocknen lassen! Im Winter nach Laubfall deutlich trockener halten und Wurzelballen vor starkem Frost schützen.",
      en: "Keep evenly moist in active growth (check daily in summer in shallow bonsai pots). Reduce watering during winter dormancy while protecting roots from hard freezes."
    },
    min_temp: -5,
    max_temp: 28,
    min_env_humid: 50,
    min_soil_moist: 35,
    max_soil_moist: 70,
    min_light_lux: 3000,
    max_light_lux: 22000,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 UNGIFTIG für Katzen, Hunde und Pferde laut ASPCA (im Gegensatz zu Rot-Ahorn/Acer rubrum gilt Acer palmatum als unbedenklich).",
      en: "🐾 PET SAFE: Non-toxic to cats, dogs, and horses per ASPCA (unlike Acer rubrum)."
    },
    difficulty: "medium",
    pruning: {
      de: "Strukturschnitt im Spätherbst nach Laubfall oder frühen Frühjahr (vor Saftdruck); grüne Triebe im Sommer leicht pinzieren. Braucht zwingend eine kalte Winterruhe draußen/kaltes Gewächshaus.",
      en: "Structural pruning in late autumn/winter dormancy; pinch soft shoots in summer. Requires cold outdoor dormancy."
    },
    propagation: {
      de: "Kaltstratifizierte Aussaat, Veredelung von Sorten oder Abmoosen im Frühjahr.",
      en: "Cold-stratified seed, grafting for cultivars, or spring air-layering."
    },
    origin: { de: "Japan, Korea & Ostchina", en: "Japan, Korea & Eastern China" }
  },

  // ==========================================================================
  // 9. FLEISCHFRESSENDE PFLANZEN (Karnivoren / Carnivorous Plants)
  // ==========================================================================
  {
    id: "houseplant_pinguicula",
    name: { de: "Mexikanisches Fettkraut (Pinguicula)", en: "Mexican Butterwort (Pinguicula)" },
    scientificName: "Pinguicula moranensis",
    synonyms: [
      "Fettkraut",
      "Mexikanisches Fettkraut",
      "Pinguicula",
      "Pinguicula moranensis",
      "Pinguicula Weser",
      "Butterwort",
      "Fleischfressende Pflanze",
      "Trauermückenfänger"
    ],
    category: "foliage",
    watering_interval_days: 4,
    fertilizer_interval_days: 0,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Hell, indirektes Licht bis sanfte Morgen-/Abendsonne (Ost-/Westfenster). Zu wenig Licht lässt die rosa Färbung verblassen, pralle Mittagshitze verbrennt die Rosette.",
      en: "Bright indirect light with gentle morning sun; harsh midday sun scorches leaves while shade fades coloration."
    },
    watering_text: {
      de: "Ausschließlich Regenwasser oder destilliertes Wasser nutzen und NIEMALS düngen! Im Sommer Substrat gleichmäßig leicht feucht halten (kein tiefer Dauersumpf); im Winter bei sukkulenter Ruhe-Rosette deutlich trockener gießen. Ideal gegen Trauermücken.",
      en: "Use rainwater or distilled water only and NEVER fertilize soil! Keep damp in summer (avoid deep standing water); reduce sharply during winter succulent phase. Great for catching fungus gnats."
    },
    min_temp: 14,
    max_temp: 28,
    min_env_humid: 45,
    min_soil_moist: 30,
    max_soil_moist: 60,
    min_light_lux: 1500,
    max_light_lux: 8000,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 UNGIFTIG für Katzen und Hunde (klebende Fangblätter wirken rein mechanisch ohne Giftstoffe).",
      en: "🐾 PET SAFE: Non-toxic to cats and dogs (mucilage traps are harmless)."
    },
    difficulty: "easy",
    pruning: {
      de: "Kein Schnitt nötig; nur braune Außenblätter vorsichtig mit Pinzette entfernen. Substrat muss nährstoffarm sein (Torf/Sphagnum/Perlit/Sand).",
      en: "No pruning needed; tweezers-remove spent brown lower leaves. Grow strictly in nutrient-poor carnivorous mix."
    },
    propagation: {
      de: "Nicht-karnivore Winter-Sukkulentenblätter vorsichtig nahe an der Basis abziehen und auf feuchtes Sphagnum-Moos legen (Blattstecklinge).",
      en: "Pull non-carnivorous winter succulent leaves cleanly from the base and lay on damp sphagnum moss."
    },
    origin: { de: "Mexiko (Bergregionen)", en: "Mexico (Highlands)" }
  },
  {
    id: "houseplant_drosera_capensis",
    name: { de: "Kap-Sonnentau (Drosera capensis)", en: "Cape Sundew (Drosera capensis)" },
    scientificName: "Drosera capensis",
    synonyms: [
      "Kap-Sonnentau",
      "Sonnentau",
      "Drosera capensis",
      "Drosera",
      "Cape Sundew",
      "Sundew",
      "Fleischfressende Pflanze",
      "Trauermückenfänger"
    ],
    category: "foliage",
    watering_interval_days: 2,
    fertilizer_interval_days: 0,
    sunlight: "full_sun",
    sunlight_text: {
      de: "Sehr hell bis vollsonnig (mind. 4–6 h direkte Sonne am Süd-/Westfenster oder starke Pflanzenlampe) — nur mit viel Licht bildet er reichlich glitzernde Klebetropfen gegen Trauermücken.",
      en: "Bright direct sun (4-6+ hours or strong grow light) is needed to produce abundant sticky dew droplets."
    },
    watering_text: {
      de: "Anstaubewässerung ausschließlich mit Regen- oder destilliertem Wasser: Topf ständig 1–2 cm tief im Wasseruntersetzer stehen lassen! NIEMALS Leitungswasser oder Dünger verwenden. Keine Winterruhe nötig.",
      en: "Tray method strictly with rainwater or distilled water: keep pot sitting in 1-2 cm of water year-round. NEVER use tap water or fertilizer; no dormancy required."
    },
    min_temp: 14,
    max_temp: 30,
    min_env_humid: 50,
    min_soil_moist: 60,
    max_soil_moist: 90,
    min_light_lux: 4000,
    max_light_lux: 28000,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 UNGIFTIG für Katzen und Hunde (klebriger Fangschleim ist chemisch unbedenklich, kann aber am Fell kleben).",
      en: "🐾 PET SAFE: Non-toxic to cats and dogs (sticky mucilage is harmless)."
    },
    difficulty: "easy",
    pruning: {
      de: "Alte schwarz gewordene Blätter sauber abschneiden; reine Weißtorf-Perlit-/Quarzsand-Mischung ohne Vordüngung nutzen.",
      en: "Snip off old blackened leaves cleanly; use unfertilized peat/perlite or silica sand mix."
    },
    propagation: {
      de: "Bildet oft zahlreiche Jungpflanzen an der Basis (Teilung), wächst leicht aus eigenen Samen oder aus Blatt-/Wurzelstücken auf feuchtem Torf.",
      en: "Produces self-sown seedlings, basal offsets, and roots easily from leaf or root cuttings on wet peat."
    },
    origin: { de: "Südafrika (Kapregion)", en: "South Africa (Cape Region)" }
  },
  {
    id: "houseplant_nepenthes",
    name: { de: "Kannenpflanze (Nepenthes)", en: "Tropical Pitcher Plant (Nepenthes)" },
    scientificName: "Nepenthes x ventrata",
    synonyms: [
      "Kannenpflanze",
      "Nepenthes",
      "Nepenthes ventrata",
      "Nepenthes alata",
      "Tropical Pitcher Plant",
      "Pitcher Plant",
      "Beutel-Pflanze",
      "Fleischfressende Pflanze"
    ],
    category: "foliage",
    watering_interval_days: 4,
    fertilizer_interval_days: 0,
    sunlight: "bright_indirect",
    sunlight_text: {
      de: "Sehr hell, indirektes Licht mit milder Morgen-/Abendsonne (Ostfenster). Bei zu wenig Licht bleiben die Blattranken leer und bilden keine Kannen; pralle Mittagssonne verbrennt die Blätter.",
      en: "Bright indirect light with gentle morning sun; low light prevents pitcher formation, harsh midday sun scorches foliage."
    },
    watering_text: {
      de: "KEIN Anstau im Untersetzer! Als tropischer Aufsitzer Substrat von oben mit Regen- oder destilliertem Wasser gleichmäßig feucht halten und Überschuss abgießen. Hohe Luftfeuchte (≥ 60 %) wichtig für neue Kannen. Nicht über die Erde düngen!",
      en: "Do NOT leave in standing water! Water overhead with rainwater/distilled water so airy sphagnum-bark media stays damp without soaking; high humidity (≥ 60%) drives pitcher growth. Never fertilize soil."
    },
    min_temp: 16,
    max_temp: 30,
    min_env_humid: 60,
    min_soil_moist: 35,
    max_soil_moist: 65,
    min_light_lux: 1800,
    max_light_lux: 9000,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 UNGIFTIG für Katzen und Hunde (Verdauungsflüssigkeit in den Kannen ist für Haustiere nicht systemisch giftig).",
      en: "🐾 PET SAFE: Non-toxic to cats and dogs (mild pitcher enzyme fluid is not systemically toxic)."
    },
    difficulty: "medium",
    pruning: {
      de: "Vertrocknete Kannen abschneiden (solange die Kanne noch halb grün ist, arbeitet sie weiter). Lange Klettertriebe lassen sich im Frühjahr einkürzen.",
      en: "Trim pitchers only after they brown completely; long vining stems can be topped in spring."
    },
    propagation: {
      de: "Basale Seitentriebe (Basals) abtrennen oder Kopfstecklinge in feuchtem Sphagnum-Moos bei hoher Luftfeuchte bewurzeln.",
      en: "Root basal offshoots or stem cuttings in damp long-fiber sphagnum under high humidity."
    },
    origin: { de: "Südostasien / Philippinen (Hybride)", en: "Southeast Asia / Philippines (Hybrid)" }
  },
  {
    id: "houseplant_sarracenia",
    name: { de: "Schlauchpflanze (Sarracenia)", en: "North American Pitcher Plant (Sarracenia)" },
    scientificName: "Sarracenia",
    synonyms: [
      "Schlauchpflanze",
      "Sarracenia",
      "Sarracenia purpurea",
      "Trompetenblatt",
      "Trumpet Pitcher",
      "Pitcher Plant",
      "Fleischfressende Pflanze"
    ],
    category: "foliage",
    watering_interval_days: 2,
    fertilizer_interval_days: 0,
    sunlight: "full_sun",
    sunlight_text: {
      de: "Maximale Vollsonne (draußen auf Balkon/Terrasse oder direkt am Südfenster) — ohne volle Sonne bleiben die Fangschläuche grün, schlaff und färben sich nicht aus.",
      en: "Maximum full direct sun (outdoors or brightest south window) — needed for sturdy, vividly colored pitchers."
    },
    watering_text: {
      de: "In der Wachstumszeit (Frühling–Herbst) dauerhaft im 1–2 cm tiefen Anstau mit Regen-/destilliertem Wasser halten; NIEMALS Leitungswasser oder Dünger! Braucht zwingend eine kalte Winterruhe (2–10 °C, z. B. Kalthaus/geschützter Balkon; dann nur leicht feucht halten).",
      en: "Keep in a 1-2 cm tray of rainwater or distilled water spring through autumn (NEVER tap water or fertilizer). Obligatory cold winter dormancy (2-10 °C) kept only lightly damp."
    },
    min_temp: 0,
    max_temp: 34,
    min_env_humid: 40,
    min_soil_moist: 60,
    max_soil_moist: 90,
    min_light_lux: 5000,
    max_light_lux: 35000,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 UNGIFTIG für Katzen, Hunde und Pferde (wie andere nordamerikanische Schlauchpflanzen laut ASPCA).",
      en: "🐾 PET SAFE: Non-toxic to cats, dogs, and horses."
    },
    difficulty: "medium",
    pruning: {
      de: "Vertrocknete braune Schläuche im späten Winter/Vorfrühling bodennah zurückschneiden, bevor neue Triebe erscheinen.",
      en: "Trim browned old pitchers cleanly down near the rhizome in late winter before spring growth starts."
    },
    propagation: {
      de: "Teilung der kräftigen Rhizome beim Umtopfen im späten Winter/Frühjahr in ungedüngten Weißtorf/Perlit.",
      en: "Divide mature rhizomes during late-winter repotting into unfertilized peat/perlite mix."
    },
    origin: { de: "Nordamerika (Moorgebiete)", en: "North America (Bogs & Wetlands)" }
  },
  {
    id: "houseplant_dionaea_muscipula",
    name: { de: "Venusfliegenfalle (Dionaea muscipula)", en: "Venus Flytrap (Dionaea muscipula)" },
    scientificName: "Dionaea muscipula",
    synonyms: [
      "Venusfliegenfalle",
      "Dionaea muscipula",
      "Dionaea",
      "Venus Flytrap",
      "Fliegenfalle",
      "Fleischfressende Pflanze"
    ],
    category: "foliage",
    watering_interval_days: 2,
    fertilizer_interval_days: 0,
    sunlight: "full_sun",
    sunlight_text: {
      de: "Vollsonnig (mind. 6 Stunden direkte Sonne, ideal draußen oder sehr helles Südfenster). Im dunklen Wohnzimmer verkümmert sie rasch und verliert die rote Fallen-Innenseite.",
      en: "Full direct sun (6+ hours daily, best outdoors or very bright south window) for strong traps and red interior color."
    },
    watering_text: {
      de: "Von Frühling bis Herbst im 1–2 cm tiefen Anstau ausschließlich mit Regen-/destilliertem Wasser! NIEMALS Leitungswasser, NIEMALS Dünger, und Fallen nicht zum Spaß auslösen (kostet Energie). Zwingende Winterruhe (3–4 Monate bei 2–10 °C, dann Anstau beenden und nur leicht feucht halten).",
      en: "Tray method in 1-2 cm of rainwater/distilled water during spring–autumn. NEVER use tap water, NEVER fertilize, and avoid triggering traps unnecessarily. Obligatory cold winter dormancy (2-10 °C) kept only slightly damp."
    },
    min_temp: 2,
    max_temp: 34,
    min_env_humid: 45,
    min_soil_moist: 60,
    max_soil_moist: 90,
    min_light_lux: 5000,
    max_light_lux: 35000,
    pet_toxic: false,
    toxicity_notes: {
      de: "🐾 100% UNGIFTIG für Katzen, Hunde und Pferde laut ASPCA! (Schließt nur mechanisch bei Berührung, völlig ungefährlich für Tiere.)",
      en: "🐾 PET SAFE: Non-toxic to cats, dogs, and horses per ASPCA (mechanical traps pose no harm)."
    },
    difficulty: "medium",
    pruning: {
      de: "Schwarz gewordene Fallen/Blätter sauber abschneiden; bei kleineren Pflanzen Blütenstiel oft früh kappen, damit alle Kraft in den Fallen bleibt.",
      en: "Snip off blackened traps cleanly; many growers pinch early flower stalks on young plants to preserve vigor."
    },
    propagation: {
      de: "Teilung der Zwiebel-Rhizome im späten Winter/Frühjahr in ungedüngtes Torf-Perlit-Substrat.",
      en: "Divide rhizome clusters during late-winter repotting in unfertilized peat/perlite mix."
    },
    origin: { de: "USA (North & South Carolina)", en: "USA (North & South Carolina)" }
  }
];

// ============================================================================
// SYNONYM & RESOLVER MAPPING
// Mappt häufige deutsche Alltagsbegriffe, Schreibweisen & Synonyme auf IDs/Botanische Namen
// ============================================================================
export const houseplantSynonyms: Record<string, string> = {
  // Spathiphyllum
  "friedenslilie": "houseplant_spathiphyllum_wallisii",
  "einblatt": "houseplant_spathiphyllum_wallisii",
  "peace lily": "houseplant_spathiphyllum_wallisii",
  "scheidenblatt": "houseplant_spathiphyllum_wallisii",
  "spathiphyllum": "houseplant_spathiphyllum_wallisii",

  // Monstera & Rhaphidophora
  "monstera": "houseplant_monstera_deliciosa",
  "fensterblatt": "houseplant_monstera_deliciosa",
  "thai constellation": "houseplant_monstera_thai_constellation",
  "thai collection": "houseplant_monstera_thai_constellation",
  "monstera thai": "houseplant_monstera_thai_constellation",
  "monstera albo": "houseplant_monstera_albo_variegata",
  "albo variegata": "houseplant_monstera_albo_variegata",
  "monstera obliqua": "houseplant_monstera_obliqua",
  "obliqua": "houseplant_monstera_obliqua",
  "monstera acuminata": "houseplant_monstera_acuminata",
  "acuminata": "houseplant_monstera_acuminata",
  "rhaphidophora": "houseplant_rhaphidophora_tetrasperma",
  "mini monstera": "houseplant_rhaphidophora_tetrasperma",
  "monstera minima": "houseplant_rhaphidophora_tetrasperma",
  "monkey leaf": "houseplant_monstera_adansonii",
  "monkey mask": "houseplant_monstera_adansonii",
  "lochpflanze": "houseplant_monstera_adansonii",
  "adansonii": "houseplant_monstera_adansonii",

  // Zamioculcas
  "glücksfeder": "houseplant_zamioculcas_zamiifolia",
  "gluecksfeder": "houseplant_zamioculcas_zamiifolia",
  "zamioculcas": "houseplant_zamioculcas_zamiifolia",
  "zamie": "houseplant_zamioculcas_zamiifolia",
  "zz plant": "houseplant_zamioculcas_zamiifolia",

  // Sansevieria
  "bogenhanf": "houseplant_sansevieria_trifasciata",
  "schwiegermutterzunge": "houseplant_sansevieria_trifasciata",
  "snake plant": "houseplant_sansevieria_trifasciata",
  "sansevieria": "houseplant_sansevieria_trifasciata",
  "sansevierie": "houseplant_sansevieria_trifasciata",

  // Epipremnum / Pothos
  "efeutute": "houseplant_epipremnum_aureum",
  "efeutüte": "houseplant_epipremnum_aureum",
  "pothos": "houseplant_epipremnum_aureum",
  "n'joy": "houseplant_epipremnum_njoy",
  "njoy": "houseplant_epipremnum_njoy",
  "marble queen": "houseplant_epipremnum_marble_queen",
  "neon pothos": "houseplant_epipremnum_neon",
  "manjula": "houseplant_epipremnum_manjula",
  "happy leaf": "houseplant_epipremnum_manjula",
  "cebu blue": "houseplant_epipremnum_pinnatum",
  "dragon tail": "houseplant_epipremnum_pinnatum",
  "epipremnum pinnatum": "houseplant_epipremnum_pinnatum",
  "silbertute": "houseplant_scindapsus_pictus",
  "silber-efeutute": "houseplant_scindapsus_pictus",

  // Pilea
  "ufopflanze": "houseplant_pilea_peperomioides",
  "ufo pflanze": "houseplant_pilea_peperomioides",
  "glückstaler": "houseplant_pilea_peperomioides",
  "glueckstaler": "houseplant_pilea_peperomioides",
  "bauchnabelpflanze": "houseplant_pilea_peperomioides",
  "missionarspflanze": "houseplant_pilea_peperomioides",
  "pilea": "houseplant_pilea_peperomioides",
  "chinesischer geldbaum": "houseplant_pilea_peperomioides",

  // Crassula
  "geldbaum": "houseplant_crassula_ovata",
  "pfennigbaum": "houseplant_crassula_ovata",
  "dickblatt": "houseplant_crassula_ovata",
  "jade plant": "houseplant_crassula_ovata",
  "crassula": "houseplant_crassula_ovata",

  // Beaucarnea
  "elefantenfuß": "houseplant_beaucarnea_recurvata",
  "elefantenfuss": "houseplant_beaucarnea_recurvata",
  "flaschenbaum": "houseplant_beaucarnea_recurvata",
  "ponytail palm": "houseplant_beaucarnea_recurvata",

  // Ficus
  "gummibaum": "houseplant_ficus_elastica",
  "ficus tineke": "houseplant_ficus_elastica_tineke",
  "tineke": "houseplant_ficus_elastica_tineke",
  "ficus ruby": "houseplant_ficus_elastica_ruby",
  "ruby": "houseplant_ficus_elastica_ruby",
  "birkenfeige": "houseplant_ficus_benjamina",
  "benjamini": "houseplant_ficus_benjamina",
  "geigenfeige": "houseplant_ficus_lyrata",
  "fiddle leaf": "houseplant_ficus_lyrata",
  "kletterfeige": "houseplant_ficus_pumila",
  "zwergfeige": "houseplant_ficus_pumila",
  "ficus pumila": "houseplant_ficus_pumila",
  "ficus ginseng": "houseplant_ficus_ginseng",
  "ginseng": "houseplant_ficus_ginseng",
  "ficus microcarpa": "houseplant_ficus_ginseng",
  "bonsai": "houseplant_ficus_ginseng",

  // Palmen
  "kentiapalme": "houseplant_howea_forsteriana",
  "kentia": "houseplant_howea_forsteriana",
  "goldfruchtpalme": "houseplant_dypsis_lutescens",
  "arecapalme": "houseplant_dypsis_lutescens",
  "areca": "houseplant_dypsis_lutescens",
  "bergpalme": "houseplant_chamaedorea_elegans",
  "glückskastanie": "houseplant_pachira_aquatica",
  "glueckskastanie": "houseplant_pachira_aquatica",

  // Alocasia / Philodendron
  "alokasie": "houseplant_alocasia_amazonica",
  "alocasia": "houseplant_alocasia_amazonica",
  "elefantenohr": "houseplant_alocasia_macrorrhizos",
  "dragon scale": "houseplant_alocasia_dragon_scale",
  "drachenschuppen-alokasie": "houseplant_alocasia_dragon_scale",
  "black velvet": "houseplant_alocasia_black_velvet",
  "frydek": "houseplant_alocasia_frydek",
  "frydek variegata": "houseplant_alocasia_frydek_variegata",
  "alocasia frydek variegata": "houseplant_alocasia_frydek_variegata",
  "pfeilblatt": "houseplant_alocasia_amazonica",
  "zebra alokasie": "houseplant_alocasia_zebrina",
  "philodendron": "houseplant_philodendron_hederaceum",
  "pink princess": "houseplant_philodendron_pink_princess",
  "prince of orange": "houseplant_philodendron_prince_of_orange",
  "gloriosum": "houseplant_philodendron_gloriosum",
  "philodendron gloriosum": "houseplant_philodendron_gloriosum",
  "lickety split": "houseplant_philodendron_lickety_split",
  "xanadu": "houseplant_philodendron_xanadu",
  "imperial red": "houseplant_philodendron_imperial_red",
  "micans": "houseplant_philodendron_micans",
  "philodendron micans": "houseplant_philodendron_micans",
  "birkin": "houseplant_philodendron_birkin",
  "syngonium": "houseplant_syngonium_podophyllum",
  "purpurtute": "houseplant_syngonium_podophyllum",

  // Weitere
  "grünlilie": "houseplant_chlorophytum_comosum",
  "gruenlilie": "houseplant_chlorophytum_comosum",
  "spider plant": "houseplant_chlorophytum_comosum",
  "calathea": "houseplant_calathea_orbifolia",
  "calathea lancifolia": "houseplant_calathea_lancifolia",
  "lanzen-korbmarante": "houseplant_calathea_lancifolia",
  "klapperschlangenpflanze": "houseplant_calathea_lancifolia",
  "korbmarante": "houseplant_calathea_orbifolia",
  "gebetspflanze": "houseplant_maranta_leuconeura",
  "maranta": "houseplant_maranta_leuconeura",
  "zebrakraut": "houseplant_tradescantia_zebrina",
  "dreimasterblume": "houseplant_tradescantia_zebrina",
  "drachenbaum": "houseplant_dracaena_marginata",
  "dracaena fragrans": "houseplant_dracaena_fragrans",
  "massangeana": "houseplant_dracaena_fragrans",
  "song of india": "houseplant_dracaena_reflexa",
  "glücksbambus": "houseplant_dracaena_sanderiana",
  "gluecksbambus": "houseplant_dracaena_sanderiana",
  "lucky bamboo": "houseplant_dracaena_sanderiana",
  "orchidee": "houseplant_phalaenopsis",
  "schmetterlingsorchidee": "houseplant_phalaenopsis",
  "dendrobium": "houseplant_dendrobium",
  "bambusorchidee": "houseplant_dendrobium",
  "frauenschuh": "houseplant_paphiopedilum",
  "paphiopedilum": "houseplant_paphiopedilum",
  "oncidium": "houseplant_oncidium",
  "juwelenorchidee": "houseplant_macodes_petola",
  "macodes petola": "houseplant_macodes_petola",
  "macodes": "houseplant_macodes_petola",
  "jewel orchid": "houseplant_macodes_petola",
  "buntwurz": "houseplant_caladium_bicolor_red",
  "kaladie": "houseplant_caladium_bicolor_red",
  "caladium": "houseplant_caladium_bicolor_red",
  "caladium bicolor": "houseplant_caladium_bicolor_red",
  "red flash": "houseplant_caladium_bicolor_red",
  "florida sweetheart": "houseplant_caladium_bicolor_red",
  "caladium candidum": "houseplant_caladium_candidum",
  "weisse buntwurz": "houseplant_caladium_candidum",
  "weiße buntwurz": "houseplant_caladium_candidum",
  "flamingoblume": "houseplant_anthurium_andraeanum",
  "anthurium": "houseplant_anthurium_andraeanum",
  "anthurie": "houseplant_anthurium_andraeanum",
  "black beauty": "houseplant_anthurium_black_beauty",
  "beauty black": "houseplant_anthurium_black_beauty",
  "clarinervium": "houseplant_anthurium_clarinervium",
  "crystallinum": "houseplant_anthurium_crystallinum",
  "weihnachtsstern": "houseplant_euphorbia_pulcherrima",
  "adventsstern": "houseplant_euphorbia_pulcherrima",
  "poinsettia": "houseplant_euphorbia_pulcherrima",
  "forellenbegonie": "houseplant_begonia_maculata",
  "begonia maculata": "houseplant_begonia_maculata",
  "begonie": "houseplant_begonia_maculata",
  "schwertfarn": "houseplant_nephrolepis_exaltata",
  "bostonfarn": "houseplant_nephrolepis_exaltata",
  "farn": "houseplant_nephrolepis_exaltata",
  "nestfarn": "houseplant_asplenium_nidus",
  "asplenium": "houseplant_asplenium_nidus",
  "geweihfarn": "houseplant_platycerium_bifurcatum",
  "platycerium": "houseplant_platycerium_bifurcatum",
  "blaufarn": "houseplant_phlebodium_aureum",
  "goldtüpfelfarn": "houseplant_phlebodium_aureum",
  "phlebodium": "houseplant_phlebodium_aureum",
  "frauenhaarfarn": "houseplant_adiantum_raddianum",
  "venushaar": "houseplant_adiantum_raddianum",
  "adiantum": "houseplant_adiantum_raddianum",
  "weihnachtskaktus": "houseplant_schlumbergera",
  "schlumbergera": "houseplant_schlumbergera",
  "hasenohrkaktus": "houseplant_opuntia_microdasys",
  "opuntia": "houseplant_opuntia_microdasys",
  "schwiegermuttersitz": "houseplant_echinocactus_grusonii",
  "goldkugelkaktus": "houseplant_echinocactus_grusonii",
  "warzenkaktus": "houseplant_mammillaria",
  "mammillaria": "houseplant_mammillaria",
  "kaktus": "houseplant_echinocactus_grusonii",
  "strelitzie": "houseplant_strelitzia_nicolai",
  "strelitzia reginae": "houseplant_strelitzia_reginae",
  "paradiesvogelblume": "houseplant_strelitzia_reginae",
  "zwergbanane": "houseplant_musa_dwarf_cavendish",
  "bananenpflanze": "houseplant_musa_dwarf_cavendish",
  "dwarf cavendish": "houseplant_musa_dwarf_cavendish",
  "musa": "houseplant_musa_dwarf_cavendish",
  "dieffenbachie": "houseplant_dieffenbachia_seguine",
  "kolbenfaden": "houseplant_aglaonema_commutatum",
  "wachsblume": "houseplant_hoya_carnosa",
  "porzellanblume": "houseplant_hoya_carnosa",
  "hoya": "houseplant_hoya_carnosa",
  "strahlenaralie": "houseplant_schefflera_arboricola",
  "schefflera": "houseplant_schefflera_arboricola",
  "yucca": "houseplant_yucca_elephantipes",
  "palmlilie": "houseplant_yucca_elephantipes",
  "yuccapalme": "houseplant_yucca_elephantipes",
  "efeu": "houseplant_hedera_helix",
  "zimmerefeu": "houseplant_hedera_helix",
  "schusterpalme": "houseplant_aspidistra_elatior",
  "aspidistra": "houseplant_aspidistra_elatior",
  "olivenbaum": "houseplant_olea_europaea",
  "olive": "houseplant_olea_europaea",
  "echeveria": "houseplant_echeveria",
  "echeverie": "houseplant_echeveria",
  "haworthia": "houseplant_haworthiopsis_attenuata",
  "haworthiopsis": "houseplant_haworthiopsis_attenuata",
  "zebrawarze": "houseplant_haworthiopsis_attenuata",
  "rhipsalis": "houseplant_rhipsalis",
  "korallenkaktus": "houseplant_rhipsalis",
  "binsenkaktus": "houseplant_rhipsalis",
  "agave": "houseplant_agave_desmettiana",
  "agave desmettiana": "houseplant_agave_desmettiana",
  "glatte agave": "houseplant_agave_desmettiana",
  "agave attenuata": "houseplant_agave_attenuata",
  "schwanenhals-agave": "houseplant_agave_attenuata",
  "agave victoriae-reginae": "houseplant_agave_victoriae_reginae",
  "königin-viktoria-agave": "houseplant_agave_victoriae_reginae",
  "koenigin-viktoria-agave": "houseplant_agave_victoriae_reginae",
  "samtpflanze": "houseplant_gynura_aurantiaca",
  "purple passion": "houseplant_gynura_aurantiaca",
  "gynura": "houseplant_gynura_aurantiaca",
  "gynura aurantiaca": "houseplant_gynura_aurantiaca",
  "fächerahorn": "houseplant_acer_palmatum",
  "faecherahorn": "houseplant_acer_palmatum",
  "japanischer fächerahorn": "houseplant_acer_palmatum",
  "japanischer faecherahorn": "houseplant_acer_palmatum",
  "acer palmatum": "houseplant_acer_palmatum",
  "japanese maple": "houseplant_acer_palmatum",
  "fettkraut": "houseplant_pinguicula",
  "pinguicula": "houseplant_pinguicula",
  "butterwort": "houseplant_pinguicula",
  "sonnentau": "houseplant_drosera_capensis",
  "kap-sonnentau": "houseplant_drosera_capensis",
  "drosera": "houseplant_drosera_capensis",
  "drosera capensis": "houseplant_drosera_capensis",
  "sundew": "houseplant_drosera_capensis",
  "kannenpflanze": "houseplant_nepenthes",
  "nepenthes": "houseplant_nepenthes",
  "pitcher plant": "houseplant_nepenthes",
  "schlauchpflanze": "houseplant_sarracenia",
  "sarracenia": "houseplant_sarracenia",
  "venusfliegenfalle": "houseplant_dionaea_muscipula",
  "dionaea": "houseplant_dionaea_muscipula",
  "dionaea muscipula": "houseplant_dionaea_muscipula",
  "venus flytrap": "houseplant_dionaea_muscipula",
  "fleischfressende pflanze": "houseplant_pinguicula",
  "fleischfressende pflanzen": "houseplant_pinguicula",
  "trauermücken": "houseplant_pinguicula",
  "trauermuecken": "houseplant_pinguicula"
};

// ============================================================================
// HELPER FUNCTIONS: Query Normalization & Local Search
// ============================================================================

/**
 * Normalisiert Suchbegriffe für robuste Vergleiche:
 * - Entfernt Leerzeichen & Satzzeichen
 * - Ersetzt Umlaute (ä->ae, ö->oe, ü->ue, ß->ss) für bidirektionale Toleranz
 */
export function normalizeQuery(query: string): string {
  return query
    .trim()
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss");
}

/**
 * Durchsucht den lokalen Zimmerpflanzen-Katalog anhand von Name, wissenschaftlichem Namen oder Synonymen
 */
export function searchHouseplants(query: string): Houseplant[] {
  if (!query || query.trim().length < 2) return [];

  const raw = query.trim().toLowerCase();
  const norm = normalizeQuery(query);

  const exactSynonymId =
    houseplantSynonyms[raw] ||
    Object.entries(houseplantSynonyms).find(([syn]) => normalizeQuery(syn) === norm)?.[1];

  const scored: { item: Houseplant; score: number }[] = [];

  for (const h of houseplantsData) {
    const deNorm = normalizeQuery(h.name.de);
    const enNorm = normalizeQuery(h.name.en);
    const sciNorm = normalizeQuery(h.scientificName);
    const synsNorm = h.synonyms.map((s) => normalizeQuery(s));

    let score = 0;
    if (
      h.id === exactSynonymId ||
      deNorm === norm ||
      enNorm === norm ||
      sciNorm === norm ||
      synsNorm.some((s) => s === norm)
    ) {
      score = 3;
    } else if (
      deNorm.startsWith(norm) ||
      enNorm.startsWith(norm) ||
      sciNorm.startsWith(norm) ||
      synsNorm.some((s) => s.startsWith(norm))
    ) {
      score = 2;
    } else if (
      deNorm.includes(norm) ||
      enNorm.includes(norm) ||
      sciNorm.includes(norm) ||
      synsNorm.some((s) => s.includes(norm))
    ) {
      score = 1;
    }

    if (score > 0) {
      scored.push({ item: h, score });
    }
  }

  // Fallback: falls der Suchbegriff länger ist und ein bekanntes Synonym als Wort enthält
  if (scored.length === 0) {
    for (const [syn, id] of Object.entries(houseplantSynonyms)) {
      const synNorm = normalizeQuery(syn);
      if (synNorm.length >= 4 && norm.includes(synNorm)) {
        const match = houseplantsData.find((h) => h.id === id);
        if (match && !scored.some((s) => s.item.id === match.id)) {
          scored.push({ item: match, score: 1 });
        }
      }
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.map((s) => s.item);
}

/**
 * Holt eine Zimmerpflanze anhand der ID
 */
export function getHouseplantById(id: string): Houseplant | undefined {
  return houseplantsData.find(h => h.id === id);
}
