const express = require(`express`);
const cors = require(`cors`);
const db= require(`./db`);
const path= require(`path`);

const usuariosRoutes = require(`./routes/usuariosRoutes`);
const produtosRoutes = require(`./routes/produtosRoutes`);
const historicoRoutes = require(`./routes/historicoRoutes`);

const app = express();

app.use(cors({
    origin: "*", 
    methods:["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());

app.use(`/usuarios`, usuariosRoutes);
app.use(`/produtos`, produtosRoutes);
app.use(`/historico`, historicoRoutes);

app.use(`/uploads`, express.static(path.join(__dirname,`uploads`)));

app.get(`/`, (req, res) => {
    res.send(`API KUENDA PRO ONLINE`);
});

app.listen(3000, () => {
    console.log("===============");
    console.log("== BACKEND ONLINE NA PORTA 3000 ===");
    console.log("================");
});

db.connect((err) => {
    if (err){
        console.error("Erro na Base de Dados:", err.message);
    } else{ 
    console.log("MySQL conectado com sucesso!");
    }

});