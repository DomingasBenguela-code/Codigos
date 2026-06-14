const db = require('../db');


/* LISTAR */

exports.listar = (req,res)=>{

    db.query(
        'SELECT * FROM produtos',
        (err,result)=>{

            if(err){

                return res
                .status(500)
                .json(err);

            }

            res.json(result);

        }
    );

};


/* ADICIONAR */



exports.adicionar = async (req,res)=>{
    try{ 
        console.log("=== NOVA REQUISIÇÃO ===");
    console.log("Body:", req.body);
console.log("file:", req.file);


    const {
        nome, descricao, preco, usuario_id } = req.body;

    const imagem = req.file ? req.file.filename : null;

    const sql =
    `INSERT INTO produtos
    (nome,descricao,preco,imagem,usuario_id)
    VALUES(?,?,?,?,?)`;

    db.query(
        sql,[ nome, descricao, preco, imagem, usuario_id], (err,result) => {
            if (err) {
                console.error("Erro ao inserir no MySQL:", err);

                return res.status(500).json({ erro: "Erro ao guardar no banco de dados."});
            }

            return res.status(200).json({mensagem:"Produto adicionado com sucesso!"});
             });

            }catch (error) {
                console.error("Erro interno no controller:", error);
                return res.status(500).json({erro: "Erro interno no servidor."});

            

        }
    

};