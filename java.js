const username = document.getElementById("nombre")
const contraseña = document.getElementById("contraseña")
const LoginBtn = document.getElementById("login")

const user = "Juanito"

const contra = "Alcachofa"


LoginBtn.addEventListener("click", function(){
    console.log(username.value)
    console.log(contraseña.value)
    if(user==username.value && contra==contraseña.value){
        alert("Bienvenido")
    }else{
        alert("No coinciden")
    }

})


