function mostrar(idTela){
    console.log("A mudar para tela:", idTela);

    document.querySelectorAll(
        '.pagina').forEach(secao => secao{
            secao.style.display= `none`;
        });

        const teladestino = document.getElementById(idTela);
        if(telaDestino){
            telaDestino.style.display= `block`;
        } else{
            console.error(`Error: A tela com o ID "${idTela}" não foi encontrada no HTML.`);
        }

        if(idTela === `produtos`&& typeof listarProdutos === `function`){
            listarProdutos();

        }

        if (idTela === `historico` && typeof carregarHistorico === `function`){
            carregarHistorico();
        }
            
        }
        window.mostrar = mostrar;

        document.addEventListener("DOMContentLoaded", () =>{
            mostrar(`inicio`);
        });