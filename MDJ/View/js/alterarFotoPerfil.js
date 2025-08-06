
//Imports do form e dos IDS
const form = document.querySelector("form");
const input = document.getElementById("file");
const dropzone = document.getElementById("drop-zone");
const text = document.getElementById("text");
const image = document.getElementById("fotoImg");

//Let para alterar a imagem selecionada futuramente
let novaFoto = "";
let fotoPadrao = "./img/fotoPadrao.png"


//Evento para restaurar a imagem que a pessoa selecionou
window.addEventListener("DOMContentLoaded", async () => {
    const salva = localStorage.getItem("novaFoto");
    if (salva) {
        image.src = salva;
        novaFoto = salva; // garante que a variável tenha valor
    } else {
        try {

      const userId = localStorage.getItem("userId");
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:3000/api/user/${userId}`, {
        headers: { "Authorization": `Bearer ${token}` },
        credentials: "include",
      });
      if (res.ok) {
        const user = await res.json();
        image.src = user.profilePic || fotoPadrao;
        novaFoto = user.profilePic || fotoPadrao;
      } else {
        image.src = fotoPadrao;
      }
    } catch {
      image.src = fotoPadrao;
    }
}
});

//Função para quando estiver interagindo com a área de seleção de imagem
function onEnter() {
    form.classList.add("active");
}

//Função para quando não estiver interagindo com a área de seleção de imagem
function onLeave() {
    form.classList.remove("active");
}

//Adiciona enventos ao clicar, soltar, terminar e sair da área de seleção de imagem, chamando as funções "onEnter" e "onLeave" criadas anteriormente
form.addEventListener("dragenter", onEnter);
form.addEventListener("drop", onLeave);
form.addEventListener("dragend", onLeave);
form.addEventListener("dragleave", onLeave);

//Evento para escolha de imagem, caso o input tenha 1 ou + fotos (de formatps JPEG, JPG ou PNG), o evento irá puxar o arquivo de índice 0
input.addEventListener("change", () => {
    if (input.files.length > 0) {
        const type = input.files[0].type;
        const formats = ["image/jpeg", "image/jpg", "image/png"];

        //Caso a imagem não possua algum dos formatos indicados a cima, será enviado um alerta
        if (!formats.includes(type)) {
            alert("Selecione um arquivo PNG, JPEG ou JPG");
            return;
        }

        //Leitor da imagem escolhida pelo usuário
        const reader = new FileReader();
        //Função para evento após leitura do arquivo
        reader.onload = function (e) {
            novaFoto = e.target.result; //Informações da foto serão armazenadas em "novaFoto"
            image.src = novaFoto; //Atualiza a imagem carregada no site
            localStorage.setItem("novaFoto", novaFoto); //Deixa a imagem salva mesmo após novo carregamento do site

            //Procura uma imagem com o id "#cover no "drop-zone"
            const oldImg = document.querySelector("#cover");
            //Se tiver, será removido
            if (oldImg) {
                dropzone.removeChild(oldImg)
            };

            //Cria o elemento "img", adicionando "#cover" em seu ID, troca o atual src pelo salvo em "novaFoto", retira o texto salvo na "drop-zone" e, por fim, mostra uma prévia da foto
            const img = document.createElement("img");
            img.id = "cover";
            img.src = novaFoto;
            text.innerHTML = "";
            dropzone.appendChild(img);
        };

        reader.readAsDataURL(input.files[0]); //Isto converte a imagem em texto, para que seja lido pelo localStorage e fique salvo mesmo após recarregar a página
    }
});

//Função para remover foto de perfil
function removerFoto() {
    if (image.src.includes("fotoPadrao.png")) {
        image.src = novaFoto;
    } else {
        image.src = fotoPadrao;
        novaFoto = fotoPadrao;

        localStorage.setItem("novaFoto", novaFoto);
    }
}

const btnSalvar = document.getElementById("botao");  
btnSalvar.addEventListener("click", async (e) => {//Função para salvar as alterações no banco de dados
    e.preventDefault();

      const profilePic = localStorage.getItem("novaFoto")  //Seleciona a nova foto
     const userName = document.querySelector("#nome").value; //Seleciona o novo nome
      const userEmail = document.querySelector("#email").value; //Seleciona o novo Email
      const userId = localStorage.getItem("userId");  //Localiza o ID

      console.log(userId)
    try {
        const token = localStorage.getItem("token"); //Chama a Token de acesso
        const res = await fetch(`http://localhost:3000/api/user/${userId}`, { //Conecta com o banco de dados
            method: 'PUT', //utiliza o método para atualizar
          headers: {
            "Content-Type": "application/json", //Determina que o tipo do contéudo será JSON.
            "Authorization": `Bearer ${token}` //Autoriza o acesso com a Token
          },
          credentials: "include", 
          body: JSON.stringify({ //Envia ao banco as novas informações
              userName,
              userEmail,
              profilePic,
             }),
          })

        if (!res.ok) throw new Error("Erro ao atualizar usuário");

      } catch (error) {
        console.error(error);
        alert(error)
      }
    });


const btnDelete = document.getElementById("excluir")
const confirmModal = document.getElementById("confirmModal");
const confirmDelete = document.getElementById("confirmDelete");
const cancelDelete = document.getElementById("cancelDelete");

btnDelete.addEventListener("click", () => {
  confirmModal.style.display = "block"; // Mostrar o modal
});

cancelDelete.addEventListener("click", () => {
  confirmModal.style.display = "none"; // Esconder o modal
});

confirmDelete.addEventListener("click", async () => {
  confirmModal.style.display = "none"; // Esconder o modal

  try {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");  
    const res = await fetch(`http://localhost:3000/api/user/${userId}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      credentials: "include"
    });

    if (!res.ok) throw new Error("Erro ao deletar usuário");
    
    alert("Usuário deletado com sucesso!");

    window.location.href = "../index.html";

  } catch (error) {
    console.error(error);
    alert("Erro ao deletar usuário.");
  }
});