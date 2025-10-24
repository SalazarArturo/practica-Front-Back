const formulario = document.getElementById('login');

const username = document.getElementById('inp_username');
const password = document.getElementById('inp_password');

const divUsername = document.getElementById('msj_error_username');
const divPassword = document.getElementById('msj_error_password');

formulario.addEventListener('submit', async (e) =>{
    e.preventDefault();

    divUsername.textContent = '';
    divPassword.textContent = '';

    let bandera = true;

    if(!validarUsername(username.value)){
        bandera = false;
    }
    if(!validarPassword(password.value)){
        bandera = false;
    }
    if(bandera){
        //listo pa mandar al back
        const credenciales = {
            "usuario": username.value,
            "password": password.value
        }
        const response = await fetch('/login', {
            "method": "POST",
            "headers": {"Content-type": "application/json"},
            "body": JSON.stringify(credenciales)
        });
        if(response.ok){
            try {
                const objeto = await response.json();
                console.log(objeto.mensaje)
                window.location.href = '/comentarios' //"get al endpoint protegido"
            } catch (error) {
                console.log(error.message);    
            }
            
        }else{
            try {
                const objeto = await response.json();
                console.log(objeto.mensaje)
            } catch (error) {
                console.log(error.message);    
            }
        }
    }

});

function validarUsername(username){
    if(username.trim() === ''){
        divUsername.style.color = 'red';
        divUsername.textContent = 'introduzca un username porfavor';
        return false;
    }
    return true;
}

function validarPassword(password){
    if(password.trim() === ''){
        divPassword.style.color = 'red';
        divPassword.textContent = 'introduzca su clave porfavor';
        return false;
    }
    return true;
}