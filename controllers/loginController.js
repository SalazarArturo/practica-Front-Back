const conexionBd = require('../utils/db.js');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

async function revisarCredenciales(req, res){
    const bodyRequest = req.body;
    try {
        const result = await conexionBd.query('SELECT usuario_id, username, password_hash FROM usuarios WHERE username = $1',
            [bodyRequest.usuario]
        );
        if(result.rows.length === 0){ //si viene por aqui es que no se encontro al usuario y mandamos un objeto json al front con un mensaje
            return res.status(401).set("Content-type","application/json").send(JSON.stringify({
                "mensaje": "Usuario no encontrado"
            }));
        }
        const user = result.rows[0]; //pero si llega hasta aqui es que efectivamente hay un usuario con el username indicado en el front, ahora lo que hacemos es comparar la clave
        const test = await bcrypt.compare(bodyRequest.password, user.password_hash);
        if(!test){
            return res.status(401).set("Content-type","application/json").send(JSON.stringify({
                "mensaje": "clave incorrecta"
            }));
        }
        //si llega hasta aqui pues es donde generamos el token
        const token = jwt.sign({ //esto es el payload "id": y "username":
            "id": user.usuario_id,
            "username": user.username,
        }, 'esta-es-una-palabra-secreta-esto-nunca-se-debe-hacer-osea-colocar-el-secret-key-en-el-codigo-pelau',{
            "expiresIn": '1h'
        });
        res.cookie('access',token,{
          "httpOnly": true, //la cookie solo se puede acceder en el servidor
          "sameSite": 'strict',
          "maxAge" : 1000 * 60 * 60 //una hora de vida  
        });
        res.status(200);
        res.set("Content-type","application/json");
        res.send(JSON.stringify({
            "mensaje": `sesion iniciada: ${user.username}`
        }));
        
    } catch (error) {
        console.log(error.message); //nunca mandar esto al front 
    }
    
}
module.exports = revisarCredenciales;