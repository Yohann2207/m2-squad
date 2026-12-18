// Squad data — fill in each player's fields.
// country: ISO 2-letter code (FR, IT, MA, ...) -> shows the flag automatically.
// dob: "YYYY-MM-DD" -> the age is computed automatically.
// profile: the written evaluation (250+ words), paragraphs separated by a blank line.
const SQUAD = Array.from({ length: 25 }, (_, i) => ({
  number: i + 1,
  photo: `photos/${String(i + 1).padStart(2, "0")}.png`,
  name: "",
  role: "",          // e.g. "Full-stack developer", "Data engineer"
  dob: "",
  birthplace: "",
  nationality: "",
  country: "",
  strengths: "",
  weaknesses: "",
  achievement: "",
  future: "",
  funfact: "",
  profile: ""
}));
