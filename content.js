/* Everything you may want to change lives in this file.
   Edit only the text between the "quotes". */
window.CONTENT = {
  pageTitle: "A little gift for you",
  herName: "[Her Name]",            // shown on the gift tag

  // Put your song at this path. Without it, the music button stays hidden.
  song: "assets/audio/our-song.mp3",

  imageFolder: "assets/images/",

  gift: {
    tapText: "Tap to Open",
    hintText: "Tap a photo",
    nextText: "Next",
    /* file:    photo name inside assets/images
       label:   a few words under the small photo (can be "")
       caption: the line under the large photo
       focus:   which part to keep when the small photo is cropped,
                e.g. "center", "top", "50% 20%" */
    photos: [
      { file: "memory_01.jpg", label: "", caption: "[Caption for photo 1]", focus: "center" },
      { file: "memory_02.jpg", label: "", caption: "[Caption for photo 2]", focus: "center" },
      { file: "memory_03.jpg", label: "", caption: "[Caption for photo 3]", focus: "center" },
      { file: "memory_04.jpg", label: "", caption: "[Caption for photo 4]", focus: "center" },
      { file: "memory_05.jpg", label: "", caption: "[Caption for photo 5]", focus: "center" }
    ]
  },

  card: {
    coverTitle: "To my favourite person",
    tapText: "Tap to read",
    nextText: "Next",
    /* Two or three pages. Two to four short lines per message look best;
       longer messages shrink a little to fit. {name} becomes herName. */
    pages: [
      {
        title: "How it began",
        message: "Somewhere between our first hello and today, you became my favourite part of every day.",
        photo: { file: "card_01.jpg", label: "", caption: "[Photo for page 1]", focus: "center" }
      },
      {
        title: "What I love",
        message: "For your laugh, your kindness, and the way an ordinary evening with you feels like a celebration.",
        photo: { file: "card_02.jpg", label: "", caption: "[Photo for page 2]", focus: "center" }
      },
      {
        title: "My promise",
        message: "To hold your hand on the good days, and hold it even tighter on the hard ones.",
        photo: { file: "card_03.jpg", label: "", caption: "[Photo for page 3]", focus: "center" }
      }
    ]
  },

  camera: {
    nameplate: "Us, 2026",
    snapText: "Next Photo",
    againText: "Start again",         // replaces "Next Photo" on the last picture
    nextText: "Next",
    /* The window is square. Use focus ("top", "50% 20%"...) if a face is cut off. */
    photos: [
      { file: "camera_01.jpg", caption: "[Caption for photo 1]", focus: "center" },
      { file: "camera_02.jpg", caption: "[Caption for photo 2]", focus: "center" },
      { file: "camera_03.jpg", caption: "[Caption for photo 3]", focus: "center" },
      { file: "camera_04.jpg", caption: "[Caption for photo 4]", focus: "center" },
      { file: "camera_05.jpg", caption: "[Caption for photo 5]", focus: "center" },
      { file: "camera_06.jpg", caption: "[Caption for photo 6]", focus: "center" }
    ]
  },

  map: {
    title: "Our little world",
    tapText: "Tap a place",
    doneText: "Three stamps! One more place to go.",
    nextLabel: "Where next?",
    /* name: on the map.  stamp: the postmark she earns.  focus: which part to keep when cropped.
       movies_01.jpg fills the cinema screen, so a landscape photo suits it best. */
    places: {
      movies: {
        name: "Movies", title: "Movie nights", stamp: "Date night",
        message: "Best seat in the house? The one next to you.",
        photos: [
          { file: "movies_01.jpg", caption: "[Caption for movies 1]", focus: "center" },
          { file: "movies_02.jpg", caption: "[Caption for movies 2]", focus: "center" },
          { file: "movies_03.jpg", caption: "[Caption for movies 3]", focus: "center" },
          { file: "movies_04.jpg", caption: "[Caption for movies 4]", focus: "center" }
        ]
      },
      agra: {
        name: "Agra", title: "Agra, someday", stamp: "On our list",
        message: "One sunrise, one bench, and your hand in mine.",
        photos: [
          { file: "agra_01.jpg", caption: "[Caption for Agra 1]", focus: "center" },
          { file: "agra_02.jpg", caption: "[Caption for Agra 2]", focus: "center" },
          { file: "agra_03.jpg", caption: "[Caption for Agra 3]", focus: "center" },
          { file: "agra_04.jpg", caption: "[Caption for Agra 4]", focus: "center" }
        ]
      },
      jaipur: {
        name: "Jaipur", title: "Jaipur, someday", stamp: "On our list",
        message: "Pink walls, too many photos, and you in every one of them.",
        photos: [
          { file: "jaipur_01.jpg", caption: "[Caption for Jaipur 1]", focus: "center" },
          { file: "jaipur_02.jpg", caption: "[Caption for Jaipur 2]", focus: "center" },
          { file: "jaipur_03.jpg", caption: "[Caption for Jaipur 3]", focus: "center" },
          { file: "jaipur_04.jpg", caption: "[Caption for Jaipur 4]", focus: "center" }
        ]
      }
    }
  },

  letter: {
    // Written on the screen one line at a time
    intro: [
      "This year went by so quickly.",
      "But some moments stayed.",
      "The big ones, and the tiny ones too.",
      "So before it ends,",
      "I kept a few of them for you."
    ],

    // The memory cards, in the order they happened
    memories: [
      { title: "[Memory 1]", message: "[One or two lines about this memory]", photo: { file: "letter_01.jpg", caption: "Memory 1", focus: "center" } },
      { title: "[Memory 2]", message: "[One or two lines about this memory]", photo: { file: "letter_02.jpg", caption: "Memory 2", focus: "center" } },
      { title: "[Memory 3]", message: "[One or two lines about this memory]", photo: { file: "letter_03.jpg", caption: "Memory 3", focus: "center" } },
      { title: "[Memory 4]", message: "[One or two lines about this memory]", photo: { file: "letter_04.jpg", caption: "Memory 4", focus: "center" } },
      { title: "[Memory 5]", message: "[One or two lines about this memory]", photo: { file: "letter_05.jpg", caption: "Memory 5", focus: "center" } }
    ],
    nextText: "Next",

    coverTitle: "The last page\nof 2026",     // \n starts a new line
    sealText: "Break the seal",

    // Inside the card. About 60 to 90 words reads best on a phone.
    photo: { file: "letter_card.jpg", caption: "Us", focus: "center" },
    greeting: "{name},",
    message: [
      "Thank you for every ordinary day you turned into a good one. If I could keep only one thing from this year, it would be the sound of us laughing.",
      "Here's to everything still waiting for us."
    ],
    signature: "Always yours, [Your Name]",

    beginText: "Tap to begin 2027 ❤️"
  },

  midnight: {
    // The exact moment of New Year in India. Leave this line as it is.
    newYear: "2027-01-01T00:00:00+05:30",

    title: "2027 begins in",
    units: ["days", "hours", "minutes", "seconds"],
    waitText: "Stay with me till midnight, {name}",   // {name} becomes herName

    // Shown one at a time after midnight. The first one is the big one.
    lines: [
      "HAPPY NEW YEAR 2027 ❤️",
      "Another year begins...",
      "More memories to create.",
      "More places to explore.",
      "More smiles and adventures.",
      "And hopefully, every one of them with you."
    ],

    lastTitle: "LOVE YOU FOREVER ❤️",
    lastText: "2026 was our beautiful chapter. 2027 is our next adventure. Let's make it unforgettable, together.",
    lastPhoto: { file: "forever_01.jpg", label: "", caption: "Us", focus: "center" },
    againText: "Relive it"
  }
};
