const mysql = require(`mysql2`);

const db = mysql.createConnection({
    host: `localhost`,
    user:`root`,
    password:``,
    database:`kuenda_servicos`
});


module.exports=db;