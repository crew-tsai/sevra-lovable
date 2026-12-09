// The industries offered in the demo form. The values are stored in the
// `leads` table as written here (in English), so keep them in step with the
// list in the Sevra app (src/lib/industries.ts) — rename on screen through
// INDUSTRY_NAME_ES, never by changing a value.
export const INDUSTRY_GROUPS: Array<{ group: string; values: string[] }> = [
  { group: "Transportation", values: ["Airline", "Rail", "Bus/Coach", "Maritime/Ferry", "Ride-hailing", "Public Transit", "Freight/Logistics"] },
  { group: "Health", values: ["Healthcare"] },
  { group: "Finance", values: ["Financial Services", "Insurance"] },
  { group: "Consumer", values: ["Hospitality & Travel", "Retail & E-commerce", "Food & Beverage"] },
  { group: "Infrastructure", values: ["Energy & Utilities", "Telecommunications"] },
  { group: "Construction", values: ["Construction"] },
  { group: "Other", values: ["Technology", "Education", "Government & Public Sector", "Manufacturing", "Other"] },
];

const INDUSTRY_NAME_ES: Record<string, string> = {
  Airline: "Aerolínea",
  Rail: "Ferrocarril",
  "Bus/Coach": "Autobús/Autocar",
  "Maritime/Ferry": "Marítimo/Ferry",
  "Ride-hailing": "Transporte con conductor",
  "Public Transit": "Transporte público",
  "Freight/Logistics": "Carga/Logística",
  Healthcare: "Salud",
  "Financial Services": "Servicios financieros",
  Insurance: "Seguros",
  "Hospitality & Travel": "Hostelería y viajes",
  "Retail & E-commerce": "Comercio y e-commerce",
  "Food & Beverage": "Alimentación y bebidas",
  "Energy & Utilities": "Energía y suministros",
  Telecommunications: "Telecomunicaciones",
  Construction: "Construcción",
  Technology: "Tecnología",
  Education: "Educación",
  "Government & Public Sector": "Gobierno y sector público",
  Manufacturing: "Industria manufacturera",
  Other: "Otro",
};

export function industryLabel(value: string, lang: "en" | "es" = "en"): string {
  return lang === "es" ? INDUSTRY_NAME_ES[value] ?? value : value;
}
