const base = `${import.meta.env.BASE_URL}design-assets/sage-garden/images/`;

function image(name) {
  if (name === "logo") return `${base}logo.webp`;
  return `${base}${name}.webp`;
}

const announcementPhoto = image("captured-moment-11");

const galleryPhotos = [
  ["Laughing together on a blue bench", 964, 621],
  ["Ray adjusts Eve’s sunglasses beneath a tree", 1365, 2048],
  ["Eve and Ray laugh together in sunglasses", 1365, 2048],
  ["Walking hand in hand along the park path", 2048, 1365],
  ["Eve smiles over Ray’s shoulder", 2048, 1365],
  ["Choosing a snack at a street food stall", 2048, 1365],
  ["Sharing a laugh over snacks", 2048, 1365],
  ["Sharing a snack on an orange bench", 2048, 1365],
  ["A kiss behind a bouquet of red flowers", 2048, 1365],
  ["Sitting back to back on the park path", 2048, 1365],
  ["Smiling side by side beneath a tree", 2048, 1365],
  ["Holding hands by the waterfront", 892, 795],
  ["Eve leans on Ray’s shoulder by the water", 2048, 1365],
].map(([alt, width, height], index) => ({
  src: image(`captured-moment-${String(index + 1).padStart(2, "0")}`),
  alt,
  width,
  height,
}));

const entourageGroups = [
  { title: "Officiating Priests", people: ["Rev. Fr. Mateo Salcedo"] },
  {
    title: "Parents",
    people: [
      "Elena and Tomas Reyes",
      "Margaret and Daniel Hart",
    ],
  },
  { title: "Maid of Honor", people: ["Mila Navarro"] },
  { title: "Best Man", people: ["Theo Villanueva"] },
  {
    title: "Bridal Party",
    people: ["Isla Bennett", "Clara Santos", "Nina Flores", "Sophie Cruz"],
  },
  {
    title: "Groomsmen",
    people: ["Lucas Romero", "Ethan Lim", "Noah Garcia", "Adrian Cole"],
  },
  {
    title: "Secondary Sponsors",
    people: [
      "Veil · Olivia and Marco Santos",
      "Cord · Grace and Daniel Cruz",
      "Candle · Elena and Rafael Flores",
    ],
  },
  {
    title: "Bearers",
    people: [
      "Ring Bearer · Luca Reyes",
      "Bible Bearer · Amara Hart",
      "Coin Bearer · Mateo Cruz",
    ],
  },
  { title: "Flower Girls", people: ["Pia Navarro", "Lena Bennett"] },
  {
    title: "Principal Sponsors",
    people: [
      "Sofia and Gabriel Martin",
      "Isabel and Henry Clarke",
      "Camille and Joseph Rivera",
      "Lucia and Andrew Brooks",
      "Adeline and Peter Flores",
      "Maya and Sebastian Cole",
      "Clara and Benjamin Santos",
      "Elise and Nathaniel Cruz",
    ],
  },
];

export { announcementPhoto, entourageGroups, galleryPhotos, image };
