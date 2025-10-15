
//class contato

class contato {
    constructor(nome,sobrenome,email,cpf,telefone,contato){
    this.nome = nome;
    this.sobrenome = sobrenome;
    this.email = email;
    this.cpf = cpf;
    this.telefone = telefone;
    this.contato = contato;
    }
}


// function Post(form) {

//   let data = new contato(form.elements.namedItem("nome").value,
//             form.elements.namedItem("sobrenome").value, 
//             form.elements.namedItem("email").value, 
//             form.elements.namedItem("cpf").value, 
//             form.elements.namedItem("telefone").value, 
//             form.elements.namedItem("contato").value);

        console.log("Nome de usuário: + " nome);
        console.log("E-mail de usuário: +" email);
        console.log("CPF de usuário: +"cpf);
        console.log("Sobrenome de usuário: +"sobrenome);
        console.log("Telefone de usuário: +"telefone);
        console.log("Conato de usuário: +"contato);

        if (nome.value != "") {
            alert('Obrigado sr(a) ' + nome.value + ' os seus dados foram encaminhados com sucesso');
        }
}

function Enviar() {
o
    const form = document.getElementById("meuFormulario");

    form.addEventListener('submit', function(event){
        // event.preventDefault();

        // var nomeUsuario = document.getElementById('nome').value;
        // var emailUsuario = document.getElementById('email').value;
        // var cpfUsuario = document.getElementById('cpf').value;
        // var sobrenomeUsuario = document.getElementById('sobrenome').value;
        // var telefoneUsuario = document.getElementById('telefone').value;
        // var contatoUsuario = document.getElementById('conatato').value;

        
    // });

    

}