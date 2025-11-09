export const apartments = [
  {
    id: "krakow1",
    name: "Royal Apartment",
    location: "ul. Borelowskiego-Lelewela 14, Kraków",
    coordinates: [50.0565, 19.9450] as [number, number],
    color: "#EF4444", // red
    nearestAttractions: ["rynek-glowny", "wawel", "kazimierz"] // Slugs of nearest attractions
  },
  {
    id: "krakow2",
    name: "Modern Loft",
    location: "ul. Bogusławskiego 10, Kraków",
    coordinates: [50.0647, 19.9350] as [number, number],
    color: "#10B981", // green
    nearestAttractions: ["rynek-glowny", "kazimierz"]
  },
  {
    id: "wieliczka",
    name: "Garden Residence",
    location: "Janowice 47, k. Wieliczki",
    coordinates: [49.9750, 20.0800] as [number, number],
    color: "#8B5CF6", // purple
    nearestAttractions: ["kopalnia-soli"]
  },
];
