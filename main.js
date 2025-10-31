/*musica*/

var music = new Audio('Canciones/The past and now -LEASE-.mp3');

var contMus = 1

function playAudio() { 
    music.play(); 
} 

function pauseAudio() { 
    music.pause(); 
} 

/*Lease -> Dire dire Docks -> editing a mii*/

function cancionPrevia(){
    music.pause();

    contMus = contMus - 1

    if (contMus == -2) {
        contMus = 1
    }

    if (contMus== 1) {

        music = new Audio('Canciones/The past and now -LEASE-.mp3')
        document.getElementById("cancion-portada").src = "Imagenes/test_icono.jpg"
        document.getElementById("nombre-cancion").innerHTML = "--Cancion 1--"

    } else if (contMus == 0) {

        music = new Audio('Canciones/Editing a Mii - Wii U.mp3')
        document.getElementById("cancion-portada").src = "Imagenes/test_icono3.jpg"
        document.getElementById("nombre-cancion").innerHTML = "--Cancion 3--"

    } else if (contMus == -1) {

        music = new Audio('Canciones/Super Mario 64 Soundtrack - Dire, Dire Docks.mp3')
        document.getElementById("cancion-portada").src = "Imagenes/test_icono2.png"
        document.getElementById("nombre-cancion").innerHTML = "--Cancion 2--"
    }
}

function cancionSiguiente(){
    music.pause();

    contMus = contMus + 1

    if (contMus == 4) {
        contMus = 1
    }

    if (contMus == 1) {

        music = new Audio('Canciones/The past and now -LEASE-.mp3')
        document.getElementById("cancion-portada").src = "Imagenes/test_icono.jpg"
        document.getElementById("nombre-cancion").innerHTML = "--Cancion 1--"

    } else if (contMus == 2) {

        music = new Audio('Canciones/Super Mario 64 Soundtrack - Dire, Dire Docks.mp3')
        document.getElementById("cancion-portada").src = "Imagenes/test_icono2.png"
        document.getElementById("nombre-cancion").innerHTML = "--Cancion 2--"

    } else if (contMus == 3) {

        music = new Audio('Canciones/Editing a Mii - Wii U.mp3')
        document.getElementById("cancion-portada").src = "Imagenes/test_icono3.jpg"
        document.getElementById("nombre-cancion").innerHTML = "--Cancion 3--"
    }
}

/*abrir y cerrar*/

const screenWidth = window.innerWidth;

function abrir1() { /*hacer aparecer la 1ra seccion*/
    document.getElementById("draggable1").style.display = "block";
    if (screenWidth <= 768) {
        document.getElementById("draggable2").style.display = "none";
        document.getElementById("draggable3").style.display = "none";
        document.getElementById("draggable4").style.display = "none";
        document.getElementById("draggable5").style.display = "none";
    }
}

function cerrar1(){ /*hacer cerrar la seccion inicial*/
    document.getElementById("draggable1").style.display = "none";
}

function abrir2() { /*hacer aparecer la 2da seccion*/
    document.getElementById("draggable2").style.display = "block";
    if (screenWidth <= 768) {
        document.getElementById("draggable1").style.display = "none";
        document.getElementById("draggable3").style.display = "none";
        document.getElementById("draggable4").style.display = "none";
        document.getElementById("draggable5").style.display = "none";
    }
}
function cerrar2(){ /*hacer cerrar la 2da seccion*/
    document.getElementById("draggable2").style.display = "none";
}

function abrir3() { /*hacer aparecer la 3ra seccion*/
    document.getElementById("draggable3").style.display = "block";
    if (screenWidth <= 768) {
        document.getElementById("draggable1").style.display = "none";
        document.getElementById("draggable2").style.display = "none";
        document.getElementById("draggable4").style.display = "none";
        document.getElementById("draggable5").style.display = "none";
    }
}
function cerrar3(){ /*hacer cerrar la 3ra seccion*/
    document.getElementById("draggable3").style.display = "none";
}

