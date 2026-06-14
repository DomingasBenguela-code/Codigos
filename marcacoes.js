function efetuarMarcacoes(servicoNome, precoServico){
    console.log("A tentar agendar:", servicoNome);

    const usuarioId = localStorage.getItem("usuario_id");
    if (!usuario) {
        alert("Por favor, faça o login para conseguir agendar um serviço.");
        if(typeof window.mostrar === 'function') {
            window.mostrar('login');
        }
        return;
    }

    alert(`Sucesso! O serviço"${servicoNome}" (${procoServico} Kz) foi agendado com êxito.`);

    if (typeof window.mostrar === 'function'){
        window.mostrar('historico');
    }
}

window.efetuarMarcacao = efetuarMarcacao;