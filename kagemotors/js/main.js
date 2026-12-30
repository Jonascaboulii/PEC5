/*Primero tenemos nuestra lista de canciones*/
const playlist = [ /*una constante de arrays de objetos que seria cada cancion
    que va a contener el titulo y el mp3*/
    { title: 'CALL ME - LNRT', src: 'audio/callme_nrt.mp3' }, /*Este es el elemento 0 del array, es decir que va a empezara a contar desde aca*/
    { title: 'TELLIN ME - SIMON DOTY', src: 'audio/simondoty_tellinme.mp3' },
    { title: 'THE BREAK UP - DAM SWINDLE', src: 'audio/thebreakup_damswindle.mp3' },
    { title: 'INFINITY - MATTHIAS MEYER', src: 'audio/infinity.mp3' },
    { title: 'MELODIKA - VINCE WATSON', src: 'audio/melodika.mp3' }
];
/*Metemos nuestros elementos de html aca*/
/*la cancion*/
const audio = document.getElementById('audio');
/*el boton de play*/
const playButton = document.getElementById('playButton');
/*slider de volumen*/
const volumen = document.getElementById('volumen');
/*El div que tiene el track name*/
const trackNameDiv = document.getElementById('trackName');
/*el slider con la posicion donde va la cancion*/
const statusRange = document.getElementById('status');
/*boton cancion anterior*/
const previousSongBt = document.getElementById("previousSong");
/*boton sig cancion*/
const nextSongBt = document.getElementById("nextSong");

const volbtn = document.getElementById("volbtn");
/*Esta es la variable que va a ser el indice de que cancion esta sonando*/
/*es let por que va a cambiar*/
let currentTrack = 0;

/*me guardo todos mis links del header*/
const links = document.querySelectorAll(".dir");

const contenidoindex = document.querySelector("#contenido");

/*Nuestras funciones*/
/*basicamente muestra el nombre de nuestra cancion*/
function playHandler() {
    trackNameDiv.textContent = playlist[currentTrack].title;
}

function volumeHandler() {
    /*decimos que el volumen de nuestro audio, sea igual al valor del slider
    del volumen*/
    /*nosotros pusimos que nuestro slider vaya de 0 a 1
    y justamente el audio.volume acepta entre 0 y 1*/
    audio.volume = volumen.value;
    volumen.style.setProperty('--fill', (volumen.value * 100) + '%');
}
function volumeBtnHandler() {
    if (audio.volume > 0) {
        audio.volume = 0;
        volumen.value = audio.volume
        volbtn.textContent = " 🔇 ";
        volumen.style.setProperty('--fill', (volumen.value * 100) + '%');
    }
    else {
        volumen.value = 0.5;
        audio.volume = volumen.value;
        volbtn.textContent = "🔊";
        volumen.style.setProperty('--fill', (volumen.value * 100) + '%');
    }
}

/*para pausar y despausar*/
/*esta funcion la vamos a llamar en el click event de nuestro boton*/
function playActionHandler() {
    /*si el audio esta pausado, que se despause lol, y el botoncito sea de pausar*/
    if (audio.paused) {
        audio.play();
        playButton.textContent = '⏸';
    } else {/*si el audio no esta pausado, que se pause y el botoncito cambie a play*/
        audio.pause();
        playButton.textContent = '▶';
    }
}


function previousSongHandler() {
    /*aca como queremos ir para atrás, nos iriamos a negativo
    aun haciendole el % es negativo, entonces
    si le sumamos la playlist.lenght, es como que le damos la vuelta
    y lo pasamos a su posicion en positiv0*/
    currentTrack = (currentTrack - 1 + playlist.length) % playlist.length;
    audio.src = playlist[currentTrack].src;
    audio.play();
    playButton.textContent = '⏸';
}

/*Lo que sucede cuando termina una canción, es decir que pase a la siguiente*/
/*Lo vamos a llamar en el event de que termine la cancion*/