function abrir4() { /*hacer aparecer la 4ta seccion*/
    document.getElementById("draggable4").style.display = "block";
    if (screenWidth <= 768) {
        document.getElementById("draggable1").style.display = "none";
        document.getElementById("draggable2").style.display = "none";
        document.getElementById("draggable3").style.display = "none";
        document.getElementById("draggable5").style.display = "none";
    }
}
function cerrar4(){ /*hacer cerrar la 4ta seccion*/
    document.getElementById("draggable4").style.display = "none";
}

function abrir5() { /*hacer aparecer la 5ta seccion*/
    document.getElementById("draggable5").style.display = "block";
    if (screenWidth <= 768) {
        document.getElementById("draggable1").style.display = "none";
        document.getElementById("draggable2").style.display = "none";
        document.getElementById("draggable3").style.display = "none";
        document.getElementById("draggable4").style.display = "none";
    }
}
function cerrar5(){ /*hacer cerrar la 5ta seccion*/
    document.getElementById("draggable5").style.display = "none";
}

/*CODIGO PARA MOVER PAGINA: NO TOCAR*/

/*PAGINA 1*/
let newX = 0, newY = 0, startX=0, startY=0;

const draggable = document.getElementById('draggable1')

draggable.addEventListener('mousedown', mouseDown)

function mouseDown(e){
    startX = e.clientX
    startY = e.clientY

    document.addEventListener('mousemove', mouseMove)
    document.addEventListener('mouseup', mouseUp)

    document.getElementById("draggable1").style.zIndex = 102;
    document.getElementById("draggable2").style.zIndex = 101;
    document.getElementById("draggable3").style.zIndex = 100;
    document.getElementById("draggable4").style.zIndex = 99;
    document.getElementById("draggable5").style.zIndex = 98;

    console.log(document.getElementById("draggable1").style.zIndex);
}

function mouseMove(e){
    newX = startX - e.clientX
    newY = startY - e.clientY

    startX = e.clientX
    startY = e.clientY

    draggable.style.top = (draggable.offsetTop - newY) + 'px'
    draggable.style.left = (draggable.offsetLeft - newX) + 'px'

    document.getElementById("draggable1").style.zIndex = 102;
    document.getElementById("draggable2").style.zIndex = 101;
    document.getElementById("draggable3").style.zIndex = 100;
    document.getElementById("draggable4").style.zIndex = 99;
    document.getElementById("draggable5").style.zIndex = 98;
}

function mouseUp(e){
    document.removeEventListener('mousemove', mouseMove)
}

/*PAGINA 2*/

let newX2 = 0, newY2 = 0, startX2=0, startY2=0;

const draggable2 = document.getElementById('draggable2')

draggable2.addEventListener('mousedown', mouseDown2)

function mouseDown2(e){
    startX2 = e.clientX
    startY2 = e.clientY

    document.addEventListener('mousemove', mouseMove2)
    document.addEventListener('mouseup', mouseUp2)

    document.getElementById("draggable2").style.zIndex = 102;
    document.getElementById("draggable1").style.zIndex = 98;
    document.getElementById("draggable3").style.zIndex = 97;
    document.getElementById("draggable4").style.zIndex = 96;
    document.getElementById("draggable5").style.zIndex = 95;
}

function mouseMove2(e){
    newX2 = startX2 - e.clientX
    newY2 = startY2 - e.clientY

    startX2 = e.clientX
    startY2 = e.clientY

    draggable2.style.top = (draggable2.offsetTop - newY2) + 'px'
    draggable2.style.left = (draggable2.offsetLeft - newX2) + 'px'

    document.getElementById("draggable2").style.zIndex = 102;
    document.getElementById("draggable1").style.zIndex = 98;
    document.getElementById("draggable3").style.zIndex = 97;
    document.getElementById("draggable4").style.zIndex = 96;
    document.getElementById("draggable5").style.zIndex = 95;
}

function mouseUp2(e){
    document.removeEventListener('mousemove', mouseMove2)

}

/*PAGINA 3*/

let newX3 = 0, newY3 = 0, startX3=0, startY3=0;

const draggable3 = document.getElementById('draggable3')

draggable3.addEventListener('mousedown', mouseDown3)

