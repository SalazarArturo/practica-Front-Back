const jwt = require('jsonwebtoken');

function validarTokenDeCookieMiddleware(req, res, next){
    const token = req.cookies.access;
    if(!token){ //si token = false quiere decir que no se ha creado y el camba tiene que logearse 
       return res.redirect('html/registroForm.html');
    }
    try { //si existe el token entonces lo verificamos
        const payloadPelada = jwt.verify(token,'esta-es-una-palabra-secreta-esto-nunca-se-debe-hacer-osea-colocar-el-secret-key-en-el-codigo-pelau');
        req.usuario = payloadPelada; //extendemos con una nueva propiedad al objeto req, para despues usar ese payload
        next();
    } catch (error) {
        console.log(`error en la verificacion: ${error.message}`)
        return res.redirect('html/registroForm.html');
    }
}
module.exports = validarTokenDeCookieMiddleware