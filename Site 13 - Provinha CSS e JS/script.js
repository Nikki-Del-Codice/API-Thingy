async function buscarLetra(){


    const artista= document.getElementById("artista").value;
    const musica= document.getElementById("musica").value;
    const resultado= document.getElementById("resultado");
    

    document.getElementById("resultado").style.display="block";


    if(!artista||!musica){
        resultado.innerHTML="Preencha artista e música!";
        return;
    }


    try{

        resultado.innerHTML=" Buscando... ";

        const resposta=await fetch(`https://api.lyrics.ovh/v1/${artista}/${musica}`);
        const dados=await resposta.json();

        if(dados.lyrics){
            resultado.innerHTML= dados.lyrics;
        }   else    {
            resposta.innerHTML="Letra não encontrada.";
        }
    }   catch(erro) {
        resultado.innerHTML="Erro ao buscar a letra."
        console.error(erro);
    }


 
    

}



const nome= document.getElementById("nome");
const email= document.getElementById("email");
const cep= document.getElementById("cep");
const pais= document.getElementById("pais");
const estado= document.getElementById("estado");



const formy= document.getElementById("formy");

formy.addEventListener("submit", function(e){
    e.preventDefault();


    if (nome.value.length==0){
        alert("Insert Name")
        return;
    };

    if (email.value.length==0||!email.value.includes("@")||!email.value.includes(".")){
        alert("Invalid Email")
        return;
    };

    if (cep.length==0){
        alert("Insert CEP")
        return;
    }

})




cep.addEventListener("blur", function(){

    let cepLimpo= cep.value.replace(/\D/g,"");
    if (cepLimpo.length !== 8) return;

    fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`)
        .then(response => response.json())
        .then(dados => {
            if(!dados.erro) {
                pais.value=dados.localidade;
                estado.value= dados.uf;
            }
        })
        .catch(() => alert("Erro ao buscar o CEP."));
});


estado.addEventListener("focus", function(){
    cep.focus();
});


pais.addEventListener("focus", function(){
    cep.focus();
});