export function calculateSeverity(row) {
  return Math.round(
    2  * (parseFloat(row.number_of_people)  || 0)
  + 6  * (parseFloat(row.injury_severity)   || 0)
  + 4  * (parseFloat(row.water_level)       || 0)
  + 10 * (parseFloat(row.medical_emergency) || 0)
  + 5  * (parseFloat(row.elderly_present)   || 0)
  + 5  * (parseFloat(row.children_present)  || 0)
  + 4  * (parseFloat(row.food_shortage)     || 0)
  + 1  * (parseFloat(row.hours_waiting)     || 0)
  );
}

export function getSeverityLabel(score) {
  if (score >= 100) return "CRITICAL";
  if (score >= 60)  return "HIGH";
  if (score >= 30)  return "MEDIUM";
  return "LOW";
}

export function getSeverityColor(score) {
  if (score >= 100) return "#e63946";
  if (score >= 60)  return "#f77f00";
  if (score >= 30)  return "#fcbf49";
  return "#2dc653";
}

export const REQUIRED_COLUMNS = [
  "location", "number_of_people", "injury_severity",
  "water_level", "elderly_present", "children_present",
  "medical_emergency", "food_shortage", "hours_waiting"
];

export const LOCATIONS = [
  "Riverside District", "North Bridge Zone", "Central Park",
  "Harbor View", "East Village", "Sunset Hills",
  "Downtown Core", "Lakeshore Drive", "Market Street",
  "Green Valley", "Old Town", "Westside Flats",
  "Hilltop Shelter", "Canal Road", "Port Area"
];

export function generateSimulatedCall() {
  const row = {
    location:          LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)],
    number_of_people:  Math.floor(Math.random() * 115) + 5,
    injury_severity:   Math.floor(Math.random() * 5) + 1,
    water_level:       +(Math.random() * 4.5 + 0.5).toFixed(1),
    elderly_present:   Math.random() > 0.5 ? 1 : 0,
    children_present:  Math.random() > 0.5 ? 1 : 0,
    medical_emergency: Math.random() > 0.5 ? 1 : 0,
    food_shortage:     Math.random() > 0.5 ? 1 : 0,
    hours_waiting:     Math.floor(Math.random() * 29) + 1,
  };
  row.severity_score = calculateSeverity(row);
  return row;
}