function endTrackHandler() {
    /*El current track, se le va a sumar uno, pero lo vamos a dividir por el
    largo de la playlist, y nos vamos a quedar  con ese resto
    entonces current track nunca  va a ser mas largo que
    el largo de la playlist*/
    /*por que cuadno llegue a 3 va a ser 3 dividido 3 es 1, pero el resto
    es 0. Entonecs current track va  ser 0 otra vez y empieza desde 0 la plyalist*/
    currentTrack = (currentTrack + 1) % playlist.length;
    /*seteamos que el audio sea el del indice current track*/
    audio.src = playlist[currentTrack].src;
    /*play*/
    audio.play();
    playButton.textContent = '⏸';
}

/*La barra del progreso de la cancion*/
/*lo vamos a llamar el evento timeupdate del audio
es decir, todo el tiempo*/
function timeUpdateHandler() {
    /*le decimos que el valor de nuesto slider sea el currenttime del audio
    dividio la duracion de ese audio*/
    /*por que la barra va de 0 a 1.  Si la cancion durara 200 segs
    y va por el 100, al hacer  100/200 da 0,5 por ej, la mitad*/
    statusRange.value = audio.currentTime / audio.duration;
    statusRange.style.setProperty('--fill', (statusRange.value * 100) + '%');
}
/*Cuando movamos nosotros la barra, hace lo inverso, lo transforma de 0 a 1
a los segundos*/
/*lo vamos a llamar en el evento input de nuestro slider*/
function statusHandler() {
    audio.currentTime = statusRange.value * audio.duration;
    statusRange.style.setProperty('--fill', (statusRange.value * 100) + '%');
}

function iniciarcarrouselHandler() {
    const tira = document.querySelector("#carrousel__tira");
    const next = document.querySelector("#carrouselnext");
    const prev = document.querySelector("#carrouselprev");
    const contador = document.querySelector("#contador");
    const autos = document.querySelectorAll(".carrousel__auto");
    let actual = 0;

    /*boton de nxt, click*/
    next.addEventListener("click", function () {
        /*cada vez que se clickea le sumamos al actual 1*/
        actual = actual + 1;
        /*si actual es mayor a 2(2 es el ultimo auto), que pase a 0
        asi vuelve al primer auto.*/
        if (actual > 2) {      // ¿cuál es el último auto?
            actual = 0;        // ¿a cuál vuelve?
        }
        /*agarramos el transform,  y le decimos translate, en negativo asi
        va de derecha a izquierda. Y multiplicamos el 100(que seria toda la ventana)
        por el actual, que corresponde a la posicion de cada auto
        cuando este en el 0 es 100*0 por eso se queda en el primero
        cuadno hagamos click y vaya al uno, se desliza 100 por que 100*1
        y cuando hagamos click y vaya al 2 hace 100*2 osea 200*/
        /*tenemos que ponerlo en string por que es de css*/
        tira.style.transform = "translateX(-" + actual * 100 + "%)";
        contador.textContent = "0" + (actual + 1) + "/03";
        autos.forEach(function (auto, i) {
            /*auto es el elemento en si e i la posicion en el array*/
            /*al hacer el toggle con una condicions( lo que esta desp de la coma)
            saca o quita la clase en funcion de si es true or false*/
            /* vuelta 1: auto = Skyline, i = 0 → ¿0 === 1? no → se la saca (se apaga)
               vuelta 2: auto = Supra,   i = 1 → ¿1 === 1? sí → se la pone (se ve)
               vuelta 3: auto = RX-7,    i = 2 → ¿2 === 1? no → queda sin ella*/
            auto.classList.toggle("activa", i === actual);
        });
    });
    prev.addEventListener("click", function () {
        actual = actual - 1;
        if (actual < 0) {
            actual = 2;
        }
        tira.style.transform = "translateX(-" + actual * 100 + "%)";
        contador.textContent = "0" + (actual + 1) + "/03";
        autos.forEach(function (auto, i) {
            auto.classList.toggle("activa", i === actual);
        });
    });
}

