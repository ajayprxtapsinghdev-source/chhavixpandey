const birthdayContent = {
  name: "Chhavi",
  age: 27,
  birthday: "30 September 2026",

  // Opening chapter
  opening: {
    lines: [
      "Some stories are written...",
      "Some stories are lived.",
      "And then there is yours."
    ],
    date: "30 SEPTEMBER 2026",
    chapterTitle: "CHAPTER 27",
    subtext: "Still being written.",
    ctaText: "BEGIN THE STORY"
  },

  // Chapter 1: Wizarding World
  wizarding: {
    letter: {
      title: "MISS CHHAVI,",
      lines: [
        "You are formally invited to celebrate another year of your story.",
        "Your presence is required on:",
        "30 September 2026",
        "P.S. — This invitation is considerably more important than your Hogwarts one."
      ]
    },
    houses: [
      { id: "gryffindor", name: "Gryffindor", emoji: "🦁", description: "Bravery, courage, and determination" },
      { id: "slytherin", name: "Slytherin", emoji: "🐍", description: "Ambition, cunning, and resourcefulness" },
      { id: "ravenclaw", name: "Ravenclaw", emoji: "🦅", description: "Wisdom, wit, and learning" },
      { id: "hufflepuff", name: "Hufflepuff", emoji: "🦡", description: "Loyalty, patience, and fairness" }
    ],
    houseResponse: "The Hat has spoken.",
    memoryUnlockedText: "MEMORY UNLOCKED",
    continueText: "Continue the journey →"
  },

  // Chapter 2: JJK-inspired
  jjk: {
    opening: {
      detection: "CURSED ENERGY DETECTED",
      threatLabel: "Threat level:",
      threatValue: "CHHAVI'S BIRTHDAY",
      responseLabel: "Recommended response:",
      responseValue: "CELEBRATE IMMEDIATELY."
    },
    buttonText: "UNLEASH THE BIRTHDAY ENERGY",
    afterBurst: [
      "Even Gojo couldn't make today more special.",
      "But we can at least try."
    ],
    domainExpansion: "DOMAIN EXPANSION:",
    domainTitle: "BEING 27",
    continueText: "Proceed to next chapter →"
  },

  // Chapter 3: Walking Dead-inspired
  walkingDead: {
    opening: {
      day: "DAY 30",
      alert: "OUTBREAK DETECTED",
      lines: [
        "The world has ended.",
        "The cities are empty.",
        "Phones are dead.",
        "Zombies are everywhere."
      ],
      twist: "And somehow...",
      birthdayReveal: "YOU STILL MANAGED TO HAVE A BIRTHDAY."
    },
    survivalKit: [
      { id: "cake", icon: "🍰", label: "Birthday Cake", message: "ADD MESSAGE FOR CAKE" },
      { id: "books", icon: "📚", label: "Books", message: "ADD MESSAGE FOR BOOKS" },
      { id: "coffee", icon: "☕", label: "Coffee", message: "ADD MESSAGE FOR COFFEE" },
      { id: "music", icon: "🎧", label: "Music", message: "ADD MESSAGE FOR MUSIC" },
      { id: "friend", icon: "🫂", label: "One Extremely Annoying Special Friend", message: "ADD MESSAGE FOR FRIEND" }
    ],
    archiveTitle: "SURVIVAL ARCHIVE",
    archiveSubtitle: "Evidence that Chhavi survived another year.",
    continueText: "Turn the page →"
  },

  // Chapter 4: The Book
  book: {
    title: "THE THINGS THAT MAKE CHHAVI, CHHAVI",
    pages: [
      {
        id: "love",
        title: "THINGS YOU LOVE",
        items: [
          "Harry Potter",
          "Jujutsu Kaisen",
          "The Walking Dead",
          "Books (especially non-fiction)",
          "ADD MORE HERE"
        ]
      },
      {
        id: "survived",
        title: "THINGS YOU'VE SURVIVED",
        items: [
          "ADD SOMETHING SHE SURVIVED",
          "ADD SOMETHING SHE SURVIVED",
          "ADD SOMETHING SHE SURVIVED"
        ]
      },
      {
        id: "accomplished",
        title: "THINGS YOU'VE ACCOMPLISHED",
        items: [
          "SELF LOVE",
          "INDEPENDANCE",
          "WALKING AWAY FROM TOXICITY",
        ]
      },
      {
        id: "laugh",
        title: "THINGS THAT MAKE YOU LAUGH",
        items: [
          "FUNNU - SHE KNOWS",
          "GOLDEN I PHONE",
          "ALOT OF THINGS I WANNA FIND OUT"
        ]
      },
      {
        id: "places",
        title: "PLACES WORTH REMEMBERING",
        items: [] // Populated from places array
      },
      {
        id: "memories",
        title: "MEMORIES",
        items: [] // Populated from memories array
      },
      {
        id: "admire",
        title: "THINGS I ADMIRE ABOUT YOU",
        items: [
          "SO PRETTY - SHE KNOWS ",
          "THE LAME JOKE LAUGHS",
          "WHEN THE FEELINGS IS PUT INTO WORDS"
        ]
      },
      {
        id: "hope",
        title: "THINGS I HOPE YOU EXPERIENCE",
        items: [
          "LOVE AND PEACE (T0GETHER)",
          "TRAVELS AND ADVENTURES",
          "YOUR FAME AS A WRITER",
          "YOUR DREAMS COMING TRUE",
        ]
      }
    ],
    placeholderText: "ADD MEMORY HERE",
    continueText: "Close the book →"
  },

  // Memories for photo moments throughout
  memories: [
    {
      id: "memory-01",
      image: "/images/memories/memory-01.jpg",
    },
    {
      id: "memory-02",
      image: "/images/memories/memory-02.jpg",
      
    },
    {
      id: "memory-03",
      image: "/images/memories/memory-03.jpg",
      
    },
    {
      id: "memory-04",
      image: "/images/memories/memory-04.jpg",

    },
    {
      id: "memory-05",
      image: "/images/memories/memory-05.jpg",
      
    },
    {
      id: "memory-06",
      image: "/images/memories/memory-06.jpg",
    },
    {
      id: "memory-07",
      image: "/images/memories/memory-07.jpg",

    },
    {
      id: "memory-08",
      image: "/images/memories/memory-08.jpg",
      note: "ADD PERSONAL NOTE"
    }
  ],

  // Places
  places: [
    {
      id: "place-01",
      image: "/images/places/place-01.jpg",
    },
    {
      id: "place-02",
      image: "/images/places/place-02.jpg",
    },
    {
      id: "place-03",
      image: "/images/places/place-03.jpeg",
    }
  ],

  // 27 Moments (optional - can use subset of memories)
  moments: [
    { number: 1, image: "/images/memories/moment-01.jpg", date: "ADD DATE", location: "ADD LOCATION", caption: "ADD CAPTION", note: "ADD NOTE" },
    { number: 2, image: "/images/memories/moment-02.jpg", date: "ADD DATE", location: "ADD LOCATION", caption: "ADD CAPTION", note: "ADD NOTE" },
    { number: 3, image: "/images/memories/moment-03.jpg", date: "ADD DATE", location: "ADD LOCATION", caption: "ADD CAPTION", note: "ADD NOTE" },
    { number: 4, image: "/images/memories/moment-04.jpg", date: "ADD DATE", location: "ADD LOCATION", caption: "ADD CAPTION", note: "ADD NOTE" },
    { number: 5, image: "/images/memories/moment-05.jpg", date: "ADD DATE", location: "ADD LOCATION", caption: "ADD CAPTION", note: "ADD NOTE" },
    { number: 6, image: "/images/memories/moment-06.jpg", date: "ADD DATE", location: "ADD LOCATION", caption: "ADD CAPTION", note: "ADD NOTE" },
    { number: 7, image: "/images/memories/moment-07.jpg", date: "ADD DATE", location: "ADD LOCATION", caption: "ADD CAPTION", note: "ADD NOTE" },
    { number: 8, image: "/images/memories/moment-08.jpg", date: "ADD DATE", location: "ADD LOCATION", caption: "ADD CAPTION", note: "ADD NOTE" },
    { number: 9, image: "/images/memories/moment-09.jpg", date: "ADD DATE", location: "ADD LOCATION", caption: "ADD CAPTION", note: "ADD NOTE" },
    { number: 10, image: "/images/memories/moment-10.jpg", date: "ADD DATE", location: "ADD LOCATION", caption: "ADD CAPTION", note: "ADD NOTE" },
    { number: 11, image: "/images/memories/moment-11.jpg", date: "ADD DATE", location: "ADD LOCATION", caption: "ADD CAPTION", note: "ADD NOTE" },
    { number: 12, image: "/images/memories/moment-12.jpg", date: "ADD DATE", location: "ADD LOCATION", caption: "ADD CAPTION", note: "ADD NOTE" },
    { number: 13, image: "/images/memories/moment-13.jpg", date: "ADD DATE", location: "ADD LOCATION", caption: "ADD CAPTION", note: "ADD NOTE" },
    { number: 14, image: "/images/memories/moment-14.jpg", date: "ADD DATE", location: "ADD LOCATION", caption: "ADD CAPTION", note: "ADD NOTE" },
    { number: 15, image: "/images/memories/moment-15.jpg", date: "ADD DATE", location: "ADD LOCATION", caption: "ADD CAPTION", note: "ADD NOTE" },
    { number: 16, image: "/images/memories/moment-16.jpg", date: "ADD DATE", location: "ADD LOCATION", caption: "ADD CAPTION", note: "ADD NOTE" },
    { number: 17, image: "/images/memories/moment-17.jpg", date: "ADD DATE", location: "ADD LOCATION", caption: "ADD CAPTION", note: "ADD NOTE" },
    { number: 18, image: "/images/memories/moment-18.jpg", date: "ADD DATE", location: "ADD LOCATION", caption: "ADD CAPTION", note: "ADD NOTE" },
    { number: 19, image: "/images/memories/moment-19.jpg", date: "ADD DATE", location: "ADD LOCATION", caption: "ADD CAPTION", note: "ADD NOTE" },
    { number: 20, image: "/images/memories/moment-20.jpg", date: "ADD DATE", location: "ADD LOCATION", caption: "ADD CAPTION", note: "ADD NOTE" },
    { number: 21, image: "/images/memories/moment-21.jpg", date: "ADD DATE", location: "ADD LOCATION", caption: "ADD CAPTION", note: "ADD NOTE" },
    { number: 22, image: "/images/memories/moment-22.jpg", date: "ADD DATE", location: "ADD LOCATION", caption: "ADD CAPTION", note: "ADD NOTE" },
    { number: 23, image: "/images/memories/moment-23.jpg", date: "ADD DATE", location: "ADD LOCATION", caption: "ADD CAPTION", note: "ADD NOTE" },
    { number: 24, image: "/images/memories/moment-24.jpg", date: "ADD DATE", location: "ADD LOCATION", caption: "ADD CAPTION", note: "ADD NOTE" },
    { number: 25, image: "/images/memories/moment-25.jpg", date: "ADD DATE", location: "ADD LOCATION", caption: "ADD CAPTION", note: "ADD NOTE" },
    { number: 26, image: "/images/memories/moment-26.jpg", date: "ADD DATE", location: "ADD LOCATION", caption: "ADD CAPTION", note: "ADD NOTE" },
    { number: 27, image: "/images/memories/moment-27.jpg", date: "ADD DATE", location: "ADD LOCATION", caption: "ADD CAPTION", note: "ADD NOTE" }
  ],

  // Final chapter
  final: {
    lines: [
      "Some people enter your life as characters.",
      "Some become chapters.",
      "And some...",
      "somehow become part of the story itself."
    ],
    chapterTitle: "CHAPTER 27",
    subtext: "Still being written.",
    birthdayTitle: "HAPPY 27TH BIRTHDAY, CHHAVI ❤️",
    finalMessage: `I could endure a thousand difficult days and still call my life beautiful, so long as I know you are happy. Because all I have ever wished for, in every quiet prayer and every unspoken thought, is your happiness. I have learned that love does not always mean holding someone close or having them by your side; sometimes, love is simply wishing them a beautiful life, even from afar, and finding peace in knowing that they are happy. Nothing else has ever mattered quite as much.
`
  },

  // Things I admire (editable)
  thingsIAdmire: [
    "SO PRETTY - SHE KNOWS ",
    "THE LAME JOKE LAUGHS",
    "WHEN THE FEELINGS IS PUT INTO WORDS"
  ]
};

export default birthdayContent;
