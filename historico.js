async function carregarHistorico() {
    const container = document.getElementById("historico-container");
    if(!container) return;

    const usuarioId = localStorage.getItem("usuario_id");

    if(!usuarioId) {
        container.innerHTML = "<p>Por favor, faça login para ver o seu histórico.</p>";
        return;
    }
     try{

        const resposta = await fetch(`http://localhost:3000/historico/${usuarioId}`);
        const dados = await resposta.json();

        container.innerHTML = "";

        if(!dados.sucesso || dados.historico.length === 0){
            container.innerHTML = "<p style='color:gray; padding: 20px;'>Ainda não tem nenhuma atividade registada no seu histórico.</p>";
            return;
        }
        dados. historico.forEach(item => {
            const card = document.createElement("div");
            card.className = "produto-card";

            card.innerHTML= `
            <h3>${item.servico_nome || item.produto_nome}</h3>
            <p><strong>Data:</strong> ${new Date(item.data_atividade).toLocalDateString(`pt-PT`)}</p>
            <p><strong>Status:</strong> <span class="status-${item.status.toLowerCase()}">${item.status}</span></p>
            <span class= "produto-preco"> Total: ${item.preco || 0} Kz</span>
            `;
            container.appendChild(card);
        });

     }catch (erro){
        console.error("Erro ao carregar o histórico:", erro);
        container.innerHTML = "<p style='color:red; padding:20px;'>Errro ao ligar ao servidor para carregar o histórico.</p>";
     }
    
}

window.carregarHistorico= carregarHistorico;