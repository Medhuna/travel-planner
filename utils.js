// Canonical data
const CANONICAL = {
  countries: ["India", "United States", "New Zealand"],
  states: ["Maharashtra", "Gujarat", "Tamil Nadu"],
  cities: ["Mumbai", "Ahmedabad", "Chennai"]
};

// Fuzzy match helper
function levenshtein(a, b) {
  const matrix = Array.from({ length: b.length + 1 }, (_, i) => [i]);
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b[i - 1].toLowerCase() === a[j - 1].toLowerCase()) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }
  return matrix[b.length][a.length];
}

function identifyPlaces(sentence) {
  const words = sentence.split(/[\s,?]+/).filter(Boolean);
  const matches = [];

  for (const token of words) {
    let bestMatch = null;
    let bestDist = Infinity;
    let table = null;

    for (const country of CANONICAL.countries) {
      const dist = levenshtein(token, country);
      if (dist < bestDist && dist <= 3) {
        bestDist = dist;
        bestMatch = country;
        table = "Country";
      }
    }
    for (const state of CANONICAL.states) {
      const dist = levenshtein(token, state);
      if (dist < bestDist && dist <= 3) {
        bestDist = dist;
        bestMatch = state;
        table = "State";
      }
    }
    for (const city of CANONICAL.cities) {
      const dist = levenshtein(token, city);
      if (dist < bestDist && dist <= 3) {
        bestDist = dist;
        bestMatch = city;
        table = "City";
      }
    }

    if (bestMatch) {
      matches.push({ token, canonical: bestMatch, table });
    }
  }
  return matches;
}

async function geocodePlace(q) {
  const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(q)}&limit=1&email=youremail@example.com`;
  const res = await fetch(url);
  if (!res.ok) {
    console.error("Geocoding error:", res.status);
    return null;
  }
  const data = await res.json();
  if (data.length > 0) {
    return { lat: parseFloat(data[0].lat), lon: parseFloat(data[0].lon) };
  }
  return null;
}
