const articleFiles = [
  "mon-projet.json",
];

const articlesContainer = document.getElementById("articles");
const reader = document.getElementById("reader");
const articleContent = document.getElementById("article-content");

async function loadArticles() {
  articlesContainer.innerHTML = "";

  for (const file of articleFiles) {
    try {
      const response = await fetch(`articles/${file}`);

      if (!response.ok) continue;

      const article = await response.json();

      const card = document.createElement("div");
      card.className = "article-card";

      const title = document.createElement("h3");
      title.textContent = article.title;

      const description = document.createElement("p");
      description.textContent = article.description;

      const meta = document.createElement("p");
      meta.className = "meta";
      meta.textContent = `${article.author} • ${article.date} • ${article.category}`;

      card.append(title, description, meta);
      card.addEventListener("click", () => openArticle(article));

      articlesContainer.appendChild(card);

    } catch (error) {
      console.error("Erreur de chargement :", file, error);
    }
  }
}

function openArticle(article) {
  articlesContainer.parentElement.hidden = true;
  reader.hidden = false;
  articleContent.replaceChildren();

  const title = document.createElement("h1");
  title.textContent = article.title;
  articleContent.appendChild(title);

  for (const block of article.content) {
    let element;

    if (block.type === "heading") {
      element = document.createElement("h2");
    } else if (block.type === "paragraph") {
      element = document.createElement("p");
    } else {
      continue;
    }

    element.textContent = block.text;
    articleContent.appendChild(element);
  }

  window.scrollTo(0, 0);
}

document.getElementById("back").addEventListener("click", () => {
  reader.hidden = true;
  articlesContainer.parentElement.hidden = false;
  window.scrollTo(0, 0);
});

loadArticles();
