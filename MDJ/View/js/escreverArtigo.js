let criarBtn = document.querySelector("#botaoCriaArtigo");


const inputTitulo = document.querySelector("#titulo");
const inputDescricao = document.querySelector("#descricao");
const inputConteudo = document.querySelector("#conteudo");

const tituloPreview = document.querySelector("#tituloPreview");
const descricaoPreview = document.querySelector("#descricaoPreview");
const conteudoPreview = document.querySelector("#conteudoPreview");

inputTitulo.addEventListener("input", () => {
  tituloPreview.textContent = inputTitulo.value || "Título do Artigo";
});

inputDescricao.addEventListener("input", () => {
  if (descricaoPreview) {
    descricaoPreview.textContent = inputDescricao.value || "Descrição aparecerá aqui.";
  }
});

inputConteudo.addEventListener("input", () => {
  conteudoPreview.textContent = inputConteudo.value || "O conteúdo do artigo será exibido aqui.";
});

criarBtn.addEventListener("click", async (e) => {
    e.preventDefault();
    const titulo = document.querySelector("#titulo").value;
    const descricao = document.querySelector("#descricao").value;
    const conteudo = document.querySelector("#conteudo").value;
    const categoria = document.querySelector("#categoria").value;

    


   if (titulo === "" || descricao === "" || conteudo === ""){
        alert("Por favor, preencha todos os campos!");
        return;
    }
    if(categoria === "") {
        alert("Por favor, selecione uma categoria!");
        return;
    }

    const token = localStorage.getItem("token");

    try {
        const res = await fetch("http://localhost:3000/api/articles", {
            method: "POST",
             headers: {
             "Content-Type": "application/json",
             "Authorization": `Bearer ${token}` 
            },
            credentials: 'include',
            body: JSON.stringify({
                title: titulo,
                 description: descricao,
                 content: conteudo,
                 author: localStorage.getItem("userId"),
                category: categoria
            }) 

            })  
        if (res.ok) {
            const artigoCriado = await res.json();
               localStorage.setItem("ultimoArtigo", JSON.stringify(artigoCriado));
            alert("Artigo publicado com sucesso!");
             if (categoria === "profissional") {
             window.location.href = "./tela-profissional.html";
             } else if (categoria === "financeiro") {
             window.location.href = "./tela-financeiro.html";
             } else if (categoria === "pessoal") {
             window.location.href = "./tela-pessoal.html";
             }
        } else {
            const data = await res.json();
            alert(data.message || "Erro ao publicar artigo");
        }
    } catch (error) {
        alert("Erro na requisição: " + error.message);
    }
})

