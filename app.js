const articleFiles = [
  "mon-projet.json"
];

const articlesContainer = document.getElementById("articles");
const reader = document.getElementById("reader");
const articleContent = document.getElementById("article-content");

let articles = [];
let currentTag = "all";

async function loadArticles() {
  articles = [];

  for (const file of articleFiles) {
    try {
      const response = await fetch(`articles/${file}`);

      if (!response.ok) continue;

      const article = await response.json();
      articles.push(article);

    } catch (error) {
      console.error("Erreur :", file, error);
    }
  }

  displayArticles();
}

function displayArticles() {
  articlesContainer.replaceChildren();

  const filteredArticles = articles.filter(article => {
    if (currentTag === "all") return true;

    return article.tags?.includes(currentTag);
  });

  if (filteredArticles.length === 0) {
    articlesContainer.textContent = "Aucun article dans cette catégorie.";
    return;
  }

  filteredArticles.forEach(article => {
    const card = document.createElement("div");
    card.className = "article-card";

    const title = document.createElement("h3");
    title.textContent = article.title;

    const description = document.createElement("p");
    description.textContent = article.description;

    const tags = document.createElement("p");
    tags.className = "meta";
    tags.textContent = (article.tags || []).join(" • ");

    card.append(title, description, tags);

    card.addEventListener("click", () => openArticle(article));

    articlesContainer.appendChild(card);
  });
}

// Gestion des filtres
document.querySelectorAll("[data-tag]").forEach(button => {
  button.addEventListener("click", () => {
    currentTag = button.dataset.tag;

    document.querySelectorAll("[data-tag]").forEach(btn => {
      btn.classList.toggle("active", btn === button);
    });

    displayArticles();
  });
});

function openArticle(article) {
  document.getElementById("article-list").hidden = true;
  reader.hidden = false;
  articleContent.replaceChildren();

  const title = document.createElement("h1");
  title.textContent = article.title;
  articleContent.appendChild(title);

  for (const block of article.content || []) {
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
  document.getElementById("article-list").hidden = false;
  window.scrollTo(0, 0);
});

loadArticles();
