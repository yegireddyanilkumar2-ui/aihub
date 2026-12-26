// Neighbouring cards get different soft colours. The text colour is for the icon.
const CARD_COLORS = [
  "from-blue-100 to-indigo-50 text-blue-800",
  "from-pink-100 to-rose-50 text-pink-800",
  "from-emerald-100 to-teal-50 text-emerald-800",
  "from-orange-100 to-amber-50 text-orange-800",
  "from-violet-100 to-purple-50 text-violet-800",
  "from-cyan-100 to-sky-50 text-cyan-800",
  "from-fuchsia-100 to-pink-50 text-fuchsia-800",
  "from-yellow-100 to-amber-50 text-yellow-800",
  "from-green-100 to-lime-50 text-green-800",
  "from-red-100 to-rose-50 text-red-800",
];

export const cardColor = (index: number) => CARD_COLORS[index % CARD_COLORS.length];
