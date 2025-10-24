const formulario = document.getElementById('formulario');
const comentario = document.getElementById('text_inp');
const divMsjComentario = document.getElementById('msj_error_comentario');

formulario.addEventListener('submit', async (e) =>{
    e.preventDefault()
    divMsjComentario.innerHTML = '';
    let bandera = true;

    if(!validarComentario(comentario.value)){
        bandera = false;
    }
    if(bandera){
        const texto = {
            "contenido" : comentario.value
        };
        const solicitud = await fetch('/comentarios',{
            "method": "POST",
            "headers": {"Content-type": "application/json"},
            "body": JSON.stringify(texto)
        });
        if(solicitud.ok){
            try {
                const respuesta = await solicitud.json();
                const parrafo = document.createElement('p');
                parrafo.style.color = 'green';
                parrafo.textContent = `${respuesta.mensaje}`;
                divMsjComentario.appendChild(parrafo);
            } catch (error) {
                console.log(`pasa que: ${error.message}`);
            }
        }else{
            try {
                const respuesta = await solicitud.text();
                const parrafo = document.createElement('p');
                parrafo.style.color = 'red';
                parrafo.textContent = `${respuesta}`;
                divMsjComentario.appendChild(parrafo);
            } catch (error) {
                console.log(`pasa que: ${error.message}`);
            }
        }

    }

});

function validarComentario(texto){
    if(texto.trim() === ''){
        const parrafo = document.createElement('p');
        parrafo.style.color = 'red';
        parrafo.textContent = 'No puede enviar un comentario vacio';
        divMsjComentario.appendChild(parrafo);
        return false;
    }
    return true;
}