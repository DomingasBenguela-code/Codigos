const db = require('../db');

/* REGISTAR */

exports.registar = (req,res)=>{


    const {
        nome,
        email,
        senha,
        tipo
    } = req.body;

    const sql =
    `INSERT INTO usuarios
    (nome,email,senha,tipo)
    VALUES(?,?,?,?)`;

    db.query(
        sql,
        [nome,email,senha,tipo],
        (err,result)=>{

            if(err){

                console.log(err);

                return res.json({ 
                    sucesso:false
                });
              
            }

            res.json({
                sucesso:true
            });

        }
    );

};


/* LOGIN */

exports.login = (req,res)=>{

    const {
        email,
        senha
    } = req.body;

    const sql =
    `SELECT *
    FROM usuarios
    WHERE email=? AND senha=?`;

    db.query(
        sql,
        [email,senha],
        (err,result)=>{

            if(err){
                return
                 res.status(500)
                .json(err);
            }

            if(result.length>0){
                const usuario = result[0];

                return res.json({
                    sucesso:true,
                    usuario:{
                        id:usuario.id,
                        nome:usuario.nome,
                        email:usuario.email
                    }
                });
                

            }else{

                res.status(401).json({ mensagem:
                    "Email ou senha invalidos"});

            }
 
        }
    );

};