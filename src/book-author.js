export function renderAuthorBio(book, githubTarget = "_self") {
  const { heading, description, bookNote, githubHandle, githubUrl } = book.authorBio;

  return `
    <section class="author-snippet">
      <div class="author-header">
        <div class="author-avatar" aria-hidden="true"></div>
        <div>
          <h2>${heading}</h2>
          <a href="${githubUrl}" target="${githubTarget}" rel="noopener">${githubHandle}</a>
        </div>
      </div>
      <p><strong>${book.author}</strong> ${description}</p>
      <p>${bookNote}</p>
    </section>
  `;
}
