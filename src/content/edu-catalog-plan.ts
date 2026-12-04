// The discipline catalog (/disciplines), structure only: fields of education (shown as faculties),
// directions with their ISCED codes, groups of educational programmes (shown as specialties) and
// the key disciplines of each; the names are in edu-catalog.ts and its translations.
//
// Codes are official: fields and directions from the classifier (order of the Minister of
// Education and Science No. 569 of 13.10.2018, adilet V1800017565), groups from the ЕСУВО registry
// of educational programmes (epvo.kz, 137 bachelor groups). A group's direction follows the order on
// the 2025 state educational order (No. 309 of 13.06.2025, adilet G25HN000309) and, for the groups
// it leaves out, the direction of their programmes in the registry.
//
// The plan of a specialty follows the ГОСО (order No. 2 of 20.07.2022, adilet V2200028916): general
// education (ООД) 56 credits, basic and major disciplines (БД, ПД) with practices at least 176, the
// final attestation at least 8 — 240 in all. ООД is the same for everyone; the basic and major
// disciplines here are the key ones of a typical programme, a sample rather than an approved plan.
// Sources and decisions: docs/research/2026-12-discipline-catalog.md.
import type { EduDisciplineId } from "./edu-catalog";
import type { EngComponent, EngCycle } from "./engineering-plan";

export const eduAreaCodes = [
  "6B01",
  "6B02",
  "6B03",
  "6B04",
  "6B05",
  "6B06",
  "6B07",
  "6B08",
  "6B09",
  "6B10",
  "6B11",
  "6B12",
] as const;
export type EduAreaCode = (typeof eduAreaCodes)[number];

type Ids = readonly EduDisciplineId[];

type Direction = {
  code: string;
  // ISCED-F 2013 code, as the classifier gives it.
  isced: string;
  // Basic disciplines shared by every group of the direction.
  base?: Ids;
};

// Only the directions that have groups in the registry; the field is the first four characters.
export const eduDirections = [
  { code: "6B011", isced: "0111" },
  { code: "6B012", isced: "0112" },
  { code: "6B013", isced: "0113" },
  { code: "6B014", isced: "0114" },
  { code: "6B015", isced: "0114" },
  { code: "6B016", isced: "0114" },
  { code: "6B017", isced: "0114" },
  { code: "6B018", isced: "0114" },
  { code: "6B019", isced: "0113" },
  { code: "6B020", isced: "0114" },
  { code: "6B021", isced: "0210", base: ["art-hist"] },
  { code: "6B022", isced: "0220" },
  { code: "6B023", isced: "0230" },
  { code: "6B031", isced: "0310", base: ["social-research"] },
  { code: "6B032", isced: "0320" },
  { code: "6B041", isced: "0410", base: ["econ-theory", "accounting", "statistics"] },
  { code: "6B042", isced: "0420" },
  { code: "6B051", isced: "0510" },
  { code: "6B052", isced: "0520" },
  { code: "6B053", isced: "0530" },
  { code: "6B054", isced: "0540" },
  { code: "6B061", isced: "0610", base: ["programming", "discrete"] },
  { code: "6B062", isced: "0714" },
  { code: "6B063", isced: "0612" },
  { code: "6B071", isced: "0710", base: ["higher-math", "physics", "eng-graphics"] },
  { code: "6B072", isced: "0720", base: ["higher-math", "physics"] },
  { code: "6B073", isced: "0730", base: ["higher-math", "eng-graphics"] },
  { code: "6B075", isced: "0788" },
  { code: "6B081", isced: "0812" },
  { code: "6B082", isced: "0811" },
  { code: "6B083", isced: "0821" },
  { code: "6B084", isced: "0811" },
  { code: "6B085", isced: "0731" },
  { code: "6B086", isced: "0522" },
  { code: "6B087", isced: "0710" },
  { code: "6B091", isced: "0841" },
  { code: "6B101", isced: "0910", base: ["human-anat", "physiology"] },
  { code: "6B111", isced: "1010" },
  { code: "6B112", isced: "1020" },
  { code: "6B113", isced: "1040" },
  { code: "6B114", isced: "0920" },
  { code: "6B115", isced: "1014" },
  { code: "6B123", isced: "1032" },
] as const satisfies readonly Direction[];
export type EduDirectionCode = (typeof eduDirections)[number]["code"];