function mouseDown3(e){
    startX3 = e.clientX
    startY3 = e.clientY

    document.addEventListener('mousemove', mouseMove3)
    document.addEventListener('mouseup', mouseUp3)

    document.getElementById("draggable3").style.zIndex = 102;
    document.getElementById("draggable5").style.zIndex = 101;
    document.getElementById("draggable4").style.zIndex = 100;
    document.getElementById("draggable2").style.zIndex = 98;
    document.getElementById("draggable1").style.zIndex = 97;
}

function mouseMove3(e){
    newX3 = startX3 - e.clientX
    newY3 = startY3 - e.clientY

    startX3 = e.clientX
    startY3 = e.clientY

    draggable3.style.top = (draggable3.offsetTop - newY3) + 'px'
    draggable3.style.left = (draggable3.offsetLeft - newX3) + 'px'

    document.getElementById("draggable3").style.zIndex = 102;
    document.getElementById("draggable5").style.zIndex = 101;
    document.getElementById("draggable4").style.zIndex = 100;
    document.getElementById("draggable2").style.zIndex = 98;
    document.getElementById("draggable1").style.zIndex = 97;
}

function mouseUp3(e){
    document.removeEventListener('mousemove', mouseMove3)
}

/*PAGINA 4*/

let newX4 = 0, newY4 = 0, startX4=0, startY4=0;

const draggable4 = document.getElementById('draggable4')

draggable4.addEventListener('mousedown', mouseDown4)

function mouseDown4(e){
    startX4 = e.clientX
    startY4 = e.clientY

    document.addEventListener('mousemove', mouseMove4)
    document.addEventListener('mouseup', mouseUp4)

    document.getElementById("draggable4").style.zIndex = 102;
    document.getElementById("draggable5").style.zIndex = 101;
    document.getElementById("draggable3").style.zIndex = 98;
    document.getElementById("draggable2").style.zIndex = 97;
    document.getElementById("draggable1").style.zIndex = 96;
}

function mouseMove4(e){
    newX4 = startX4 - e.clientX
    newY4 = startY4 - e.clientY

    startX4 = e.clientX
    startY4 = e.clientY

    draggable4.style.top = (draggable4.offsetTop - newY4) + 'px'
    draggable4.style.left = (draggable4.offsetLeft - newX4) + 'px'

    document.getElementById("draggable4").style.zIndex = 102;
    document.getElementById("draggable5").style.zIndex = 101;
    document.getElementById("draggable3").style.zIndex = 100;
    document.getElementById("draggable2").style.zIndex = 98;
    document.getElementById("draggable1").style.zIndex = 97;
}

function mouseUp4(e){
    document.removeEventListener('mousemove', mouseMove4)
}

/*PAGINA 5*/

let newX5 = 0, newY5 = 0, startX5=0, startY5=0;

const draggable5 = document.getElementById('draggable5')

draggable5.addEventListener('mousedown', mouseDown5)

function mouseDown5(e){
    startX5 = e.clientX
    startY5 = e.clientY

    document.addEventListener('mousemove', mouseMove5)
    document.addEventListener('mouseup', mouseUp5)

    document.getElementById("draggable5").style.zIndex = 102;
    document.getElementById("draggable4").style.zIndex = 101;
    document.getElementById("draggable3").style.zIndex = 98;
    document.getElementById("draggable2").style.zIndex = 97;
    document.getElementById("draggable1").style.zIndex = 96;
}

function mouseMove5(e){
    newX5 = startX5 - e.clientX
    newY5 = startY5 - e.clientY

    startX5 = e.clientX
    startY5 = e.clientY

    draggable5.style.top = (draggable5.offsetTop - newY5) + 'px'
    draggable5.style.left = (draggable5.offsetLeft - newX5) + 'px'

    document.getElementById("draggable5").style.zIndex = 102;
    document.getElementById("draggable4").style.zIndex = 101;
    document.getElementById("draggable3").style.zIndex = 100;
    document.getElementById("draggable2").style.zIndex = 98;
    document.getElementById("draggable1").style.zIndex = 97;
}

function mouseUp5(e){
    document.removeEventListener('mousemove', mouseMove5)
}
