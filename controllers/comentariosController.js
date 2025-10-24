
const path = require('path');

function controladorComents(req, res){

    console.log(`payload del usuario logeado: ${req.usuario.username}`);
    //y aqui servimos la vista/pag protegida
    res.sendFile(path.join(__dirname, '../views/comentarios.html'));
}
module.exports = controladorComents;