const db = require(`../db`);

exports.obterHistoricoPorUsuario = (req, res)=> {
    const { usuarioId} = req.params;

    const query = `SELECT id, servico_nome, produtos_nome, data_atividade, status, preco
    FROM historico
    WHERE usuario_id = ?
    ORDER BY data_atividade DESC
    `;

    db.query(query, [usuarioId], (erro, resultado) =>{
        if (erro){
            console.error("Erro ao consultar a tabela historico:", erro);
            return res.status(500).json({
                sucesso: false,
                mensagem: "Erro interno do servidor ao procurar o historico."
            });
        }

        return res.status(200).json({
            sucesso: true,
            historico: resultados
        });
    });
};