const logOutController = require('../controllers/logOutController.js');

function enrutarReq(req, res){
    logOutController(req, res)
}
module.exports = enrutarReq;