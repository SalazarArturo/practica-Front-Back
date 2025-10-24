const allComentsController = require('../controllers/allComentsController.js');
function enrutarRequestGetComents(req, res){
    allComentsController(req, res);
}
module.exports = enrutarRequestGetComents;