export type EduGroup<Code extends string = string> = {
  code: Code;
  dir: EduDirectionCode;
  // The group's own basic (БД) and major (ПД) disciplines, after the shared ones.
  bd: Ids;
  pd: Ids;
  // Integrated medical education: longer than four years, by the ГОСО of the Ministry of
  // Health (order No. ҚР ДСМ-63 of 04.07.2022, adilet V2200028716).
  integrated?: true;
};

const g = <Code extends string>(
  code: Code,
  dir: EduDirectionCode,
  bd: Ids,
  pd: Ids,
  integrated?: true,
): EduGroup<Code> => (integrated ? { code, dir, bd, pd, integrated } : { code, dir, bd, pd });

// In the order of directions; within a direction by code.
export const eduGroups = [
  // 6B01 Pedagogy
  g("B001", "6B011", ["gen-psy", "ped-hist"], ["ped-psy", "counsel", "psydiag"]),
  g("B002", "6B012", ["preschool-ped", "child-psy"], ["speech-dev", "math-preschool", "play"]),
  g("B003", "6B013", ["primary-ped", "child-lit"], ["m-primary-math", "m-literacy", "m-nature"]),
  g("B004", "6B014", ["mil-basics", "anat-phys"], ["m-nvp", "tactics", "civil-def"]),
  g("B005", "6B014", ["anat-phys", "pe-theory"], ["athletics", "sport-games", "gymnastics"]),
  g("B006", "6B014", ["solfege", "music-hist"], ["m-music", "choir", "instrument"]),
  g(
    "B007",
    "6B014",
    ["drawing-geom", "draw-paint"],
    ["m-art-labor", "decor-applied", "materials-work"],
  ),
  g("B008", "6B014", ["state-law", "econ-theory"], ["m-law", "m-econ", "fin-literacy"]),
  g("B009", "6B015", ["calculus", "algebra"], ["geometry", "m-math", "olymp-math"]),
  g(
    "B010",
    "6B015",
    ["gen-physics", "calculus"],
    ["theor-physics", "m-physics", "school-phys-exp"],
  ),
  g("B011", "6B015", ["programming", "discrete"], ["databases", "m-cs", "school-robotics"]),
  g("B012", "6B015", ["inorg-chem", "org-chem"], ["anal-chem", "m-chem", "school-chem-exp"]),
  g("B013", "6B015", ["botany", "zoology"], ["genetics", "ecology", "m-bio"]),
  g("B014", "6B015", ["phys-geo", "topo-carto"], ["socio-econ-geo", "geo-kz", "m-geo"]),
  g("B015", "6B016", ["world-hist", "kz-hist-full"], ["m-hist", "local-hist", "m-social"]),
  g(
    "B016",
    "6B017",
    ["linguistics-intro", "kaz-modern"],
    ["kaz-lit-hist", "m-kaz-lang", "m-kaz-lit"],
  ),
  g(
    "B017",
    "6B017",
    ["linguistics-intro", "rus-modern"],
    ["rus-lit-hist", "m-rus-lang", "m-rus-lit"],
  ),
  g(
    "B018",
    "6B017",
    ["practical-foreign", "linguistics-intro"],
    ["grammar-lexicology", "m-foreign", "country-studies"],
  ),
  g("B019", "6B018", ["social-ped", "social-psy"], ["social-ped-tech", "family-work", "deviance"]),
  g(
    "B020",
    "6B019",
    ["special-ped-basics", "sensory-anat"],
    ["speech-therapy", "oligophreno", "deaf-blind-ped"],
  ),
  g("B120", "6B020", ["prof-ped", "industry-basics"], ["m-prof", "mentoring", "vet-programs"]),

  // 6B02 Arts and humanities
  g("B021", "6B021", ["solfege", "harmony"], ["solo-performance", "ensemble", "accompaniment"]),
  g("B022", "6B021", ["solfege", "harmony"], ["kaz-music-hist", "music-forms", "music-critique"]),
  g(
    "B023",
    "6B021",
    ["directing-basics", "culture-mgmt"],
    ["art-producing", "events", "art-marketing"],
  ),
  g(
    "B024",
    "6B021",
    ["art-studies-intro", "aesthetics"],
    ["kz-art-hist", "exhibition", "art-critique"],
  ),
  g("B025", "6B021", ["solfege", "harmony"], ["conducting", "score-reading", "orchestration"]),
  g("B026", "6B021", ["solfege", "harmony"], ["composition", "polyphony", "orchestration"]),
  g("B027", "6B021", ["acting", "stage-speech"], ["stage-movement", "theatre-hist", "role-work"]),
  g(
    "B028",
    "6B021",
    ["classical-dance", "folk-dance"],
    ["kaz-dance", "modern-dance", "dance-composition"],
  ),
  g("B029", "6B021", ["av-basics", "sound-eng"], ["editing", "camera-work", "media-producing"]),
  g(
    "B030",
    "6B021",
    ["academic-drawing", "painting"],
    ["art-composition", "sculpture", "plastic-anat"],
  ),
  g(
    "B031",
    "6B021",
    ["academic-drawing", "color-composition"],
    ["graphic-design", "env-design", "cad-design"],
  ),
  g("B099", "6B021", ["solfege", "harmony"], ["special-instrument", "ensemble", "orchestra-class"]),
  g("B100", "6B021", ["solfege", "harmony"], ["solo-singing", "opera-class", "chamber-singing"]),
  g(
    "B101",
    "6B021",
    ["solfege", "kaz-music-hist"],
    ["trad-instrument", "trad-singing", "kaz-folklore"],
  ),
  g("B102", "6B021", ["solfege", "harmony"], ["pop-vocal", "jazz-improv", "pop-stagecraft"]),
  g(
    "B103",
    "6B021",
    ["directing-basics", "screenwriting"],
    ["film-directing", "tv-directing", "editing"],
  ),
  g(
    "B104",
    "6B021",
    ["directing-basics", "acting"],
    ["stage-directing", "circus-directing", "scenography-basics"],
  ),
  g("B105", "6B021", ["storyboard", "screenwriting"], ["anim-2d", "anim-3d", "anim-directing"]),
  g(
    "B106",
    "6B021",
    ["color-composition", "lighting"],
    ["camera-work", "photo", "image-processing"],
  ),
  g(
    "B107",
    "6B021",
    ["color-composition", "creative-coding"],
    ["interactive-media", "cg-3d", "digital-sound"],
  ),
  g(
    "B108",
    "6B021",
    ["academic-drawing", "painting"],
    ["scenography-basics", "costume", "stage-models"],
  ),
  g(
    "B109",
    "6B021",
    ["academic-drawing", "color-composition"],
    ["kaz-decor", "ceramics", "art-textile"],
  ),
  g(
    "B110",
    "6B021",
    ["academic-drawing", "costume-hist"],
    ["fashion-design", "garment-construction", "fashion-marketing"],
  ),
  g("B032", "6B022", ["phil-hist", "logic"], ["ethics", "epistemology", "kaz-phil"]),
  g(
    "B033",
    "6B022",
    ["religious-studies", "religions-hist"],
    ["islam-studies", "state-religion", "extremism-prevention"],
  ),
  g("B034", "6B022", ["world-hist", "sources-hist"], ["kz-hist-full", "modern-hist", "local-hist"]),
  g(
    "B035",
    "6B022",
    ["turkology-intro", "old-turkic"],
    ["turkic-grammar", "turkic-hist", "turkish"],
  ),
  g(
    "B134",
    "6B022",
    ["archaeology-basics", "ethnology"],
    ["kz-archaeology", "field-archaeology", "kaz-ethnography"],
  ),
  g(
    "B135",
    "6B022",
    ["oriental-lang", "east-hist"],
    ["oriental-lang-practice", "asia-politics", "east-culture"],
  ),
  g(
    "B234",
    "6B022",
    ["museology", "archaeology-basics"],
    ["museum-storage", "heritage", "excursions"],
  ),
  g(
    "B036",
    "6B023",
    ["practical-foreign", "translation-theory"],
    ["written-transl", "oral-transl", "machine-transl"],
  ),
  g("B037", "6B023", ["linguistics-intro", "lit-intro"], ["lit-theory", "world-lit", "stylistics"]),

  // 6B03 Social sciences, journalism and information
  g(
    "B038",
    "6B031",
    ["gen-sociology", "sociology-hist"],
    ["soc-data", "public-opinion", "stratification"],
  ),
  g(
    "B039",
    "6B031",
    ["culture-theory", "world-culture"],
    ["kz-culture", "intercultural", "culture-policy"],
  ),
  g(
    "B040",
    "6B031",
    ["political-theory", "political-thought"],
    ["kz-political-system", "comparative-politics", "political-analysis"],
  ),
  g("B041", "6B031", ["gen-psy", "exp-psy"], ["clinical-psy", "social-psy", "counsel"]),
  g("B140", "6B031", ["ir-theory", "ir-hist"], ["diplomacy", "kz-foreign-policy", "intl-law"]),
  g(
    "B141",
    "6B031",
    ["world-economy", "econ-theory"],
    ["intl-trade", "intl-finance", "foreign-trade"],
  ),
  g(
    "B042",
    "6B032",
    ["journalism-basics", "media-law"],
    ["news-journalism", "multimedia-journalism", "fact-checking"],
  ),
  g(
    "B043",
    "6B032",
    ["library-science", "document-science"],
    ["digital-libraries", "archive-science", "info-retrieval"],
  ),
  g(
    "B142",
    "6B032",
    ["pr-basics", "mass-comm"],
    ["media-relations", "corporate-comm", "crisis-comm"],
  ),

  // 6B04 Business, management and law
  g(
    "B044",
    "6B041",
    ["mgmt-basics", "org-behavior"],
    ["strategic-mgmt", "project-mgmt", "hr-mgmt"],
  ),
  g("B045", "6B041", ["fin-accounting", "taxes"], ["audit", "tax-admin", "ifrs"]),
  g("B046", "6B041", ["finance", "money-banking"], ["corp-finance", "banking", "insurance"]),
  g(
    "B047",
    "6B041",
    ["marketing", "consumer-behavior"],
    ["digital-marketing", "advertising", "market-research"],
  ),
  g("B048", "6B041", ["labor-econ", "hr-mgmt"], ["labor-law", "motivation", "career"]),
  g(
    "B145",
    "6B041",
    ["public-finance", "budget-system"],
    ["state-audit", "performance-audit", "budget-accounting"],
  ),
  g(
    "B049",
    "6B042",
    ["state-law", "constitutional-law"],
    ["civil-law", "criminal-law", "admin-law"],
  ),

  // 6B05 Natural sciences, mathematics and statistics
  g("B050", "6B051", ["botany", "zoology"], ["genetics", "microbiology", "biotech"]),
  g("B051", "6B052", ["ecology", "env-chem"], ["env-protection", "env-monitoring", "eia"]),
  g("B052", "6B052", ["gen-geology", "geomorphology"], ["hydrology", "meteorology", "gis"]),
  g("B053", "6B053", ["inorg-chem", "org-chem"], ["anal-chem", "phys-chem", "polymer-chem"]),
  g("B054", "6B053", ["gen-physics", "calculus"], ["theor-physics", "condensed", "nuclear"]),
  g("B055", "6B054", ["calculus", "lin-alg"], ["diff-eq", "prob-stats", "numerical"]),
  g("B056", "6B054", ["calculus", "theor-mech"], ["continuum", "elasticity", "fluid-mech"]),

  // 6B06 Information and communication technologies
  g("B057", "6B061", ["algorithms", "databases"], ["web-dev", "networks", "ml"]),
  g("B157", "6B061", ["calculus", "numerical"], ["math-modeling", "optimization", "parallel"]),
  g(
    "B059",
    "6B062",
    ["circuits", "telecom-theory"],
    ["telecom-networks", "mobile-comm", "optical-comm"],
  ),
  g("B058", "6B063", ["networks", "os"], ["crypto-protect", "net-security", "incident"]),
  g(
    "B158",
    "6B063",
    ["algebra", "discrete"],
    ["crypto-protocols", "cryptanalysis", "crypto-protect"],
  ),

  // 6B07 Engineering, manufacturing and construction
  g(
    "B060",
    "6B071",
    ["inorg-chem", "chem-processes"],
    ["org-chem-tech", "inorg-chem-tech", "reactors"],
  ),
  g(
    "B061",
    "6B071",
    ["materials", "phys-chem"],
    ["construction-materials-tech", "nano", "materials-research"],
  ),
  g("B062", "6B071", ["electro-theory", "el-machines"], ["power-plants", "power-supply", "relay"]),
  g("B063", "6B071", ["electro-theory", "electronics"], ["control-theory", "plc", "robotics"]),
  g(
    "B064",
    "6B071",
    ["theor-mech", "strength"],
    ["machine-parts", "machine-tech", "machine-tools"],
  ),
  g(
    "B065",
    "6B071",
    ["theor-mech", "strength"],
    ["vehicle-design", "vehicle-operation", "vehicle-diag"],
  ),
  g(
    "B066",
    "6B071",
    ["theor-mech", "ship-theory"],
    ["navigation", "ship-power", "maritime-safety"],
  ),
  g(
    "B067",
    "6B071",
    ["aerodynamics", "aircraft-design"],
    ["aircraft-maintenance", "aero-engines", "avionics"],
  ),
  g("B161", "6B071", ["materials", "condensed"], ["composites", "additive", "nano"]),
  g(
    "B162",
    "6B071",
    ["thermodynamics", "heat-transfer"],
    ["thermal-plants", "boilers", "energy-saving"],
  ),
  g("B164", "6B071", ["electronics", "metrology"], ["sensors", "microprocessors", "device-design"]),
  g(
    "B165",
    "6B071",
    ["hydraulics", "strength"],
    ["pipeline-construction", "pipeline-operation", "pump-stations"],
  ),
  g("B166", "6B071", ["struct-mech", "eng-geology"], ["bridges", "tunnels", "building-structures"]),
  g(
    "B167",
    "6B071",
    ["aerodynamics", "aviation-meteo"],
    ["air-navigation", "flight-operation", "human-factor"],
  ),
  g(
    "B265",
    "6B071",
    ["railway-track", "rolling-stock"],
    ["train-traffic", "rail-automation", "rolling-stock-repair"],
  ),
  g("B068", "6B072", ["food-chem", "microbiology"], ["food-tech", "food-safety", "food-equipment"]),
  g("B069", "6B072", ["materials", "inorg-chem"], ["glass-ceramics", "polymers", "wood-paper"]),
  g(
    "B070",
    "6B072",
    ["textile-materials", "color-composition"],
    ["garment-tech", "garment-construction", "leather-tech"],
  ),
  g(
    "B071",
    "6B072",
    ["gen-geology", "mining-basics"],
    ["open-mining", "underground-mining", "mineral-processing"],
  ),
  g("B072", "6B072", ["org-chem", "pharm-chem"], ["dosage-forms", "gmp", "pharm-equipment"]),
  g("B171", "6B072", ["phys-chem", "metallurgy-theory"], ["ferrous", "nonferrous", "furnaces"]),
  g("B172", "6B072", ["materials", "forming-theory"], ["rolling", "forging", "forming-equipment"]),
  g(
    "B271",
    "6B072",
    ["gen-geology", "hydraulics"],
    ["drilling", "field-development", "oil-gas-prep"],
  ),
  g("B073", "6B073", ["arch-design", "arch-hist"], ["arch-structures", "landscape", "bim"]),
  g(
    "B074",
    "6B073",
    ["struct-mech", "building-materials"],
    ["concrete-structures", "construction-tech", "foundations"],
  ),
  g("B075", "6B073", ["geodesy", "land-law"], ["land-cadastre", "land-planning", "gis"]),
  g(
    "B126",
    "6B073",
    ["struct-mech", "eng-geology"],
    ["road-design", "road-construction", "railway-track"],
  ),
  g(
    "B173",
    "6B073",
    ["hydraulics", "soil-science"],
    ["land-reclamation", "irrigation", "hydro-structures"],
  ),
  g("B174", "6B073", ["geodesy", "cartography"], ["higher-geodesy", "photogrammetry", "gnss"]),
  g("B175", "6B073", ["hydraulics", "water-chem"], ["water-supply", "sewerage", "pump-stations"]),
  g(
    "B176",
    "6B073",
    ["hydraulics", "eng-geology"],
    ["hydro-structures", "hydropower", "water-mgmt"],
  ),
  g("B076", "6B075", ["metrology", "measurements"], ["qms", "certification", "measuring-means"]),

  // 6B08 Agriculture and bioresources
  g(
    "B077",
    "6B081",
    ["soil-science", "plant-physiology"],
    ["crop-tech", "plant-protection", "breeding-seeds"],
  ),
  g(
    "B078",
    "6B082",
    ["animal-anat", "genetics"],
    ["animal-feeding", "livestock-tech", "animal-breeding"],
  ),
  g(
    "B079",
    "6B083",
    ["botany", "forest-science"],
    ["forest-cultures", "forest-inventory", "forest-protection"],
  ),
  g("B179", "6B083", ["zoology", "ecology"], ["game-biology", "hunting", "fur-farming"]),
  g("B080", "6B084", ["ichthyology", "hydrobiology"], ["aquaculture", "fishing", "fish-farming"]),
  g(
    "B081",
    "6B085",
    ["geodesy", "land-law"],
    ["land-planning", "land-cadastre", "land-monitoring"],
  ),
  g("B082", "6B086", ["hydrology", "hydraulics"], ["water-use", "hydro-structures", "agri-water"]),
  g("B183", "6B087", ["theor-mech", "strength"], ["tractors", "agri-machines", "machine-service"]),

  // 6B09 Veterinary medicine
  g(
    "B083",
    "6B091",
    ["animal-anat", "vet-micro"],
    ["internal-animal", "epizootology", "vet-expertise"],
  ),

  // 6B10 Healthcare
  g(
    "B084",
    "6B101",
    ["nursing-basics", "pharmacology"],
    ["nursing-care", "nursing-phc", "nursing-mgmt"],
  ),
  g(
    "B085",
    "6B101",
    ["pharm-chem", "pharmacognosy"],
    ["dosage-forms", "pharmacology", "pharmacy-org"],
  ),
  g(
    "B086",
    "6B101",
    ["histology", "biochem"],
    ["pathophysiology", "internal-med", "surgery"],
    true,
  ),
  g(
    "B087",
    "6B101",
    ["biochem", "dental-materials"],
    ["dental-therapy", "dental-surgery", "prosthodontics"],
    true,
  ),
  g(
    "B088",
    "6B101",
    ["histology", "biochem"],
    ["child-propaedeutics", "pediatric-diseases", "neonatology"],
    true,
  ),
  g(
    "B089",
    "6B101",
    ["biostatistics", "epidemiology"],
    ["public-health", "health-mgmt", "health-promotion"],
  ),

  // 6B11 Services
  g(
    "B091",
    "6B111",
    ["tourism-intro", "tourism-geo"],
    ["tour-operating", "excursions", "tourism-marketing"],
  ),
  g("B092", "6B111", ["socio-cultural", "leisure-psy"], ["events", "recreation", "event-mgmt"]),
  g(
    "B093",
    "6B111",
    ["hospitality-intro", "food-hygiene"],
    ["hotel-service", "restaurant-service", "hospitality-mgmt"],
  ),
  g(
    "B094",
    "6B112",
    ["microbiology", "epidemiology"],
    ["communal-hygiene", "occupational-hygiene", "sanitary-control"],
  ),
  g(
    "B095",
    "6B113",
    ["logistics", "transport-infra"],
    ["transport-org", "multimodal", "forwarding"],
  ),
  g(
    "B090",
    "6B114",
    ["social-work-theory", "social-policy"],
    ["social-work-tech", "family-work", "rehabilitation"],
  ),
  g("B098", "6B115", ["anat-phys", "pe-theory"], ["training-theory", "sports-med", "sport-mgmt"]),

  // 6B12 National security and military affairs
  g(
    "B096",
    "6B123",
    ["state-law", "criminal-law"],
    ["criminal-procedure", "criminalistics", "operative"],
  ),
  g(
    "B097",
    "6B123",
    ["physics", "combustion"],
    ["fire-tactics", "fire-prevention", "fire-equipment"],
  ),
] as const;

