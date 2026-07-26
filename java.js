function mostrarMensaje(){

    let mensaje=document.getElementById("sorpresa");

    mensaje.classList.remove("oculto");

    lanzarCorazones();

}

function lanzarCorazones(){

    for(let i=0;i<40;i++){

        let corazon=document.createElement("div");

        corazon.innerHTML="❤";

        corazon.className="corazon";

        corazon.style.left=Math.random()*100+"vw";

        corazon.style.fontSize=(20+Math.random()*30)+"px";

        corazon.style.animationDuration=(3+Math.random()*4)+"s";

        document.querySelector(".corazones").appendChild(corazon);

        setTimeout(()=>{
            corazon.remove();
        },7000);

    }

}

setInterval(()=>{

    let corazon=document.createElement("div");

    corazon.innerHTML="❤";

    corazon.className="corazon";

    corazon.style.left=Math.random()*100+"vw";

    corazon.style.fontSize=(15+Math.random()*25)+"px";

    corazon.style.animationDuration=(5+Math.random()*4)+"s";

    document.querySelector(".corazones").appendChild(corazon);

    setTimeout(()=>{
        corazon.remove();
    },9000);

},500);