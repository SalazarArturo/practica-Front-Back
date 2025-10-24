const nuevoUsuarioController = require('../controllers/nuevoUsuarioController.js');

function enrutarDatos(req, res){
    nuevoUsuarioController(req, res);
}
module.exports = enrutarDatos;
