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

/*Un array con todos los botones de las pestañas*/
const pestanas = document.querySelectorAll('.pestanas__boton');
/*y otro con todos los paneles correspondientes a cada pestaña*/
const paneles = document.querySelectorAll('.panel');

/*Un objeto donde se van a guardar todos los datos, el modelo
el color, ruedas, etc*/
const configuracion = {
    /*model: 'r32', Falta poner los otros autos*/
    color: 'gray',
    acabado: 'glossy',
    ruedas: 'classic',
    aero: 'none',
    decals: 'none'
};
/*Agarramos las immagenes*/
const imagenAuto = document.querySelector('#imagenauto');
const imagenWheels = document.querySelector("#imagenwheels");
const imagenAero = document.querySelector("#imagenaero");
const imagenDecals = document.querySelector("#imagendecals");
/*Agarramos TODOS los inputs*/
const todosLosInputs = document.querySelectorAll('.muestra__input');

/*el div del garage en el home*/
const garage = document.querySelector("#garage");
/*las imagenes de los modelos en el garage prendidas y apagadas*/
const lights= document.querySelectorAll(".garage_img--oculta");
/*la ficha del garage del home*/
const ficha= document.querySelectorAll(".ficha")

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

/*cada vez que scrolleamos la ventana*/
window.addEventListener("scroll",function(){
    /*nos guardamos la distancia entre el borde de arriba de garage,
    y la ventana en si, arranca positiva y al ir bajando
    pasa a ser negativa
    Empezamos a scrollear la web desde arriba de todo, 
    y el borde de garage esta super abajo de el borde de la ventana
    de arriba, al ir bajando se va a acercando
    en el momento que ambos bordes se tocan
    es 0*/
    const arriba=garage.getBoundingClientRect().top;
    /*con window.innerHeight, nos guardamos el tamaño 
    de la pantalla, queremos esto, por que cada disp
    tiene una pantalla distinta, entonces que se adapte
    /*en mi compu son 911 px*/
    const pantalla=window.innerHeight;
    /*al guardarnos este const, en el momento en que
    arriba sea 0, le hacemos el class list toggle a la imagen
    de .activa para que prenda las luces*/
    /*con el arriba<=0 le estamos poniendo ahi mismo una condicion
    para alternar el toggle*/
    /*el 0 es el skyline prendido*/
    lights[0].classList.toggle("activa",arriba<=0);
    /*el 1 es el toyota apagado*/
    /*cuando arriba sea menor o igual a -911px(lo que mide mi pantalla)*/
    /*tonces basicamente hariamos que tengan que bajar una pantalla
    le tire el *0.82 por que asi se sigue manteniendo las proporciones
    masomenos igual a como lo tenia antes*/
    lights[1].classList.toggle("activa",arriba<=-pantalla*0.82);
    /*el 2 es el toyota prendido*/
    lights[2].classList.toggle("activa",arriba<=-pantalla*1.09);
    /*el 3 es el mazda apagado*/
    lights[3].classList.toggle("activa",arriba<=-pantalla*1.64);
    /*el 4 es el mazda prendido*/
    lights[4].classList.toggle("activa",arriba<=-pantalla*1.92);
    /*ficha skyline*/
    /*que se active solo entre el 0 y el -750*/
    ficha[0].classList.toggle("activa",arriba<=0&&arriba>-pantalla*0.82);
    /*ficha toyota*/
    /*que se active solo entre el -1000 y el -1500*/
    ficha[1].classList.toggle("activa",arriba<=-pantalla*1.09&&arriba>-pantalla*1.64);
    /*con esto que hacemos, basica,ente, hacemos que la ficha solo este
    mientras esta la imagen con el auto prendido,segun los valores que 
    puismos arriba/*
    /*ficha mazda*/
    ficha[2].classList.toggle("activa",arriba<=-pantalla*1.92);
    

});











    





