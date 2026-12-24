const places = {
  MainGate: [50, 280], ABlock: [60, 190], Library: [150, 170],
  Cafeteria: [210, 250], BBlock: [90, 90], CBlock: [200, 50],
  DBlock: [320, 70], Auditorium: [250, 150], GBlock: [320, 250],
  HBlock: [420, 220], Hostel: [460, 100]
};
const roads = [
  ["MainGate","ABlock"], ["ABlock","Library"], ["Library","Cafeteria"],
  ["ABlock","BBlock"], ["BBlock","CBlock"], ["CBlock","DBlock"],
  ["Library","Auditorium"], ["Cafeteria","GBlock"], ["Auditorium","DBlock"],
  ["GBlock","HBlock"], ["DBlock","Hostel"], ["HBlock","Hostel"]
];

const from = document.getElementById("from");
const to = document.getElementById("to");

for (const name in places) {
  from.add(new Option(name, name));
  to.add(new Option(name, name));
}
from.value = "MainGate";
to.value = "Hostel";

function show() {
  const route = ROUTES[from.value + "|" + to.value];
  const path = route ? route.path : [];

  let svg = "";
  for (const [a, b] of roads) {
    const [x1, y1] = places[a], [x2, y2] = places[b];
    svg += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
  }
  svg += `<polyline points="${path.map(p => places[p].join(",")).join(" ")}"/>`;
  for (const name in places) {
    const [x, y] = places[name];
    svg += `<circle cx="${x}" cy="${y}" r="9"/><text x="${x}" y="${y - 16}">${name}</text>`;
  }
  document.getElementById("map").innerHTML = svg;

  // Walking speed is about 80 m per minute
  document.getElementById("summary").textContent = route
    ? `${route.distance} m · about ${Math.ceil(route.distance / 80)} min`
    : "Choose two different places";

  document.getElementById("steps").innerHTML = path.slice(1).map((place, i) =>
    `<li>Walk from ${path[i]} to ${place} (${ROUTES[path[i] + "|" + place].distance} m)</li>`
  ).join("");
}

from.onchange = to.onchange = show;
show();