function iniciarconfiguratorHandler() {
    /*Un array con todos los botones de las pestañas*/
    const pestanas = document.querySelectorAll('.pestanas__boton');
    /*y otro con todos los paneles correspondientes a cada pestaña*/
    const paneles = document.querySelectorAll('.panel');

    /*Un objeto donde se van a guardar todos los datos, el modelo
    el color, ruedas, etc*/
    const configuracion = {
        /*model: 'r32', Falta poner los otros autos*/
        color: 'black',
        acabado: 'metallic',
        ruedas: 'drift',
        aero: 'gttres',
        decals: 'none'
    };
    /*Agarramos las immagenes*/
    const imagenAuto = document.querySelector('#imagenauto');
    const imagenWheels = document.querySelector("#imagenwheels");
    const imagenAero = document.querySelector("#imagenaero");
    const imagenDecals = document.querySelector("#imagendecals");
    /*Agarramos TODOS los inputs*/
    const todosLosInputs = document.querySelectorAll('.muestra__input');
    /*va a actualizar el objeto del auto*/
    function actualizarAutoHandler() {
        /* Cambia la pintura combinando color + acabado: ej. "images/cyan-glossy.webp" */
        imagenAuto.src = 'images/' + configuracion.color + "-" + configuracion.acabado + '.webp';
        imagenAero.src = 'images/' + configuracion.aero + '.webp';
        imagenDecals.src = 'images/' + configuracion.decals + '.png';
        imagenWheels.src = 'images/' + configuracion.ruedas + '.webp';

        if (configuracion.decals === 'none') {
            imagenDecals.style.display = 'none';
        } else {
            imagenDecals.style.display = 'block';
        }
        if (configuracion.aero === 'none') {
            imagenAero.style.display = 'none';
        } else {
            imagenAero.style.display = 'block';
        }


    }
    /*PESTAÑAS/*
    /*con Un for each vamos a recorrer nuestro array de pestañas*/
    pestanas.forEach(function (pestana) {
        /*y le vamos a decir que a cada pestaña( osea a cada boton)
        al clickearse, se ejecute una funcion*/
        pestana.addEventListener('click', function () {
            /*esta funcion va a hacer 3 cosas, primero va a recorrer
            nuevamente nuestro array de pestañas, y les va a sacar
            a todas la classe de boton active*/
            pestanas.forEach(function (otra) {
                otra.classList.remove('pestanas__boton--active');
            });
            /*y acá va a ser que se la agregue a la pestaña que hayamos
            clickeado*/
            pestana.classList.add('pestanas__boton--active');
            /*Finalmente, con un foreach vamos a recorrer todos nuestros
            divs de paneles*/
            /*y vamos a hacer que se ejecute una funcion por cada panel
            del array*/
            paneles.forEach(function (panel) {
                /*si el panel en el que estamos parados ahora tiene 
                un data-panel distinto del que tiene la pestaña que 
                clickeamos*/
                if (panel.dataset.panel !== pestana.dataset.panel) {
                    /*que ese panel se esconda*/
                    panel.hidden = true;     // no es el de la pestaña: se esconde
                } else { /*en caso de que sea el mismo, qu el hidden sea
                false, entonces, se va a mostrar*/
                    panel.hidden = false;    // sí es: se muestra
                }
            });
        });
    });
    /*CONFIGURADOR*/
    todosLosInputs.forEach(function (input) {
        /*recorremos todos nuestros inputs con un for each*/
        input.addEventListener('click', function () {
            /*cada input que se clickee*/
            /* Actualiza la categoría correspondiente (input.name) con el valor elegido (input.value)
            /*los name de los inputs que tenemos en el html, son los mismos
            que los nombres de las propiedades del objeto configuración
            entonces por ejemplo, si fuese el input de color que el name es color
            le estamos diciendo que, en el objeto configuracion, el color
            sea igual al valor del input que estamos clickeanod que en este
            caso seria color, alguno de los colores. */
            configuracion[input.name] = input.value;

            /* Refresca las imágenes del auto */
            /*acá llamamos a nuestra funcion que actualiza las imagenes del auto*/
            actualizarAutoHandler();
        });
    });
}


/*cuando el audio empezoa a sonar , se muestra el nombre de nuestra cancion*/
audio.addEventListener('play', playHandler);
/*cuando el audio termina de sonar, ejectuasmos el endtrack que
pasa a la siguiente cancion*/
audio.addEventListener('ended', endTrackHandler);
/*durante el timeupdate usamos el timeupdate handler paara que la 
barrita de progreso ee mueva*/
audio.addEventListener('timeupdate', timeUpdateHandler);

