// بيانات تجريبية (Mock) لحد ما يتم اعتماد Pinterest API
const mockPins = [
  { id: 1, title: "بين تجريبي 1", image: "https://picsum.photos/200/300?1" },
  { id: 2, title: "بين تجريبي 2", image: "https://picsum.photos/200/300?2" },
  { id: 3, title: "بين تجريبي 3", image: "https://picsum.photos/200/300?3" }
];

// طبقة الخدمة: هسه بترجّع بيانات Mock، وبعدين نبدّلها بـ Pinterest API الحقيقي
async function getPins() {
  return mockPins;
}

async function showPins() {
  const pins = await getPins();
  const container = document.getElementById("pins");
  container.innerHTML = pins
    .map(p => `<div><img src="${p.image}" width="150"><p>${p.title}</p></div>`)
    .join("");
}

showPins();
