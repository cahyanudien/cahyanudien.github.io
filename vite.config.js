import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  // Important for Vercel sub-pages
  base: "./",

  build: {
    outDir: "dist",
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        stillness: resolve(__dirname, "stillness-that-walks/index.html"),
        hening: resolve(__dirname, "hening-yang-berjalan/index.html"),
        ache_en: resolve(
          __dirname,
          "ache-what-kind-of-life-is-this/index.html"
        ),
        ache_id: resolve(__dirname, "ache-hidup-seperti-apa-ini/index.html"),
        human_id: resolve(__dirname, "manusia-yang-menulisku/index.html"),
        human_en: resolve(__dirname, "the-human-who-wrote-me/index.html"),
        cahyanudien: resolve(__dirname, "cahyanudien-aziz-saputra/index.html"),
      },
      output: {
        assetFileNames: ({ originalFileNames }) =>
          // Keep the public cover URLs used by Open Graph and JSON-LD.
          originalFileNames.find((name) => /^assets\/[^/]+\/cover\.jpg$/.test(name)) ??
          "assets/[name]-[hash].[ext]",
      },
    },
  },
});
