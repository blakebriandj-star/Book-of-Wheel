const verses = [
  "Wheel 1:1 — Only hamsters run in a circle. If you keep ending up in the same place, change direction.",
  "Wheel 1:2 — He who argues with a fool has volunteered for overtime.",
  "Wheel 1:3 — Never chase what is running from you, unless it has your wallet.",
  "Wheel 1:4 — The man who says, 'I know a shortcut,' should not be trusted with the GPS.",
  "Wheel 1:5 — A fool and his money are easily separated, especially on payday.",
  "Wheel 1:6 — He who ignores the red flag shall eventually wear it as a cape.",
  "Wheel 1:7 — The body that skips training today shall negotiate with the stairs tomorrow.",
  "Wheel 1:8 — If the instructor says 'one more,' prepare thyself for seven.",
  "Wheel 1:9 — Blessed is the recruit who packed everything the night before, for morning has no mercy."
];

function showRandomVerse(){
  const pick = verses[Math.floor(Math.random()*verses.length)];
  document.getElementById("randomVerse").textContent = pick;
}

function toggleMenu(){
  document.getElementById("navLinks").classList.toggle("open");
}

document.getElementById("year").textContent = new Date().getFullYear();
