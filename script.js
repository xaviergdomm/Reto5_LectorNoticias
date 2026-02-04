const newsContainer = document.getElementById('news-container');
const refreshBtn = document.getElementById('refresh');

const API_KEY = "9e8032976d74affc6885cc78d8078741";
const API_URL = `https://gnews.io/api/v4/top-headlines?lang=es&country=mx&max=5&apikey=${API_KEY}`;

async function fetchNews() {
  newsContainer.innerHTML = "<p>Cargando noticias...</p>";

  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Error al obtener las noticias");
    
    const data = await response.json();

    if (data.articles.length === 0) {
      newsContainer.innerHTML = "<p>No hay noticias disponibles.</p>";
      return;
    }

    showNews(data.articles);
  } catch (error) {
    newsContainer.innerHTML = "<p>No se pudieron cargar las noticias. Intenta nuevamente.</p>";
    console.error(error);
  }
}

function showNews(articles) {
  newsContainer.innerHTML = "";
  articles.forEach(article => {
    const div = document.createElement("div");
    div.classList.add("article");
    div.innerHTML = `
      <h2>${article.title}</h2>
      <p>${article.description || "Sin descripción disponible."}</p>
      <a href="${article.url}" target="_blank">Leer noticia completa</a>
    `;
    newsContainer.appendChild(div);
  });
}

refreshBtn.addEventListener("click", fetchNews);
fetchNews();
