/* REGISTAR */

async function registar(){


    const nome =
    document.getElementById(
        'nome'
    ).value;


    const email =
    document.getElementById(
        'email'
    ).value;

    const senha =
    document.getElementById(
        'senha'
    ).value;

    const tipo =
    document.getElementById(
        'tipo'
    ).value;

    console.log("2 antes fetch")

    try{ 

    const resposta =
    await fetch(API + `/usuarios/registar`,
        
        {

            method:'POST',

            headers:{
                'Content-Type':
                'application/json'
            },

            body:JSON.stringify({

                nome,
                email,
                senha,
                tipo

       })

        }
    );

    console.log("3 fetch ok");

    const dados =
    await resposta.json();

    console.log(dados);

    alert(
        "RESPOSTA RECEBIDA"
    );

}catch(erro){

    console.error("ERRO:", erro);

    alert(erro.message);

  }

}       


/* LOGIN */

async function login(e){

 if (e && e.preventDefault) e.preventDefault();  

    const email = document.getElementById('loginEmail').value;
    const senha = document.getElementById('loginSenha').value;

    if(!email|| !senha){
        alert("Por favor, preencha todos os campos.");
        return;
    }

    try{
        const resposta = await fetch("http://localhost:3000/usuarios/login",{
         method:'POST',
        headers:{
                'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email, senha})
    
    });

    const dados = await resposta.json();
    console.log("Resposta do login:", dados);

    if (resposta.ok && dados.sucesso) {
        localStorage.setItem("usuario_id", dados.usuarioId);
        alert("Login efetuado com sucesso!");

        if (typeof window.mostrar === 'function'){
            window.mostrar(`inicio`)
        }

    } else{
        alert(dados.mensagem || "Erro ao fazer login. Verifique os dados.");
    }

   } catch (erro) { 
    console.error("Erro na requisição de login:", erro);
    alert("Não foi possivel conectar ao servidor.");

   }
}

           
window.login = login;

