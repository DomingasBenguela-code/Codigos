async function adicionarProduto(){
    alert("NOVA VERSAO CORRRIGIDA");
    try{ 
console.log("1");
 const nome = document.getElementById("nomeProduto").value;
 const descricao= document.getElementById("descricaoProduto").value;
 const preco= document.getElementById("precoProduto").value;

 const imagem= document.getElementById("imagemProduto").files[0];

 console.log("Nome:", nome);
 console.log("Descrição:", descricao);
 console.log("Preço:",preco);
 console.log("Imagem capturada:",imagem);

 const usuario_id = localStorage.getItem("usuario_id");
 if(!usuario_id){
    alert("Faça login novamente.");
    window.location.href ="index.html";
    return;
 }

const formData = new FormData();
formData.append("usuario_id", usuario_id);
formData.append("nome", nome);
formData.append("descricao", descricao);
formData.append("preco", preco);

if (imagem){
    formData.append("imagem", imagem);
    console.log("Arquivo anexado:", imagem.name);
}
console.log("Dados preparados. A enviar...");
 

const resposta = await fetch(
    "http://localhost:3000/produtos/adicionar",{
        method: "POST",
        body:formData
    }
);

const dados = await resposta.json();
console.log("3");
console.log(dados);

if(resposta.ok){ 
alert("Produto adicionado com sucesso!");

} else {
    alert("Erro ao adicionar produto!");
    if (typeof listarProdutos === "function") listarProdutos();
 }
} catch (erro){ 
    console.error(erro);
    alert("Erro: " + erro.message);
 }
}

async function listarProdutos() {
    try{
        console.log("A buscar produtos do banco...");
        const resposta = await fetch("http://localhost:3000/produtos");
        const produtos = await resposta.json();
        console.log("Produtos recebidos:", produtos);

        const container = document.getElementById("lista-produtos");
        if (!container){
            console.error("Não encontrei o container HTML com id=`lista-produtos`");
            return;
        }

        container.innerHTML = "";

        if (!produtos || produtos.lenght === 0){
            containner.innerHTML = "<p style=`color: gray; padding: 20px;`>Nenhum produto cadastrado.</p>";
            return;
        }

        produtos.forEach(prod =>{
            const card = document.createElement("div");
            card.className = "produto-card";

            let caminhoLimpo = prod.imagem ? prod.imagem.replace(/\\/g, `/`) : ``;

               let urlImagem = ``;
               if (caminhoLimpo){
                urlImagem = caminhoLimpo.startsWith(`uploads/`)
                ? `http://localhost:3000/${caminhoLimpo}`
                : `http://localhost:3000/uploads/${caminhoLimpo}`;
               } else{
                urlImagem = `http://placehold.co/150`;
               }

            card.innerHTML = `
            <img src="${urlImagem}" alt="${prod.nome}" class="produto-img">
            <h3>${prod.nome}</h3>
            <p>${prod.descricao || ``}</p>
            <span class = "produto-preco"> Preço: ${prod.preco} Kz</span>
            `;
            container.appendChild(card);

        });
    
    }catch (erro){
        console.error("Erro ao listar produtos no ecrã:", erro);
    }
}

document.addEventListener("DOMContentLoaded", listarProdutos);