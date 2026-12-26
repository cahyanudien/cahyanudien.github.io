import { bookAuthor } from "../../data/book-author.js";

export const bookData = {
  title: "Stillness That Walks",
  subtitle: "message within message",
  author: "Cahyanudien Aziz Saputra",
  pullQuote: "for those who find truth in silence",
  poemCount: 24,

  stats: [
    { label: "poems", value: "24" },
    { label: "parts", value: "3" },
    { label: "published", value: "2026" },
    { label: "language", value: "EN" },
  ],

  authorBio: {
    ...bookAuthor.en,
    bookNote:
      "<strong>“Stillness That Walks”</strong> is his debut work, a collection of poems born when “the code fell silent.” Through the eyes of a technical thinker, Cahyanudien explores honesty in silence, self-reflection, and the inner journey of modern life. He writes as a fellow traveler still making his way toward his destination.",
  },

  intro: `Silence That Walks is a collection of poems born from a quiet space —
    about a journey of the soul that is never truly finished. Written in
    three parts: Root, Growing, and Sky, this book invites readers to
    reflect on loss, self-discovery, and the courage to keep walking even
    without a certain direction. It is not meant to be read in haste, but
    to be experienced in silence — where every line may feel as if it
    belongs to you.`,

  videoUrl: "https://www.youtube.com/embed/1SEiDc5TDkw",

  purchaseLinks: [
    {
      icon: "📱",
      title: "Kindle",
      subtitle: "Amazon",
      url: "https://www.amazon.com/dp/B0GRCVR9PV",
      disabled: false,
    },
    {
      icon: "📖",
      title: "Google Play",
      subtitle: "Books",
      url: "https://play.google.com/store/books/details?id=PhHGEQAAQBAJ",
      disabled: false,
    },
    {
      icon: "🍎",
      title: "Apple Books",
      subtitle: "iOS/macOS",
      url: "https://books.apple.com/us/book/stillness-that-walks/id6760230977",
      disabled: false,
    },
  ],

  parts: [
    {
      part: "I. ROOT",
      poems: [
        "1. Restless it feels",
        "2. True, I have already fallen asleep today",
        "3. I do not know why, awake inside a cave",
        "4. Salt... the taste of salt remains",
        "5. Tonight feels hollow",
        "6. Heavy, So very heavy",
        "7. The leaves keep falling",
        "8. Laughter hides behind the forest's smile",
        "9. It is time for the echo to rise",
        "10. Child... Father is here",
      ],
    },
    {
      part: "II. GROWING",
      poems: [
        "11. Joy.. Glimmering light",
        "12. Sweet it feels, Dew of the heart",
        "13. When the drought arrives",
        "14. Unexpectedly we met",
        "15. I see you, moon's quiet breath",
        "16. Souls begin to appear",
        "17. I leave behind a book",
      ],
    },
    {
      part: "III. SKY",
      poems: [
        "18. I gaze at the square light",
        "19. The more I look, stars fade quietly",
        "20. Walking beside the breath of the sun",
        "21. I see you, My own extraordinary self",
        "22. Droplets fall in scattered grace",
        "23. Yes, it is true. The bridge is...",
        "24. Green is my body",
      ],
    },
  ],

  outro: `We have walked together this far. Nothing needs to be concluded.
    Behind all that is written, there is someone who once doubted, once
    fell, and is still walking. Thank you for walking this far.`,
};
