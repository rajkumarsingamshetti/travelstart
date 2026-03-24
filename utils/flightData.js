export const domesticCities = [
  "Johannesburg",
  "Cape Town",
  "Durban"
];

export const internationalCities = [
  "Dubai",
  "hyderabad",
  "Bangkok"
];

export function getRandomRoute(list) {

  const from = list[Math.floor(Math.random() * list.length)];
  let to = list[Math.floor(Math.random() * list.length)];

  while (from === to) {
    to = list[Math.floor(Math.random() * list.length)];
  }

  return { from, to };
}