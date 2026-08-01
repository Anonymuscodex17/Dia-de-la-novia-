const btnCarta = document.getElementById("btnCarta");
const btnFlores = document.getElementById("btnFlores");

const cartaSection = document.getElementById("carta");
const floresSection = document.getElementById("flores");

const texto = document.getElementById("texto");

btnFlores.style.display = "none";

const carta = `

Amor de mi vida ❤️

No quería darte un regalo cualquiera.

Quería hacer algo diferente...

Algo que siempre puedas tener siempre.

Gracias por existir.

Gracias por estar conmigo.

Y gracias por hacer mis días más felices. Feliz dia de la novia 🥹

Con mucho cariño...

Tu Ingeniero❤️

`;

btnCarta.onclick = () => {

    document.querySelector(".inicio").style.display = "none";

    cartaSection.classList.remove("oculto");
    cartaSection.classList.add("mostrar");

    escribir();

};

function escribir(){

    texto.innerHTML="";

    let i=0;

    function maquina(){

        if(i<carta.length){

            texto.innerHTML += carta.charAt(i);

            i++;

            setTimeout(maquina,35);

        }else{

            btnFlores.style.display="inline-block";

        }

    }

    maquina();

}

btnFlores.onclick=()=>{

    cartaSection.style.display="none";

    floresSection.classList.remove("oculto");

    floresSection.classList.add("mostrar");

};