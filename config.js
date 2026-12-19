/* ==========================================================
   Edit everything here. No need to touch index.html.
   ========================================================== */
const CONFIG = {
  password: "CHANGE_ME",              // كلمة السر
  name: "AMIRA",
  introMessage: "Someone very special was born on this day... ❤️",
  buttonText: "Open Your Birthday Surprise 🎁",

  // The birthday letter. Use \n for line breaks.
  letter:
`My dearest AMIRA,

Tonight, the universe celebrates YOU ✨

Happy Birthday! May this year bring you every bit of the happiness you bring to everyone around you.

With all my love ❤️`,

  typeSpeed: 40,        // ms per character
  typeDelay: 600,       // ms before typing starts

  starColor: "#ffe9e2",
  particles: 140,

  font: "Cairo, system-ui, sans-serif",          // body text
  nameFont: "'Great Vibes', cursive",           // the name on the intro screen

  music: {
    enabled: true,
    title: "Romantic Music",
    src: "",            // put a direct link to your .mp3 here, e.g. "music/song.mp3"
    volume: 0.5,        // 0 to 1
    fadeMs: 2500        // fade-in duration
  }
};

/* Preview only: the admin preview loads the draft from this browser */
(function () {
  if (location.search.includes("preview=1")) {
    const d = localStorage.getItem("amira_draft");
    if (d) Object.assign(CONFIG, JSON.parse(d));
  }
})();
