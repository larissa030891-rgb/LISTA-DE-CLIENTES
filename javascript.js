// criar uma função para pegar o nome e o email inseridos
function cadastrar(){
    const inputNome = document.getElementById("nome")
    const inputEmail = document.getElementById("email")
// ler os valores de nome e email
    const nomeCadastrado = inputNome.value
    const emailCadastrado = inputEmail.value

// criar o objeto
    const cliente = {
        nome: nomeCadastrado,
        email: emailCadastrado
    }
//mandar essas informações para a API crudcrud
fetch ("https://crudcrud.com/api/4f9debc768c8448b9636373850751716/cliente",{
    method: "post",
    headers: {
        "Content-type": "application/json"
    },
        body: JSON.stringify(cliente)

} ) .then(() => {
    listaCliente()
    })
}
      

document.getElementById("cadastrar")
    .addEventListener("click", cadastrar)


    //exibir na tela
function listaCliente() {

    fetch("https://crudcrud.com/api/4f9debc768c8448b9636373850751716/cliente")
        .then(response => response.json())
        .then(clientes => {

            const lista = document.getElementById("listaClientes")

            lista.innerHTML = "" 

            clientes.forEach(function (cliente) {

                const li = document.createElement("li")

                li.innerText = cliente.nome + " - " + cliente.email

                lista.appendChild(li)
                console.log(clientes)

            })

        })
}


document.addEventListener("DOMContentLoaded", function () {
    listaCliente()
})
