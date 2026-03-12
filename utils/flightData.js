export const domesticCities = [
  { city: "Johannesburg", code: "JNB" },
  { city: "Cape Town", code: "CPT" },
  { city: "Durban", code: "DUR" },
  { city: "Port Elizabeth", code: "PLZ" }
];

export const internationalCities = [
  { city: "London", code: "LON" },
  { city: "Dubai", code: "DXB" },
  { city: "Bangkok", code: "BKK" },
  { city: "New York", code: "NYC" }
];

export function getRandomCity(list) {
  return list[Math.floor(Math.random() * list.length)];
}

export function getRandomRoute(list) {

  let from = getRandomCity(list);
  let to = getRandomCity(list);

  while (from.city === to.city) {
    to = getRandomCity(list);
  }

  return { from, to };
}