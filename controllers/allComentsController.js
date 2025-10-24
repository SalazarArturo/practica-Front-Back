const path = require('path');
function getAllComents(req, res){
     console.log(`redirigiendo a allComents a usuario: ${req.usuario.username}`);
        //y aqui servimos la vista/pag protegida
        res.sendFile(path.join(__dirname, '../views/allComents.html'));
}
module.exports = getAllComents;