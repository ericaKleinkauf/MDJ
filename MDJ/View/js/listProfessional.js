let container = document.querySelector("#containerScreen");

let allArticles = [];



async function loadArticles() {
  try {
    const token = localStorage.getItem("token");
    const res = await fetch("http://localhost:3000/api/articles", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      credentials: "include",
    });
    if (!res.ok) throw new Error("Erro ao carregar artigos");

    allArticles = await res.json();
    renderArticles(allArticles);
  } catch (error) {
    console.error("Erro ao carregar artigos:", error);
    container.innerHTML = `<p style="color: red;">Erro ao carregar os artigos.</p>`;
  }
}


async function renderArticles(articles){
   const profarticles = articles.filter(article => article.category === "profissional")

    profarticles.forEach(article => {
        const card = document.createElement("button");
        card.classList.add("aba");

        card.innerHTML = `
       
        <h3>${article.titleArticle}</h3>
      <p>${article.descArticle}</p>
      <div class="author">${localStorage.getItem("userId")}</div>
        `
                  card.addEventListener("click", () => {
      window.location.href = `./artigos.html?id=${article.id}`; 
    });

        container.appendChild(card);
    })

}

window.addEventListener("DOMContentLoaded", loadArticles);
