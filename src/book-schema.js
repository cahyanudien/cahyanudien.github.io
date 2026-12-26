export function createBookSchema(book) {
  const context = "https://schema.org";
  const siteUrl = "https://www.cahyanudien.site/";
  const pageUrl = `${siteUrl}${book.slug}/`;
  const coverUrl = `https://cahyanudien.github.io/assets/${book.slug}/cover.jpg`;
  const siteId = `${siteUrl}#website`;
  const bookId = `${pageUrl}#book`;
  const pageId = `${pageUrl}#webpage`;
  const imageId = `${pageUrl}#primaryimage`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const authorId = "https://www.wikidata.org/wiki/Q138566666";

  return [
    {
      "@context": context,
      "@type": "WebSite",
      "@id": siteId,
      name: book.author,
      url: siteUrl,
      inLanguage: ["id", "en"],
    },
    {
      "@context": context,
      "@type": "WebPage",
      "@id": pageId,
      url: pageUrl,
      name: `${book.title} — ${book.author}`,
      description: book.intro,
      inLanguage: book.language,
      isPartOf: { "@id": siteId },
      mainEntity: { "@id": bookId },
      author: { "@id": authorId },
      primaryImageOfPage: { "@id": imageId },
      breadcrumb: { "@id": breadcrumbId },
    },
    {
      "@context": context,
      "@type": "ImageObject",
      "@id": imageId,
      contentUrl: coverUrl,
      caption: `${book.labels.cover} — ${book.title}`,
    },
    {
      "@context": context,
      "@type": "Book",
      "@id": bookId,
      name: book.title,
      url: pageUrl,
      image: { "@id": imageId },
      author: { "@id": authorId },
      description: book.intro,
      inLanguage: book.language,
      bookFormat: "https://schema.org/EBook",
      offers: book.purchaseLinks
        .filter((link) => !link.disabled && link.url)
        .map((link) => ({
          "@type": "Offer",
          url: link.url,
          availability: "https://schema.org/InStock",
          seller: {
            "@type": "Organization",
            name: `${link.title} ${link.subtitle}`,
          },
        })),
    },
    {
      "@context": context,
      "@type": "Person",
      "@id": authorId,
      name: book.author,
      url: `${siteUrl}cahyanudien-aziz-saputra/`,
      sameAs: [book.authorBio.githubUrl],
    },
    {
      "@context": context,
      "@type": "BreadcrumbList",
      "@id": breadcrumbId,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: book.labels.home,
          item: siteUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: book.title,
          item: pageUrl,
        },
      ],
    },
  ];
}
