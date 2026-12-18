// Squad data — one entry per player, in alphabetical order (the shirt number follows this order).
// To fill in a profile, add the fields to the player's entry, for example:
//   { photo: "19", name: "Yohann Fabbri", role: "Full-stack developer", dob: "2002-07-22", country: "FR", ... }
// Available fields:
//   role, dob ("YYYY-MM-DD", the age is computed), birthplace, nationality,
//   country (ISO 2-letter code: FR, IT, MA... -> flag), strengths, weaknesses,
//   achievement, future, funfact,
//   profile (written evaluation, 250+ words, paragraphs separated by a blank line)
const PLAYERS = [
  { photo: "10", name: "Sourou Ahissou" },
  { photo: "11", name: "M'hand Amrane" },
  { photo: "12", name: "Yanis Bellahcene" },
  { photo: "13", name: "Nathan Boissay" },
  { photo: "14", name: "Robin Boissay" },
  { photo: "15", name: "Hugo Brochard" },
  { photo: "16", name: "Arlette Chene" },
  { photo: "17", name: "Louis Clement" },
  { photo: "18", name: "Simon Cossais" },
  { photo: "19", name: "Yohann Fabbri" },
  { photo: "20", name: "Eva Figueiredo" },
  { photo: "21", name: "Korentin Georget" },
  { photo: "22", name: "Daniel Guerra" },
  { photo: "23", name: "Melissa Hassani" },
  { photo: "24", name: "Yousra Jamhour" },
  { photo: "01", name: "El Mehdi Karkache" },
  { photo: "02", name: "Gwenole Le Thoer" },
  { photo: "03", name: "Clement Lorieau" },
  { photo: "04", name: "Manon Mars" },
  { photo: "05", name: "Theo Piacentini" },
  { photo: "06", name: "Thibaut Renaut" },
  { photo: "07", name: "Mathieu Robert" },
  { photo: "25", name: "Thomas Sanna" },
  { photo: "08", name: "Younes Shimi" },
  { photo: "09", name: "Mohammed Touil" }
];

const SQUAD = PLAYERS.map((p, i) => ({
  role: "", dob: "", birthplace: "", nationality: "", country: "",
  strengths: "", weaknesses: "", achievement: "", future: "", funfact: "", profile: "",
  ...p,
  number: i + 1,
  photo: `photos/${p.photo}.png`
}));