export type EduGroupCode = (typeof eduGroups)[number]["code"];

// Basic disciplines of every group of a field, before those of the direction.
export const eduAreaBase: Readonly<Partial<Record<EduAreaCode, Ids>>> = {
  "6B01": ["ped", "age-psy", "inclusive"],
};

// The practice of the sixth semester: teaching practice for teachers, clinical for medicine.
export const eduAreaPractice: Readonly<Partial<Record<EduAreaCode, EduDisciplineId>>> = {
  "6B01": "pr-ped",
  "6B10": "pr-clinic",
};

export type EduRow = {
  id: EduDisciplineId;
  cycle: EngCycle;
  component: EngComponent;
  credits: number;
  semesters: readonly number[];
};

// General education by the ГОСО (п. 4): the same 56 credits in every specialty, 51 of them the
// mandatory component and 5 the university's.
export const eduOod: readonly EduRow[] = [
  { id: "ood-hist", cycle: "ood", component: "ok", credits: 5, semesters: [1] },
  { id: "ood-lang", cycle: "ood", component: "ok", credits: 10, semesters: [1, 2] },
  { id: "ood-foreign", cycle: "ood", component: "ok", credits: 10, semesters: [1, 2] },
  { id: "ood-ict", cycle: "ood", component: "ok", credits: 5, semesters: [1] },
  { id: "ood-pe", cycle: "ood", component: "ok", credits: 8, semesters: [1, 2, 3, 4] },
  { id: "ood-socio", cycle: "ood", component: "ok", credits: 4, semesters: [2] },
  { id: "ood-phil", cycle: "ood", component: "ok", credits: 5, semesters: [3] },
  { id: "ood-polit", cycle: "ood", component: "ok", credits: 4, semesters: [4] },
  { id: "ood-vk", cycle: "ood", component: "vk", credits: 5, semesters: [4] },
];

// The structure of a bachelor's programme by the ГОСО: at least 240 credits.
export const eduStructure = { ood: 56, bdpd: 176, ia: 8, total: 240 } as const;

// A key discipline of the sample plan carries 5 credits; practices and the attestation their own.
export const EDU_CREDITS = 5;
