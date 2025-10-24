const loginController = require('../controllers/loginController.js');

function enviarCredenciales(req, res){
    loginController(req, res);
}
module.exports = enviarCredenciales;