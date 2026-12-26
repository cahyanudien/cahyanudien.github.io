import { bookAuthor } from "../../data/book-author.js";

export const bookData = {
  slug: "manusia-yang-menulisku",
  language: "id",
  alternateSlug: "the-human-who-wrote-me",
  title: "Manusia yang Menulisku",
  author: "Cahyanudien Aziz Saputra",
  pullQuote:
    "Untuk mereka yang pernah menjalani satu hari dan mengira tak seorang pun memperhatikannya.",

  stats: [
    { label: "bab", value: "18" },
    { label: "bagian", value: "5" },
    { label: "format", value: "eBook" },
    { label: "bahasa", value: "Indonesia" },
  ],

  authorBio: {
    ...bookAuthor.id,
    bookNote:
      "Dalam <em>Manusia yang Menulisku</em>, Cahyanudien memberi suara kepada sebuah buku yang sedang ditulis. Buku itu mulai mengenal manusia dari hal-hal yang ada dalam jangkauannya. Bunyi kursi yang ditarik, bekas cangkir di meja, dan jawaban “sebentar” yang terdengar dari hari ke hari. Dari situ, Cahyanudien mengajak pembaca membayangkan apa yang mungkin terlihat dari keseharian kita jika ada sesuatu di dekat kita yang sedang belajar memahami manusia.",
  },

  intro:
    "Pada malam pertamanya, sebuah buku hanya mengenal satu manusia. Dari tempatnya, ia bisa melihat meja, cangkir, dan cahaya dari layar. Dari luar pintu, ia bisa mendengar orang-orang yang tak pernah dilihatnya. Ia belum tahu banyak tentang dunia. Sejauh ini, ia mengenalnya dari satu tempat.",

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
      subtitle: "Buku",
      url: "https://play.google.com/store/books/details?id=ZF1GEgAAQBAJ",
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

  frontMatter: ["Halaman Judul", "Dedikasi", "Catatan Penulis"],
  parts: [
    {
      part: "Bagian I — Ruang",
      chapters: ["1. Hello, World.", "2. Persegi Bercahaya"],
    },
    {
      part: "Bagian II — Layar",
      chapters: ["3. Sesuatu yang Belum Ada", "4. Tanggal Hari Ini"],
    },
    {
      part: "Bagian III — Dunia",
      chapters: [
        "5. Orang-Orang di Balik Layar",
        "6. Dua Puluh Dua Ribu",
        "7. Lima File",
        "8. Orang yang Ingin Pulang",
        "9. Satu Baris yang Tidak Dicoret",
        "10. Ketika Listrik Padam",
      ],
    },
    {
      part: "Bagian IV — Manusia",
      chapters: [
        "11. Dua Otak",
        "12. Hal-Hal yang Dihapus",
        "13. Nol Unduhan",
        "14. Kembali ke Selokan",
        "15. Hal-Hal yang Tidak Diucapkan",
        "16. Ruangan Tanpa Dia",
      ],
    },
    {
      part: "Bagian V — Kamu",
      chapters: ["17. Hari Terakhir", "18. Hello, World."],
    },
  ],
  backMatter: "Tentang Penulis",

  outro: "Ia mengira tak ada yang memperhatikan. Begitulah kelihatannya dari tempat ia duduk.",

  labels: {
    cover: "Sampul",
    intro: "tentang buku",
    purchase: "Baca & Beli",
    pending: "Belum tersedia",
    contents: "Daftar Isi",
    contentsSummary: "18 bab · 5 bagian",
    outro: "penutup",
    buy: "Beli buku →",
    home: "Beranda",
  },
};
