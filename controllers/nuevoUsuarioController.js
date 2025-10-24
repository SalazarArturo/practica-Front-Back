const conexionBd = require('../utils/db.js');
const bcrypt = require('bcrypt');

async function filtrarDatos(req, res){ //claro aqui se deberia volver a validar los campos enviados ...

    const bodyRequest = req.body;
    try {
        const contraEncriptada = await bcrypt.hash(bodyRequest.password, 10);
        const query = `
            INSERT INTO usuarios (nombre, apellido, username, email, password_hash)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING usuario_id, nombre, apellido, username, email, fecha_registro
        `;
        const values = [bodyRequest.nombre, bodyRequest.apellido, bodyRequest.username, bodyRequest.email, contraEncriptada];
        const result = await conexionBd.query(query, values);

        res.setHeader('Content-type', 'application/json');
        res.status(200);
        res.send(JSON.stringify({
            "mensaje": "usuario creado correctamentewww",
            "usuario": result.rows[0]
        }));
        console.log(`Nuevo usuario creado: ${result.rows[0].username}`);

    } catch (error) {
        res.status(500);
        res.send(`hubo un error de parte del servidor: ${error}`);
    }
}
module.exports = filtrarDatos;