/*si tocamos el input del volumen, que cambie el vol de la canncion*/
volumen.addEventListener('input', volumeHandler);
/*que si le damos click a playbutton, se pause o se playee*/
playButton.addEventListener('click', playActionHandler);
/*que si tocamos la barrita del progrreso, la cancion se mueva a ese punto*/
statusRange.addEventListener('input', statusHandler);
previousSongBt.addEventListener("click", previousSongHandler);
nextSongBt.addEventListener("click", endTrackHandler);
volbtn.addEventListener("click", volumeBtnHandler);


/*cada vez que scrolleamos la ventana*/
window.addEventListener("scroll", function () {

    /*el div del garage en el home*/
    const garage = document.querySelector("#garage");
    /*las imagenes de los modelos en el garage prendidas y apagadas*/
    const lights = document.querySelectorAll(".garage_img--oculta");
    /*la ficha del garage del home*/
    const ficha = document.querySelectorAll(".ficha")
    /*estas const, nos las tuvimos que poner acá por que, ahora
    estamos usando fetch. Y el queryselector, busca lo que le pasamos
    en el html que tenemos activo. PERO claro que pasa, jusatmente
    por que usamos fetch. Al abrir el index, en realidad arranca vacio
    entonces como lo primero que hace  es buscarlo cuando nuestra pagina
    home todavía no existe. Los ponemos acá, por que para este punto
    al hacer scroll, el home ya estaría cargado en index.*/
    if (!garage) return;/*esto es importante, ya que con esto decimos que
    si garage no existe, que salga de acá, asi no se esta ejecutando
    cuando carguemos las otras paginas
    /*nos guardamos la distancia entre el borde de arriba de garage,
    y la ventana en si, arranca positiva y al ir bajando
    pasa a ser negativa
    Empezamos a scrollear la web desde arriba de todo, 
    y el borde de garage esta super abajo de el borde de la ventana
    de arriba, al ir bajando se va a acercando
    en el momento que ambos bordes se tocan
    es 0*/
    const arriba = garage.getBoundingClientRect().top;
    /*con window.innerHeight, nos guardamos el tamaño 
    de la pantalla, queremos esto, por que cada disp
    tiene una pantalla distinta, entonces que se adapte
    /*en mi compu son 911 px*/
    const pantalla = window.innerHeight;
    /*al guardarnos este const, en el momento en que
    arriba sea 0, le hacemos el class list toggle a la imagen
    de .activa para que prenda las luces*/
    /*con el arriba<=0 le estamos poniendo ahi mismo una condicion
    para alternar el toggle*/
    /*el 0 es el skyline prendido*/
    lights[0].classList.toggle("activa", arriba <= 0);
    /*el 1 es el toyota apagado*/
    /*cuando arriba sea menor o igual a -911px(lo que mide mi pantalla)*/
    /*tonces basicamente hariamos que tengan que bajar una pantalla
    le tire el *0.82 por que asi se sigue manteniendo las proporciones
    masomenos igual a como lo tenia antes*/
    lights[1].classList.toggle("activa", arriba <= -pantalla * 0.82);
    /*el 2 es el toyota prendido*/
    lights[2].classList.toggle("activa", arriba <= -pantalla * 1.09);
    /*el 3 es el mazda apagado*/
    lights[3].classList.toggle("activa", arriba <= -pantalla * 1.64);
    /*el 4 es el mazda prendido*/
    lights[4].classList.toggle("activa", arriba <= -pantalla * 1.92);
    /*ficha skyline*/
    /*que se active solo entre el 0 y el -750*/
    ficha[0].classList.toggle("activa", arriba <= 0 && arriba > -pantalla * 0.82);
    /*ficha toyota*/
    /*que se active solo entre el -1000 y el -1500*/
    ficha[1].classList.toggle("activa", arriba <= -pantalla * 1.09 && arriba > -pantalla * 1.64);
    /*con esto que hacemos, basica,ente, hacemos que la ficha solo este
    mientras esta la imagen con el auto prendido,segun los valores que 
    puismos arriba/*
    /*ficha mazda*/
    ficha[2].classList.toggle("activa", arriba <= -pantalla * 1.92);


});

