const bd = require('../utils/db');
async function getComentarios(req, res){
    try {
        const result = await bd.query(`SELECT
        c.contenido,
        u.username
        FROM comentarios c
        INNER JOIN usuarios u
        ON c.usuario_id = u.usuario_id;`);
        
        res.status(200)
        .set('Content-type', 'application/json')
        .send(JSON.stringify(result.rows)) //esto devuelve un array de tipo json (resultados de la consulta en un array[{}])

    } catch (error) {
        console.error(`Error al obtener los comentarios: ${error.message}`);
        res.status(500)
        .send('Error al obtener los comentarios');
    }
}
module.exports = getComentarios