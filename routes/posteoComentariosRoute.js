const posteoController = require('../controllers/posteoComentariosController.js');
function enrutarComentario(req, res){
    posteoController(req, res);
}
module.exports = enrutarComentario;