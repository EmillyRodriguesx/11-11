// criamos variaveis para armarzenar o valor que digitamos no formulário
let email = document.querySelector("#exampleInputEmail1")
let senha = document.querySelector("#exampleInputPassword1")
let login = document.querySelector("#login")
// o comando alert é usado para imprimir o valor das variaveis na tela

login.add
// o comando alert é usado para imprimir o valor das variaveis na tela
alert(email,senha)

// bando de dados fakes
let emailBanco = "fulanodetal@gmail.com"
let senhaBanco = "Vitoria0910"
login.addEventListener("click", (e)=>{
    e.preventDefault();

    if(email.value ===emailBanco && senha.value === senhaBanco)
    {
        alert("acesso permitido")
    }else{
        console.log(email, value, senha, value)
        alert("acesso negado")
    }
})
  