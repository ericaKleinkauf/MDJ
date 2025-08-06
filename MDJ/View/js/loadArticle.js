    async function loadArticle() {
      const params = new URLSearchParams(window.location.search);
      const articleId = params.get("id");

      if (!articleId) {
        document.body.innerHTML = "<p>Artigo não especificado.</p>";
        return;
      }

      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`http://localhost:3000/api/articles/${articleId}`, {
            method: 'GET',
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          credentials: "include",
        });

        if (!res.ok) throw new Error("Erro ao carregar artigo");

        const article = await res.json();
        document.getElementById("author").innerText = article.autor.userName;
        document.getElementById("title").innerText = article.titleArticle;
        document.getElementById("description").innerText = article.descArticle;
        document.getElementById("content").innerHTML = article.contentArticle; 
        
        const img = document.getElementById("autorPic");
        const profilePic = article.autor.profilePic;

        if (profilePic.startsWith("data:")) {
             img.src = profilePic;
        } else if (profilePic.startsWith("http")) {
         img.src = profilePic;
        } else {
        img.src = "data:image/jpeg;base64," + profilePic;
        }


      } catch (error) {
        console.error(error);
        document.body.innerHTML = "<p style='color:red'>Erro ao carregar o artigo.</p>";
      }
    }

    window.addEventListener("DOMContentLoaded", loadArticle);