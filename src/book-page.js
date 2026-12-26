import { renderAuthorBio } from "./book-author.js";

export function renderBookPage(book, schemaData, coverUrl) {
  for (const schema of schemaData) {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }

  const { labels } = book;

  document.querySelector("#app").innerHTML = `
    <main class="container">
      <div class="top-bar">
        <div class="back-home">
          <a href="../">← Cahyanudien</a>
        </div>
        <nav class="lang-switch">
          ${["en", "id"]
            .map((language) => {
              const isCurrent = language === book.language;
              return `
                <a href="${isCurrent ? "./" : `../${book.alternateSlug}/`}"
                   hreflang="${language}" lang="${language}"
                   ${isCurrent ? 'class="active" aria-current="page"' : ""}>
                  ${language.toUpperCase()}
                </a>
              `;
            })
            .join("")}
        </nav>
      </div>

      <div class="hero">
        <h1 class="book-title">${book.title}</h1>
        <div class="author-name">${book.author}</div>
        <img class="book-cover" src="${coverUrl}" alt="${labels.cover} — ${book.title}" />
        <div class="pull-quote">“${book.pullQuote}”</div>
      </div>

      <div class="info-grid">
        ${book.stats
          .map(
            (stat) => `
              <div class="info-card">
                <div class="info-label">${stat.label}</div>
                <div class="info-value">${stat.value}</div>
              </div>
            `,
          )
          .join("")}
      </div>

      ${renderAuthorBio(book)}

      <div class="intro-card">
        <p>${book.intro}</p>
        <div class="attribution">— ${labels.intro}</div>
      </div>

      ${book.videoUrl ? `
        <div class="video-wrapper">
          <iframe src="${book.videoUrl}" title="${book.title}" loading="lazy" allowfullscreen></iframe>
        </div>
      ` : ""}

      <h2 class="section-title" id="purchase-books">${labels.purchase}</h2>
      <div class="purchase-grid">
        ${book.purchaseLinks
          .map((link) => {
            const details = `
              <span class="purchase-icon" aria-hidden="true">${link.icon}</span>
              <span class="purchase-title">${link.title}</span>
              <span class="purchase-sub">${link.subtitle}</span>
            `;
            return link.disabled
              ? `
                <div class="purchase-card disabled-card">
                  ${details}
                  <span class="purchase-status">${labels.pending}</span>
                </div>
              `
              : `
                <a href="${link.url}" target="_blank" rel="noopener" class="purchase-card">
                  ${details}
                </a>
              `;
          })
          .join("")}
      </div>

      <div class="toc-full">
        <h2 class="section-title toc-title">${labels.contents}</h2>
        <p class="toc-summary">${labels.contentsSummary}</p>
        <ul class="toc-front-matter">
          ${book.frontMatter.map((entry) => `<li>${entry}</li>`).join("")}
        </ul>
        <div class="toc-grid">
          ${book.parts
            .map(
              (part) => `
                <div class="toc-part">
                  <h3>${part.part}</h3>
                  <ul>
                    ${part.chapters.map((chapter) => `<li>${chapter}</li>`).join("")}
                  </ul>
                </div>
              `,
            )
            .join("")}
        </div>
        <div class="toc-footer"><span>${book.backMatter}</span></div>
      </div>

      <div class="outro-card">
        <p>“${book.outro}”</p>
        <div class="attribution">— ${labels.outro}</div>
      </div>

      <div class="action-row" id="action-row">
        <a href="#purchase-books" class="btn-primary">${labels.buy}</a>
      </div>

      <footer class="footer">
        © ${book.author} · ${book.title} ·
        <a href="https://flagodna.com">FlagoDNA</a>
      </footer>
    </main>
  `;
}