async function cargarPagina(ruta) {
    /*esto es para animar las transiciones, le agregamos saliendo
    a la que se va*/
    contenidoindex.classList.add("saliendo");
    /*y le decimos que espere 300 milisegunods, que es lo que
    dura nuestra transicion(0.3s)*/
    await new Promise((listo) => setTimeout(listo, 300));
    /*toma la direccion que pasamos y la solicita al servidor
    con el await, se frena todo proceso de esta funcion hasta que 
    se cumpla con el pedido, una vez cumplido el pedido, el html que
    nos devolvio
    lo guardamos en el const respuesta*/
    const respuesta = await fetch(ruta);
    /*aca en const html, estamos agarrando el html que tenemos
    en respuesta, y lo pasamos entero a texto es decir
    todo el contenido-*/
    const html = await respuesta.text();
    /*agarramos nuestro main del index, y le decimos que
    su html interno sea igual al html pasado a texto nuevo que tenemos*/
    contenidoindex.innerHTML = html;
    window.scrollTo(0, 0);
    /*acá preguntamos, que si estamos en configurator*/
    if (ruta === "pages/configurator.html") {
        /*que se inicie la funcion que tiene todo lo de configurator*/
        /*hicimos esto por que devuelta, los query se buscan antes de
        que la pagina exista, y como no es asi, se rompe,por eso
        envolvimos consts y functions del configurator
        en otra funcion que llamamos acá, cuando estamos en configurator*/
        iniciarconfiguratorHandler();
    }
    if (ruta === "pages/models.html") {
        iniciarcarrouselHandler();
    }
    /*acá una vez ya en el nuevo html, le agregamos el entrando y
    le sacamos el saliendo, por lo que ahora el main se fue 
    hacia la izqueirda(ya que  el saliendo lo mueve hacia la izq
    ), y paso a estar  a la derecha, ya que el entrando esta corrido en x hacia la derecha
    */

    contenidoindex.classList.add("entrando");
    contenidoindex.classList.remove("saliendo");
    /*esto es para calcualr cuanto mide en realidad, pero lo ponemos
    ya que sin eso hace todos estos al mismo tiempo, y por ende
    no se va a llegar a mover. de esta forma hacemos de alguna manera
    que lo registre*/
    contenidoindex.offsetWidth;
    /*y acá le sacamos el entrando para que vuelva al medio desde la derecha*/
    contenidoindex.classList.remove("entrando");

}

/*le pasamos una direccion*/
cargarPagina('pages/home.html');

/*recorremos todos nuestros links con un for each*/
links.forEach((link) => {
    /*y decimos que por cada link que se clickee
    que se ejecute una funcion, que le pusimos de nombre evento*/
    link.addEventListener("click", function (evento) {
        links.forEach((otro) => {
            otro.classList.remove("dir--active");
        });
        /*en esta funcion pasan 2 cosas, prevenimos la accion por default
        que haría el link( que es abrir otra pagina*/
        /*con el evento, .prevent nos estamos refiriendo de alguna manera
        a nuestro propio evento de click, es como que el evento click
        se autoreferencie ponele, y tenemos como propiedad el poder pedir
        que cuando ocurra este evento click, no hafa por default lo que haria*/
        evento.preventDefault();
        /*y usamos nuestra funcion de cargar pagina , pasandole
        el link, y con el getatrribute, accedemos al href, que
        es la direccion que queremos*/
        cargarPagina(link.getAttribute("href"));
        link.classList.add("dir--active");
    });
});
/*para el fetch de los TUNE*/
/*hacmoe un evento de click en el main(#contenido)*/
contenidoindex.addEventListener("click", function (evento) {
    /*se ejecuta esta funcion de parametro evento, que como sabemos
    ese "evento" viene siendo como una autoreferencia a este click digamos
    entonce acá preguntamos, bien, que estoy clickeando con el .target
    y con el closest, si lo que estamos clickeando cumple con lo que pasamos
    en este caso, un elemenot que tenga .boton y este dentro de .ficha
    si lo encuentra nos los devuelve asiq en este caso
    nos esta devolviendo nuestros botones*/
    const boton = evento.target.closest(".ficha .boton, .carrousel__info .boton"); /*la coma es un o*/
    /*si no lo encuentra que salga*/
    if (!boton) return;
    /*el prevent default como antes para que no salga de la pag*/
    evento.preventDefault();
    cargarPagina("pages/configurator.html");
});











