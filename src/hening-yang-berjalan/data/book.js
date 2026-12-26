import { bookAuthor } from "../../data/book-author.js";

export const bookData = {
  title: "Hening yang Berjalan",
  subtitle: "pesan dalam pesan",
  author: "Cahyanudien Aziz Saputra",
  pullQuote: "untuk mereka yang menemukan kebenaran dalam diam",
  poemCount: 24,

  stats: [
    { label: "puisi", value: "24" },
    { label: "bagian", value: "3" },
    { label: "terbit", value: "2026" },
    { label: "bahasa", value: "ID" },
  ],

  authorBio: {
    ...bookAuthor.id,
    bookNote:
      '<strong>"Hening yang Berjalan"</strong> adalah karya debutnya—sebuah kumpulan puisi yang lahir ketika "kode berhenti bersuara." Melalui perspektif seorang pemikir teknis, Cahyanudien mengeksplorasi tema-tema kejujuran dalam diam, refleksi diri, dan perjalanan batin manusia modern. Ia tidak menulis sebagai seseorang yang telah sampai di tujuan, melainkan sebagai sesama pengelana yang masih terus berjalan.',
  },

  intro: `Hening Yang Berjalan adalah kumpulan puisi yang lahir dari ruang
    sunyi—tentang perjalanan jiwa yang tak pernah benar-benar selesai.
    Ditulis dalam tiga bagian: Akar, Tumbuh, dan Langit, buku ini mengajak
    pembaca merenung tentang kehilangan, pencarian jati diri, dan
    keberanian untuk terus berjalan meski tanpa arah yang pasti. Bukan
    untuk dibaca tergesa, tetapi untuk dinikmati dalam diam—di mana setiap
    baris mungkin terasa seperti milikmu sendiri.`,

  videoUrl: "https://www.youtube.com/embed/tlBl3XzCBCs",

  purchaseLinks: [
    {
      icon: "📱",
      title: "Kindle",
      subtitle: "Amazon",
      url: "#",
      disabled: true,
    },
    {
      icon: "📖",
      title: "Google Play",
      subtitle: "Buku",
      url: "https://play.google.com/store/books/details?id=xOfFEQAAQBAJ",
      disabled: false,
    },
    {
      icon: "🍎",
      title: "Apple Books",
      subtitle: "iOS/macOS",
      url: "https://books.apple.com/us/book/hening-yang-berjalan/id6760232604",
      disabled: false,
    },
  ],

  parts: [
    {
      part: "I. AKAR",
      poems: [
        "1. Entah kenapa, kutersadar di dalam gua",
        "2. Malam ini terasa hampa",
        "3. Asin... Sungguh asin yang kurasa",
        "4. Benar, aku sudah tertidur hari ini",
        "5. Daun ini terus berjatuhan",
        "6. Berat, sungguh berat",
        "7. Risau Rasanya",
        "8. Tertawa, dibalik senyuman rimba",
        "9. Sudah waktunya berkumandang",
        "10. Nak... ayah disini",
      ],
    },
    {
      part: "II. TUMBUH",
      poems: [
        "11. Riang.. Gemerlap",
        "12. Manis rasanya, Embun hati",
        "13. Ketika kemarau menyapa",
        "14. Tak kusangka kita bertemu",
        "15. Aku melihatmu, tersemak harum rembulan",
        "16. Jiwa-jiwa bermunculan",
        "17. Kutinggalkan buku",
      ],
    },
    {
      part: "III. LANGIT",
      poems: [
        "18. Kutatap cahaya persegi",
        "19. Semakin kulihat, semakin sayup bintang",
        "20. Panas rasanya, berjalan bersama surya",
        "21. Aku melihatmu, diriku yang istimewa",
        "22. Berderai air berjatuhan",
        "23. Ya, memang benar. Jembatan itu...",
        "24. Hijau tubuhku",
      ],
    },
  ],

  outro: `Sampai di sini, kita berjalan bersama. Tidak ada yang perlu
    disimpulkan. Di balik semua yang tertulis, ada seseorang yang pernah
    ragu, pernah jatuh, dan masih berjalan. Terima kasih sudah berjalan
    sampai sini.`,
};
