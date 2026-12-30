// Squad data — one entry per player, in alphabetical order (the shirt number follows this order).
// Data from the Google Sheet comes from js/sheet.js (run build_data.py). Fields written here win over it.
// To fill in a profile by hand, add the fields to the player's entry, for example:
//   { photo: "19", name: "Yohann Fabbri", role: "Data Engineer", dob: "2002-07-22", country: "FR", ... }
// Available fields:
//   role, dob ("YYYY-MM-DD", the age is computed), birthplace, nationality,
//   country (ISO 2-letter code: FR, IT, MA... -> flag), strengths, weaknesses,
//   achievement, future, funfact, goat (true -> golden "GOAT" card),
//   profile (written evaluation, 250+ words, paragraphs separated by a blank line)
const PLAYERS = [
  { photo: "10", name: "Sourou Ahissou", role: "DFS" },
  { photo: "11", name: "M'hand Amrane", role: "Data Engineer" },
  { photo: "12", name: "Yanis Bellahcene", role: "DFS" },
  { photo: "13", name: "Nathan Boissay", role: "DFS" },
  { photo: "14", name: "Robin Boissay", role: "DFS" },
  { photo: "15", name: "Hugo Brochard", role: "DFS" },
  { photo: "16", name: "Arlette Chene", role: "Data Engineer" },
  { photo: "17", name: "Louis Clement", role: "Data Engineer", goat: true },
  { photo: "18", name: "Simon Cossais", role: "DFS" },
  { photo: "19", name: "Yohann Fabbri", role: "Data Engineer" },
  { photo: "20", name: "Eva Figueiredo", role: "Data Engineer" },
  { photo: "21", name: "Korentin Georget", role: "DFS" },
  { photo: "22", name: "Daniel Guerra", role: "Data Engineer" },
  { photo: "23", name: "Melissa Hassani", role: "DFS" },
  { photo: "24", name: "Yousra Jamhour", role: "Data Engineer" },
  { photo: "01", name: "El Mehdi Karkache", role: "DFS" },
  { photo: "02", name: "Gwenole Le Thoer", role: "DFS" },
  { photo: "03", name: "Clement Lorieau", role: "DFS" },
  { photo: "04", name: "Manon Mars", role: "Data Engineer" },
  { photo: "05", name: "Theo Piacentini", role: "DFS" },
  { photo: "06", name: "Thibaut Renaut", role: "DFS" },
  { photo: "07", name: "Mathieu Robert", role: "DFS" },
  { photo: "25", name: "Thomas Sanna", role: "Data Engineer" },
  { photo: "08", name: "Younes Shimi", role: "DFS" },
  { photo: "09", name: "Mohammed Touil", role: "DFS" }
];

const SQUAD = PLAYERS.map((p, i) => ({
  role: "", dob: "", birthplace: "", nationality: "", country: "",
  strengths: "", weaknesses: "", achievement: "", future: "", funfact: "", profile: "",
  ...(typeof SHEET !== "undefined" && SHEET[p.name]),
  ...p,
  number: i + 1,
  photo: `photos/${p.photo}.png`
}));
