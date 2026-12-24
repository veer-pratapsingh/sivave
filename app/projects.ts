export type Lang = "de" | "en";

type Project = {
  title: string;
  image: string;
  url: string;
  /** Layout in the featured grid; projects without one go in the list below it. */
  size?: string;
  type: Record<Lang, string>;
  description: Record<Lang, string>;
};

// The six featured projects each come from a different industry.
export const projects: Project[] = [
  {
    title: "Hotel ElbRivera",
    image: "hotel-elbrivera",
    url: "https://www.hotel-elbrivera.de/",
    size: "is-wide",
    type: { de: "Hotellerie", en: "Hospitality" },
    description: {
      de: "Übernachtung, Restaurant, Wellness und Events an der Elbe, vereint in einer klaren Website, die zur Buchung führt.",
      en: "Riverside stays, wellness, food and events brought together in one clear guest journey that leads to a booking.",
    },
  },
  {
    title: "Hormone Nutrition Clinic",
    image: "hormone-nutrition",
    url: "https://www.hormonenutritionclinic.com/",
    size: "is-tall",
    type: { de: "Gesundheit", en: "Healthcare" },
    description: {
      de: "Eine einladende Website, die klinische Ernährungsberatung menschlich und verständlich macht.",
      en: "A welcoming care website that makes clinical nutrition feel human and approachable.",
    },
  },
  {
    title: "CrickRoo",
    image: "crickroo",
    url: "https://www.crickroo.com/",
    size: "is-short",
    type: { de: "Sporttechnologie", en: "Sports technology" },
    description: {
      de: "Eine Produktseite für datengestütztes Cricket-Training, die Leistung greifbar macht.",
      en: "A product site for cricket training intelligence that makes performance easy to picture.",
    },
  },
  {
    title: "Ambur Cold Chain",
    image: "ambur",
    url: "https://ambur.co.in/",
    size: "is-wide is-flipped",
    type: { de: "Logistik", en: "Logistics" },
    description: {
      de: "Ein B2B-Auftritt für einen Kühlkettenbetrieb, vom Obstgarten bis zum kontrollierten Lager.",
      en: "A trade website for a cold-chain operation, from orchard to controlled storage.",
    },
  },
  {
    title: "Synterra Tech Labs",
    image: "synterra",
    url: "https://synterra-technologies.vercel.app/",
    size: "is-short",
    type: { de: "Software", en: "Software" },
    description: {
      de: "Auftritt und Website für ein Softwarestudio, das Web-, Mobile-, KI- und Cloud-Produkte baut.",
      en: "An identity and website for a software studio building web, mobile, AI and cloud products.",
    },
  },
  {
    title: "Langbar Berlin, Night Edit",
    image: "langbar-berlin-night",
    url: "https://langbar-berlin-concept-2.vercel.app/",
    size: "is-tall",
    type: { de: "Gastronomie", en: "Food and drink" },
    description: {
      de: "Ein atmosphärischer Auftritt für eine Berliner Bar, vom ersten Eindruck bis zur Reservierung.",
      en: "An atmospheric site for a Berlin bar that runs from first impression to reservation.",
    },
  },
  {
    title: "Tripund Technologies",
    image: "tripund",
    url: "https://tripundtechnologies.in/",
    type: { de: "Digitalagentur", en: "Digital product agency" },
    description: {
      de: "Eine Agenturseite, die ein Team für den gesamten Weg eines digitalen Produkts vorstellt.",
      en: "An agency website that presents one team for the whole life of a digital product.",
    },
  },
  {
    title: "AFS National AI Hackathon",
    image: "afs-national-ai-hackathon",
    url: "https://afsnationalaihackathon.vercel.app/",
    type: { de: "KI-Hackathon", en: "AI hackathon" },
    description: {
      de: "Eine Zugangsplattform mit einem klaren Einstieg für Teams und eingeladene Jurymitglieder.",
      en: "An access platform with one clear way in for teams and invited reviewers.",
    },
  },
  {
    title: "Hotel Metropolis",
    image: "hotel-metropolis",
    url: "https://hotelmetropolis.in/",
    type: { de: "Hotel in Srinagar", en: "Hotel in Srinagar" },
    description: {
      de: "Ein ruhiger Buchungsweg, geprägt von der Herzlichkeit kaschmirischer Gastfreundschaft.",
      en: "A calm booking experience shaped around the warmth of Kashmiri hospitality.",
    },
  },
  {
    title: "Hotel Golden Pearl",
    image: "hotel-golden-pearl",
    url: "https://hotel-golden-pearl.vercel.app/",
    type: { de: "Hotel in Magdeburg", en: "Hotel in Magdeburg" },
    description: {
      de: "Zimmer, Restaurant und Direktbuchung für ein Hotel im Stadtzentrum, in warmen Abendfarben.",
      en: "Rooms, dining and direct booking for a city-centre hotel, set in a warm evening palette.",
    },
  },
  {
    title: "Ratswaage Hotel Magdeburg",
    image: "ratswaage-hotel",
    url: "https://ratswaage-hotel-magdeburg.vercel.app/",
    type: { de: "Hotel in Magdeburg", en: "Hotel in Magdeburg" },
    description: {
      de: "Eine Landingpage, die beide Versprechen des Hauses gleich ernst nimmt: konzentriertes Arbeiten und echte Ruhe.",
      en: "A landing page that weighs the hotel’s two promises evenly: focused work and proper rest.",
    },
  },
  {
    title: "Langbar Berlin",
    image: "langbar-berlin",
    url: "https://langbar-berlin-concept.vercel.app/",
    type: { de: "Bar in Berlin", en: "Bar in Berlin" },
    description: {
      de: "Die erste Fassung für dieselbe Bar: viel Atmosphäre und ein kurzer Weg zum reservierten Tisch.",
      en: "The first version for the same bar: strong atmosphere and a short path to a reserved table.",
    },
  },
  {
    title: "Veer Pratap Singh",
    image: "veer-pratap-singh-portfolio",
    url: "https://veer-pratap-singh-portfolio.vercel.app/",
    type: { de: "Persönliches Portfolio", en: "Personal portfolio" },
    description: {
      de: "Ein markantes Portfolio für einen KI- und Full-Stack-Engineer, mit Lebenslauf zum direkten Download.",
      en: "A bold portfolio for an AI and full-stack engineer, with a one-click CV download.",
    },
  },
];
