// Everything personal lives in this file. Change the words, add photos, keep the commas.
window.CONFIG = {
  // The lock: any digits, any length (3 to 6 looks best)
  code: "2027",
  hint: "The year we are about to start",
  lockTitle: "A little something is locked in here",

  // The new year screen
  title: "Happy New Year",
  year: "2027",
  subtitle: "Another year around the sun, and I still pick you.",

  // Put your song beside index.html and write its file name, e.g. "song.mp3".
  // Left empty, the record plays a music box version of Auld Lang Syne.
  song: "",

  // What the monkey says when he swings in, one bubble per line
  monkeySays: ["Hi! It's me.", "I got a bit lost on the way to you.", "Walk with me?"],

  // The monkey's top speed on the path, in screens per second. Lower is slower.
  monkeySpeed: 0.45,

  // The path. Add or remove as many as you like, the path grows to fit.
  messages: [
    "Thank you for making ordinary days feel like something worth remembering.",
    "You laugh with your whole face, and I would do almost anything to cause it.",
    "On the hard days this year, you were the soft place I landed.",
    "I kept a list of my favourite moments. You are in every one of them.",
    "There is someone waiting for us at the end of this path. Keep going."
  ],

  monthsTitle: "Our months together",

  // Photos: put files in the photos folder, then list them like
  //   { src: "photos/beach.jpg", caption: "Our first trip" }
  // Any number per month. An entry with no src shows a drawn placeholder.
  months: [
    { name: "Aug", photos: [{ caption: "Where it started" }, { caption: "That one evening" }, { caption: "You, laughing" }] },
    { name: "Sep", photos: [{ caption: "Our usual table" }, { caption: "Caught in the rain" }] },
    { name: "Oct", photos: [{ caption: "A long drive" }, { caption: "Too many snacks" }, { caption: "The good view" }, { caption: "Home again" }] },
    { name: "Nov", photos: [{ caption: "Lazy Sunday" }, { caption: "Dressed up" }, { caption: "Not dressed up" }] },
    { name: "Dec", photos: [{ caption: "Lights everywhere" }, { caption: "Almost midnight" }, { caption: "Us" }] }
  ],

  finaleTitle: "Found you.",
  finaleText: "Whatever 2027 brings, I want to walk through it next to you. Happy New Year, my love."
};
