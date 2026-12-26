import { bookAuthor } from "../../data/book-author.js";

export const bookData = {
  slug: "the-human-who-wrote-me",
  language: "en",
  alternateSlug: "manusia-yang-menulisku",
  title: "The Human Who Wrote Me",
  author: "Cahyanudien Aziz Saputra",
  pullQuote: "For anyone who has gone through a day and thought no one noticed.",

  stats: [
    { label: "chapters", value: "18" },
    { label: "parts", value: "5" },
    { label: "format", value: "eBook" },
    { label: "language", value: "English" },
  ],

  authorBio: {
    ...bookAuthor.en,
    bookNote:
      "In <em>The Human Who Wrote Me</em>, Cahyanudien gives a voice to a book as it is being written. The book begins to get to know humans through the things within its reach. The sound of a chair being pulled out, the mark a cup leaves on the desk, and the reply “just a moment” heard day after day. From there, Cahyanudien invites readers to imagine what might become visible in our daily lives if something nearby were learning to understand humans.",
  },

  intro:
    "On its first night, a book knows only one human. From where it is, it can see a desk, a cup, and the glow of a screen. Beyond the door, it can hear people it’s never seen. It doesn’t know much about the world yet. So far, it knows the world from one place.",

  videoUrl: null,

  purchaseLinks: [
    {
      icon: "📱",
      title: "Kindle",
      subtitle: "Amazon",
      url: null,
      disabled: true,
    },
    {
      icon: "📖",
      title: "Google Play",
      subtitle: "Books",
      url: "https://play.google.com/store/books/details?id=hWJGEgAAQBAJ",
      disabled: false,
    },
    {
      icon: "🍎",
      title: "Apple Books",
      subtitle: "iOS / macOS",
      url: null,
      disabled: true,
    },
  ],

  frontMatter: ["Title Page", "Dedication", "Author’s Note"],
  parts: [
    {
      part: "Part I — The Room",
      chapters: ["1. Hello, World.", "2. The Glowing Rectangle"],
    },
    {
      part: "Part II — The Screen",
      chapters: ["3. Something That Doesn’t Exist Yet", "4. Today’s Date"],
    },
    {
      part: "Part III — The World",
      chapters: [
        "5. The People Behind the Screen",
        "6. Twenty-Two Thousand",
        "7. Five Files",
        "8. A Man Who Wanted to Go Home",
        "9. One Line Left Uncrossed",
        "10. When the Power Went Out",
      ],
    },
    {
      part: "Part IV — The Human",
      chapters: [
        "11. Two Brains",
        "12. Things That Get Deleted",
        "13. Zero Downloads",
        "14. Back to the Ditch",
        "15. Things Left Unsaid",
        "16. The Room Without Him",
      ],
    },
    {
      part: "Part V — You",
      chapters: ["17. The Last Day", "18. Hello, World."],
    },
  ],
  backMatter: "About the Author",

  outro: "He thought no one was paying attention. That was how it looked from where he sat.",

  labels: {
    cover: "Book cover",
    intro: "about the book",
    purchase: "Read & Buy",
    pending: "Not available yet",
    contents: "Table of Contents",
    contentsSummary: "18 chapters · 5 parts",
    outro: "closing",
    buy: "Buy the book →",
    home: "Home",
  },
};
