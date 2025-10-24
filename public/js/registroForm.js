const formulario = document.getElementById('formulario');

const inpNombre = document.getElementById('name_inp');
const inpApellido = document.getElementById('apellido_inp');
const inpUsername = document.getElementById('user_name_inp');
const inpPassword = document.getElementById('password_inp');
const inpEmail = document.getElementById('email_inp');

const msjErrorNombre = document.getElementById('msj_error_nombre');
const msjErrorApellido = document.getElementById('msj_error_apellido');
const msjErrorUsername = document.getElementById('msj_error_username');
const msjErrorPassword = document.getElementById('msj_error_password');
const msjErrorEmail = document.getElementById('msj_error_email');
const msjBack = document.getElementById('msj_backend');

formulario.addEventListener('submit', async (e) =>{

    e.preventDefault();

    msjErrorNombre.innerHTML = '';
    msjErrorApellido.innerHTML = '';
    msjErrorUsername.innerHTML = '';
    msjErrorEmail.innerHTML = '';
    msjErrorPassword.innerHTML = '';
    msjBack.innerHTML = '';

    let bandera = true;

    if(!validarNombre(inpNombre.value)){
        console.log('tenemos un problema con el nombre');
        bandera = false;
    }
    if(!validarApellido(inpApellido.value)){
        console.log('tenemos un problema con el apellido');
        bandera = false;
    }
    if(!validarUsername(inpUsername.value)){
        console.log('tenemos un problema con el username');
        bandera = false;
    }
    if(!validarEmail(inpEmail.value)){
        console.log('tenemos un problema con el email');
        bandera = false;
    }
    if(!validarPassword(inpPassword.value)){
        console.log('tenemos un problema con el password');
        bandera = false;
    }
    if(bandera){
        //todo listo para enviar al backend
        const nuevoUsuario = {
            "nombre" : inpNombre.value,
            "apellido" : inpApellido.value,
            "username" : inpUsername.value,
            "email" : inpEmail.value,
            "password": inpPassword.value 
        };

       /* fetch('/nuevoUsuario', {
            "method" : "POST",
            "headers" : {"Content-type" : "application/json"},
            "body" : JSON.stringify(nuevoUsuario)
        }).then((response) =>{
            if(!response.ok){
                console.log(`okey el back no nos devolvera un objeto como tal, pero es un codigo de respuesta: ${response.status}`);
                return response.text();
            }
            return response.json();
        }).then((data) =>{
            console.log(data);
        }).catch(error =>{
            console.error(`tenemos un: ${error}`);
        })*/

        //oh sino de esta forma
        const solicitud = await fetch('/nuevoUsuario', {
              "method" : "POST",
              "headers" : {"Content-type" : "application/json"},
              "body" : JSON.stringify(nuevoUsuario)
        });
        if(!solicitud.ok){
            
            const mensaje = await solicitud.text()
            msjBack.style.color = 'red'
            msjBack.innerHTML = `${mensaje}`
            return
        }
        const objeto = await solicitud.json()
        msjBack.style.color = 'green'
        msjBack.innerHTML = `${objeto.mensaje}`
    }

});
function validarNombre(nombre){
    const regex = /^[\p{L} ]+$/u;
    if(nombre.trim() === ''){
        msjErrorNombre.style.color = 'red';
        msjErrorNombre.innerHTML = '<p> No puede dejar este espacio vacio </p>';
        return false;
    }
    if(!regex.test(nombre)){
        msjErrorNombre.style.color = 'red';
        msjErrorNombre.innerHTML = '<p> No puedes colocar numeros o caracteres especiales en tu nombre, solo letras </p>';
        return false;
    }
    return true;
}
function validarApellido(apellido){
     const regex = /^[\p{L} ]+$/u;
    if(apellido.trim() === ''){
        msjErrorApellido.style.color = 'red';
        msjErrorApellido.innerHTML = '<p> No puede dejar este espacio vacio </p>';
        return false;
    }
    if(!regex.test(apellido)){
        msjErrorApellido.style.color = 'red';
        msjErrorApellido.innerHTML = '<p> No puedes colocar numeros o caracteres especiales en tu apellido, solo letras </p>';
        return false;
    }
    return true;
}
function validarUsername(username){
    const regex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/;
    if (username.trim() === '') {
        msjErrorUsername.style.color = 'red';
        msjErrorUsername.innerHTML = '<p>No puede dejar este espacio vacío</p>';
        return false;
    }
    if (!regex.test(username)) {
        msjErrorUsername.style.color = 'red';
        msjErrorUsername.innerHTML = '<p>El username debe contener al menos una letra, un número y un carácter especial</p>';
        return false;
    }
    return true;
}
function validarEmail(email){
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(email.trim() === ''){
        msjErrorEmail.style.color = 'red';
        msjErrorEmail.innerHTML = '<p>No puede dejar este espacio vacio</p>';
        return false;
    }
    if(!regex.test(email)){
        msjErrorEmail.style.color = 'red';
        msjErrorEmail.innerHTML = '<p>Debe colocar una direccion valida</p>';
        return false;
    }
    return true;
}
function validarPassword(password){
    if(password.trim() === ''){
        msjErrorPassword.style.color = 'red';
        msjErrorPassword.innerHTML = '<p>No puede dejar este espacio vacío</p>';
        return false;
    }
    return true;
}
