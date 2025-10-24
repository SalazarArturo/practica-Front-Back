
const dbConexion = require('../utils/db.js');
async function insertarComentario(req, res){
    const comentario = req.body;
    const idUsuario = req.usuario.id;
    try {
        const result = await dbConexion.query('INSERT INTO comentarios (usuario_id, contenido) VALUES ($1, $2)',
            [idUsuario, comentario.contenido]
        );
       res.status(200).set("Content-type", "application/json").send(JSON.stringify({
            "mensaje": "Comentario realizado exitosamente"
       }));
       console.log(`comentario del usuario: ${req.usuario.username} realizado exitosamente`);
    } catch (error) {
        res.status(500).send('Error en el servidor al guardar comentario');
    }
}
module.exports = insertarComentario;