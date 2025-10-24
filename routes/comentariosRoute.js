const comentariosController = require('../controllers/comentariosController.js');
function enrutarReq(req, res){
    comentariosController(req, res);
}
module.exports = enrutarReq;