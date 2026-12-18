export const siteConfig = {
  // Change this ONE value anytime: "system" | "dark" | "light"
  defaultTheme: "system",
};

export const greetings = [
  "नमस्ते",
  "Hello",
  "Hallo",
  "Bonjour",
  "Hola",
  "こんにちは",
];

export const profile = {
  name: "Abhiraj Singh",
  role: "Systems Programming · Algorithms",
  crestImage: "/crest-green.png", // Forest Green + Gold crest in both modes
  bio: "Student working on C++ systems, Olympiad algorithms, and quiet software.",
  links: [
    { label: "GitHub", url: "https://github.com/abhirajhimself" },
    { label: "Codeforces", url: "https://codeforces.com/profile/abhirajhimself" },
    { label: "AtCoder", url: "https://atcoder.jp/users/abhirajhimself" },
    { label: "X", url: "https://x.com/abhirajhimself" },
    { label: "Instagram", url: "https://instagram.com/abhirajhimself" },
  ],
};

export const projects = [
  {
    id: 1,
    title: "OIA-CORE",
    category: "systems",
    year: "2026",
    summary:
      "Hierarchical access-control engine pairing a C++20 native sidecar and PostgreSQL with a Tauri desktop interface.",
    stack: ["C++20", "PostgreSQL", "Tauri", "React"],
    link: "#",
  },
  {
    id: 2,
    title: "Algorithmic Library",
    category: "algorithms",
    year: "2026",
    summary:
      "C++20 templates, graph routines, and Olympiad solutions engineered for speed and low memory overhead.",
    stack: ["C++20", "STL", "Algorithms"],
    link: "https://github.com/abhirajhimself/cp-solutions",
  },
  {
    id: 3,
    title: "Personal Site",
    category: "frontend",
    year: "2026",
    summary:
      "Minimalist, privacy-first personal site built with React and Vite.",
    stack: ["React", "Vite", "CSS"],
    link: "#",
  },
];

export const galleryItems = [
  {
    id: 1,
    title: "House Crest — Forest Green",
    location: "Insignia",
    year: "2026",
    note: "Golden peacock feather on deep forest green.",
    image: "/crest-green.png",
  },
  {
    id: 2,
    title: "Reserved Frame",
    location: "Future Travel",
    year: "—",
    note: "Architecture, cityscapes, and Olympiad venues.",
    image: "",
  },
];