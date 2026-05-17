import express from 'express';

const servidor = express();

servidor.use(express.static("public"));

servidor.use(express.urlencoded({
    extended: true
}));

let porto = 8080;

servidor.listen(porto, function () {
    console.log('Servidor a ser executado em http://localhost:' + porto + '/');
});

servidor.get('/', function (req, res) {
    res.sendFile('index.html', { root: 'public' });
});
