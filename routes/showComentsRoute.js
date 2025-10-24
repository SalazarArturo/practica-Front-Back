const showComentsController = require('../controllers/showComentsController');
function enrutarReq(req, res){
    showComentsController(req, res);
}
module.exports = enrutarReq