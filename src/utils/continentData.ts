export interface ContinentInfo {
  name: string;
  status: string;
  details: string[];
}

const CONTINENTS: { [key: string]: ContinentInfo } = {
  "North America": {
    name: "NORTH AMERICA",
    status: "ONLINE",
    details: [
      "Population: ~592 Million",
      "Major Nodes: NYC, SF, TOR",
      "Network Density: ULTRA HIGH",
      "Firewall Status: ACTIVE"
    ]
  },
  "South America": {
    name: "SOUTH AMERICA",
    status: "STABLE",
    details: [
      "Population: ~430 Million",
      "Major Nodes: SP, BA, BOG",
      "Network Density: HIGH",
      "Resource Extraction: ONGOING"
    ]
  },
  "Europe": {
    name: "EUROPE",
    status: "SECURE",
    details: [
      "Population: ~746 Million",
      "Major Nodes: LON, BER, PAR",
      "Network Density: ULTRA HIGH",
      "Data Privacy: ENFORCED"
    ]
  },
  "Africa": {
    name: "AFRICA",
    status: "DEVELOPING",
    details: [
      "Population: ~1.3 Billion",
      "Major Nodes: LAG, CAI, JNB",
      "Network Density: GROWING",
      "Infrastructure: EXPANDING"
    ]
  },
  "Asia": {
    name: "ASIA",
    status: "HEAVILY MONITORED",
    details: [
      "Population: ~4.6 Billion",
      "Major Nodes: TYO, SHA, SIN",
      "Network Density: EXTREME",
      "Cyber Defense: MAXIMIZED"
    ]
  },
  "Oceania": {
    name: "OCEANIA",
    status: "ISOLATED",
    details: [
      "Population: ~43 Million",
      "Major Nodes: SYD, MEL, AKL",
      "Network Density: MODERATE",
      "Link Status: SUBMARINE"
    ]
  },
  "Antarctica": {
    name: "ANTARCTICA",
    status: "RESTRICTED",
    details: [
      "Population: < 5000 (Seasonal)",
      "Major Nodes: MCMURDO",
      "Network Density: LOW",
      "Research Data: CLASSIFIED"
    ]
  }
};

export function getContinentFromCoords(lat: number, lon: number): ContinentInfo | null {
  // Simple bounding box approximation
  // This is not perfect but sufficient for a demo
  
  if (lat < -60) return CONTINENTS["Antarctica"];
  
  if (lat > 15 && lon > -170 && lon < -50) return CONTINENTS["North America"];
  if (lat <= 15 && lat > -60 && lon > -90 && lon < -30) return CONTINENTS["South America"];
  
  if (lat > 35 && lon > -10 && lon < 40) return CONTINENTS["Europe"];
  if (lat <= 35 && lat > -35 && lon > -20 && lon < 55) return CONTINENTS["Africa"];
  
  if (lat > 10 && lon > 40 && lon < 180) return CONTINENTS["Asia"];
  if (lat <= 10 && lat > -50 && lon > 100 && lon < 180) return CONTINENTS["Oceania"];
  
  // Fallback for areas not covered or oceans
  return null;
}
