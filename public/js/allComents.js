const baseLista = document.getElementById('lista_comentarios');
const parrafoError = document.getElementById('parrafo');

document.addEventListener('DOMContentLoaded', async (e) =>{
       parrafoError.textContent = '';
       const respuesta = await fetch('/api/coments');
       if(respuesta.ok){
        try {
            const resultado = await respuesta.json();
            let fragment = ""; //trucatzo para no hacer chambear tanto al navegador re-renderizando
            resultado.forEach((element) => {
            fragment += `
            <li>
                <strong>${element.username}</strong>: ${element.contenido}
            </li>
            `;
            });
            baseLista.innerHTML = fragment;
        } catch (error) {
            console.error(`tenemos un: ${error.message}`);
        }
       }else{
          try {
            const resultado = await respuesta.text();
            parrafoError.textContent = resultado;
          } catch (error) {
            console.error(`tenemos un: ${error.message}`);
          }
       }
});