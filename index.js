const capsulaExpress = require('express');
const cookieParser = require('cookie-parser');

const enrutarDatos = require('./routes/nuevoUsuarioRoute.js');
const enrutarCredenciales = require('./routes/loginRoute.js');
const enrutarAComentarios = require('./routes/comentariosRoute.js');
const authorizedMiddleware = require('./utils/authorized.js');
const enrutarPosteo = require('./routes/posteoComentariosRoute.js');
const enrutarViewAllComents = require('./routes/enrutarAllComents.js');
const showComentsRoute = require('./routes/showComentsRoute.js');
const logOutRoute = require('./routes/logOutRoute.js');

const app = capsulaExpress();

app.use(capsulaExpress.static('public')); //middleware para servir todo el contenido estatico de la pag
app.use(cookieParser()) 
app.use(capsulaExpress.json()); //otro middleware para parsear los request que nos lleguen del cliente a json

app.post('/nuevoUsuario', (req, res) =>{
    enrutarDatos(req, res);
});
app.post('/login', (req, res) =>{
    enrutarCredenciales(req,res);
});
app.get('/comentarios', authorizedMiddleware, (req, res) =>{ //rutas protegidas
    enrutarAComentarios(req, res);
});
app.post('/comentarios', authorizedMiddleware, (req, res) =>{
    enrutarPosteo(req, res);
});
app.get('/allComents', authorizedMiddleware, (req, res) =>{
    enrutarViewAllComents(req, res);
});
app.get('/api/coments', authorizedMiddleware, (req, res) =>{
    showComentsRoute(req, res);
});
app.get('/logout', authorizedMiddleware, (req, res) =>{
    logOutRoute(req, res);
});
app.listen(3000,() =>{
    console.log('app is running on port 3000');
});