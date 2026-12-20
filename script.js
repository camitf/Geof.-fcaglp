// ==========================
// INFORMACIÓN DE MATERIAS
// ==========================
const informacionMaterias = {
    AM1: {
        nombre: "Análisis Matemático I",
        pagina: "https://www.mate.unlp.edu.ar/?s=cur2&c=48",
        programa: "https://www.mate.unlp.edu.ar/programas/48_17032025181728.pdf"
    },
    algebra: {
        nombre: "Álgebra",
        pagina: "https://www.mate.unlp.edu.ar/?s=cur2&c=44",
        programa: "https://www.mate.unlp.edu.ar/programas/44_0103202314136.pdf"
    },
    fundamentos: {
        nombre: "Fundamentos de Geología",
        pagina: "https://aulasvirtuales.fcnym.unlp.edu.ar/login/index.php",
        programa: "https://www.fcaglp.unlp.edu.ar/wp-content/uploads/2026/05/FCAG_Programa-Fundamentos-de-Geologia-2025.pdf"
    },
    geogral: {
        nombre: "Geofísica General",
        pagina: "https://aulaswebgrado.ead.unlp.edu.ar/login/index.php",
        programa: "https://www.fcaglp.unlp.edu.ar/uploads/docs/programa_geofisica_general.pdf"
    },
    ingles: {
        nombre: "Examen de Inglés",
        pagina: "",
        programa: "https://www.fcaglp.unlp.edu.ar/uploads/docs/programa_ingles_geof.pdf"
    },
    refe: {
        nombre: "Referenciación en Geofísica",
        pagina: "https://moodle.fcaglp.unlp.edu.ar/login/index.php",
        programa: "https://www.fcaglp.unlp.edu.ar/uploads/docs/programa_referenciacion_en_geofisica.pdf"
    },
    anyp: {
        nombre: "Análisis Numérico y Programación",
        pagina: "http://anyp.fcaglp.unlp.edu.ar/",
        programa: "https://www.fcaglp.unlp.edu.ar/wp-content/uploads/2025/04/Programa-ANyP_2025.pdf"
    },
    AM2: {
        nombre: "Análisis Matemático II",
        pagina: "https://www.mate.unlp.edu.ar/?s=cur2&c=142",
        programa: "https://www.mate.unlp.edu.ar/programas/142_0406202520408.pdf"
    },
    fisica1: {
        nombre: "Física General I",
        pagina: "https://www.fisica.unlp.edu.ar/academica/materias/fisgenarali",
        programa: "https://www.fisica.unlp.edu.ar/academica/materias/fisgenarali/programa-fg1-2023.pdf"
    },
    mates1: {
        nombre: "Matemáticas Especiales I",
        pagina: "https://www.mate.unlp.edu.ar/?s=cur2&c=153",
        programa: "https://www.mate.unlp.edu.ar/programas/153_28102025082829.pdf"
    },
    fisica2: {
        nombre: "Física General II",
        pagina: "http://www1.fisica.unlp.edu.ar/materias/fisgenii2se",
        programa: "http://www1.fisica.unlp.edu.ar/materias/fisgenii2se/programa-fgii.pdf"
    },
    geoest: {
        nombre: "Geología Estructural",
        pagina: "https://aulasvirtuales.fcnym.unlp.edu.ar/login/index.php",
        programa: "https://aulasvirtuales.fcnym.unlp.edu.ar/pluginfile.php/218004/mod_resource/content/8/Principios%20de%20Geolog%C3%ADa%20Estructural_2026.pdf"
    },
    mates2: {
        nombre: "Matemáticas Especiales II",
        pagina: "https://www.mate.unlp.edu.ar/?s=cur2&c=51", 
        programa: "https://www.mate.unlp.edu.ar/programas/51_24022012222422.pdf"
    },
    fisica3: {
        nombre: "Física General III (Obser)",
        pagina: "https://moodle.fcaglp.unlp.edu.ar/course/info.php?id=17",
        programa: "https://www.fcaglp.unlp.edu.ar/uploads/docs/programa_fisica_general_iii.pdf"
    },
    estadistica: {
        nombre: "Estadística Aplicada",
        pagina: "https://moodle.fcaglp.unlp.edu.ar/course/info.php?id=68",
        programa: "https://drive.google.com/file/d/1ALjocnSAOblzF8HvruVZr0n8Si0suFB5/view"
    },
    geodesia: {
        nombre: "Geodesia",
        pagina: "https://moodle.fcaglp.unlp.edu.ar/course/info.php?id=40",
        programa: "https://www.fcaglp.unlp.edu.ar/uploads/docs/programa_geodesia.pdf"
    },
    mecanica: {
        nombre: "Mecánica del Continuo",
        pagina: "https://mdcfcaglp.wordpress.com/",
        programa: "https://mdcfcaglp.wordpress.com/wp-content/uploads/2019/08/programa-mdc.pdf"
    },
    analisisseñales: {
        nombre: "Análisis de Señales en Geofísica",
        pagina: "http://carina.fcaglp.unlp.edu.ar/senales/",
        programa: "http://carina.fcaglp.unlp.edu.ar/senales/programa/Programa_Analisis_de_Senales-Modelo_Estandar.pdf"
    },
    sismo: {
        nombre: "Sismología",
        pagina: "http://sismologia.fcaglp.unlp.edu.ar/",
        programa: "http://sismologia.fcaglp.unlp.edu.ar/archivos/Sismologia-Programa.pdf"
    },
    geomag: {
        nombre: "Geomagnetismo y Aeronomía",
        pagina: "",
        programa: "https://www.fcaglp.unlp.edu.ar/uploads/docs/programa_geomagnetismo.pdf"
    },
    gravi: {
        nombre: "Gravimetría",
        pagina: "http://catedras.fcaglp.unlp.edu.ar/geofisica/gravimetria/",
        programa: "https://www.fcaglp.unlp.edu.ar/uploads/docs/gravimetria_programa.pdf"
    },
    FAM: {
        nombre: "Física de la Atmósfera y Meteorología",
        pagina: "http://faym.fcaglp.unlp.edu.ar/",
        programa: "http://faym.fcaglp.unlp.edu.ar/Descargas/Programa_FAyM_2020.pdf"
    },
    FIT: {
        nombre: "Física del Interior Terrestre",
        pagina: "https://moodle.fcaglp.unlp.edu.ar/course/info.php?id=23",
        programa: "https://www.fcaglp.unlp.edu.ar/uploads/docs/fisica_del_interior_terrestre_programa.pdf"
    },
    geoarg: {
        nombre: "Geología Argentina y Aplicada",
        pagina: "",
        programa: "https://www.fcaglp.unlp.edu.ar/uploads/docs/geologia_argentina_y_aplicada_programa.pdf"
    },
    MSisP: {
        nombre: "Métodos Sísmicos de Prospección",
        pagina: "",
        programa: "https://www.fcaglp.unlp.edu.ar/uploads/docs/metodos_sismicos_de_prospeccion_programa.pdf"
    },
    MPotP: {
        nombre: "Métodos Potenciales de Prospección",
        pagina: "http://carina.fcaglp.unlp.edu.ar/mpp/",
        programa: "https://www.fcaglp.unlp.edu.ar/uploads/docs/programa_potenciales.pdf"
    },
    MElecP: {
        nombre: "Métodos Eléctricos de Prospección",
        pagina: "https://moodle.fcaglp.unlp.edu.ar/course/info.php?id=36",
        programa: "https://www.fcaglp.unlp.edu.ar/uploads/docs/programa_metodos_electricos_de_prospeccion.pdf"
    },
    instgeof: {
        nombre: "Instrumental Geofísico",
        pagina: "PEGAR LINK DE LA PÁGINA",
        programa: "PEGAR LINK DEL PDF"
    },
    seminario: {
        nombre: "Seminario",
        pagina: "https://www.fcaglp.unlp.edu.ar/index.php/seminarios-de-geofisica/",
    },
};


// ==========================
// PRERREQUISITOS
// ==========================
const prerequisitos = {

    refe: ['algebra'],
    anyp: ['AM1', 'algebra'],
    AM2: ['AM1','algebra'],
    fisica1: ['AM1'],
    mates1: ['AM2'],
    fisica2: ['fisica1'],
    geoest: ['fundamentos','geogral'],
    mates2: ['mates1'],
    fisica3: ['AM2','fisica2'],
    estadistica: ['AM2'],
    geodesia: [
        'geogral',
        'refe',
        'fisica2',
        'mates2',
        'estadistica'
    ],
    mecanica: [
        'anyp',
        'AM2',
        'fisica2'
    ],
    analisisseñales: [
        'anyp',
        'mates2',
        'estadistica'
    ],
    sismo: [
        'refe',
        'geoest',
        'mecanica',
        'analisisseñales'
    ],
    geomag: [
        'fisica3',
        'mecanica'
    ],
    gravi: [
        'geodesia',
        'analisisseñales'
    ],
    FAM: [
        'geogral',
        'mates2',
        'mecanica'
    ],
    FIT: [
        'geogral',
        'refe',
        'geoest',
        'mates2',
        'mecanica'
    ],
    geoarg: [
        'geogral',
        'geoest'
    ],
    MSisP: [
        'sismo',
        'geoarg'
    ],
    MPotP: [
        'geomag',
        'gravi',
        'geoarg'
    ],
    MElecP: [
        'analisisseñales',
        'geoarg'
    ],
    instgeof: [
        'geogral',
        'fisica3'
    ],
    seminario: [
        'MSisP',
        'MPotP',
        'MElecP',
        'instgeof'
    ],
    tesis: [
        'MSisP',
        'MPotP',
        'MElecP',
        'instgeof'
    ]
};

// ==========================
// PRERREQUISITOS DE CURSADA
// ==========================


const prerequisitosCursadas = {

    refe: ['algebra'],
    anyp: ['AM1', 'algebra'],
    AM2: ['AM1','algebra'],
    fisica1: ['AM1'],
    mates1: ['AM2'],
    fisica2: ['fisica1'],
    geoest: ['fundamentos','geogral'],
    mates2: ['mates1'],
    fisica3: ['AM2','fisica2'],
    estadistica: ['AM2'],

    geodesia: [
        'geogral',
        'refe',
        'fisica2',
        'mates2',
        'estadistica'
    ],

    mecanica: [
        'anyp',
        'AM2',
        'fisica2'
    ],

    analisisseñales: [
        'anyp',
        'mates2',
        'estadistica'
    ],

    sismo: [
        'refe',
        'geoest',
        'mecanica',
        'analisisseñales'
    ],

    geomag: [
        'fisica3',
        'mecanica'
    ],

    gravi: [
        'geodesia',
        'analisisseñales'
    ],

    FAM: [
        'geogral',
        'mates2',
        'mecanica'
    ],

    FIT: [
        'geogral',
        'refe',
        'geoest',
        'mates2',
        'mecanica'
    ],

    geoarg: [
        'geogral',
        'geoest'
    ],

    MSisP: [
        'sismo',
        'geoarg'
    ],

    MPotP: [
        'geomag',
        'gravi',
        'geoarg'
    ],

    MElecP: [
        'analisisseñales',
        'geoarg'
    ],

    instgeof: [
        'geogral',
        'fisica3'
    ],

    seminario: [
        'MSisP',
        'MPotP',
        'MElecP',
        'instgeof'
    ],

    tesis: [
        'MSisP',
        'MPotP',
        'MElecP',
        'instgeof'
    ]
};

// ==========================
// NOMBRES DE MATERIAS
// ==========================
const nombresMaterias = {
    AM1:"Análisis Matemático I",
    algebra:"Álgebra",
    fundamentos:"Fundamentos de Geología",
    geogral:"Geofísica General",
    refe:"Referenciación en Geofísica",
    anyp:"Análisis Numérico y Programación",
    AM2:"Análisis Matemático II",
    fisica1:"Física General I",
    mates1:"Matemáticas Especiales I",
    fisica2:"Física General II",
    geoest:"Geología Estructural",
    mates2:"Matemáticas Especiales II",
    fisica3:"Física General III",
    estadistica:"Estadística Aplicada",
    geodesia:"Geodesia",
    mecanica:"Mecánica del Continuo",
    analisisseñales:"Análisis de Señales en Geofísica",
    sismo:"Sismología",
    geomag:"Geomagnetismo y Aeronomía",
    gravi:"Gravimetría",
    FAM:"Física de la Atmósfera y Meteorología",
    FIT:"Física del Interior Terrestre",
    geoarg:"Geología Argentina y Aplicada",
    MSisP:"Métodos Sísmicos de Prospección",
    MPotP:"Métodos Potenciales de Prospección",
    MElecP:"Métodos Eléctricos de Prospección",
    instgeof:"Instrumental Geofísico",
    seminario:"Seminario",
    tesis:"Tesis de Grado"
};

// ==========================
// MODO ACTUAL
// ==========================

let modoActual = "finales";

// ==========================
// LOCAL STORAGE
// ==========================
function obtenerAprobados(){
    return JSON.parse(
        localStorage.getItem("mallaAprobados")
    ) || [];
}

// ==========================
// CURSADAS
// ==========================

function obtenerCursadas(){
    return JSON.parse(
        localStorage.getItem("mallaCursadas")
    ) || [];
}

function guardarCursadas(cursadas){
    localStorage.setItem(
        "mallaCursadas",
        JSON.stringify(cursadas)
    );
}

function guardarAprobados(aprobados){
    localStorage.setItem(
        "mallaAprobados",
        JSON.stringify(aprobados)
    );
}


// ==========================
// PROGRESO
// ==========================
function actualizarProgreso(){

    const esCursadas =
        modoActual === "cursadas";

    const seleccionadas =
        esCursadas
        ? obtenerCursadas()
        : obtenerAprobados();

    const total =
        esCursadas ? 29 : 30;

    const porcentaje =
        Math.round(
            (seleccionadas.length / total) * 100
        );

    const barra =
        document.getElementById("barra-progreso");

    barra.style.width =
        porcentaje + "%";

    const texto =
        document.getElementById("texto-progreso");

    if(esCursadas){

        texto.textContent =
            `${seleccionadas.length} / ${total} materias cursadas (${porcentaje}%)`;

    }else{

        texto.textContent =
            `${seleccionadas.length} / ${total} materias aprobadas (${porcentaje}%)`;

    }

    if(porcentaje === 100){
        barra.classList.add("completa");
    }else{
        barra.classList.remove("completa");
    }

    actualizarProgresoAnios();
}


// ==========================
// PROGRESO POR AÑO
// ==========================
function actualizarProgresoAnios(){

    const años =
        document.querySelectorAll(".semestre");

    const esCursadas =
        modoActual === "cursadas";

    const seleccionadas =
        esCursadas
        ? obtenerCursadas()
        : obtenerAprobados();

    años.forEach(año => {

        const materias =
            año.querySelectorAll(".ramo");

        const total =
            materias.length;

        const aprobadas =
            Array.from(materias)
                .filter(materia =>
                    seleccionadas.includes(materia.id)
                ).length;

        const porcentaje =
            Math.round(
                (aprobadas / total) * 100
            );

        const barra =
            año.querySelector(
                ".barra-año-relleno"
            );

        const texto =
            año.querySelector(".texto-año");

        const estado =
            año.querySelector(".estado-año");

        if(barra){
            barra.style.width =
                porcentaje + "%";
        }

        if(texto){
            texto.textContent =
                porcentaje + "%";
        }

        if(porcentaje === 100){

            if(!año.classList.contains("completo")){
                celebrarAño(año);
            }

            año.classList.add("completo");

            if(estado){
                estado.textContent = "⭐";
            }

        }else{

            año.classList.remove("completo");

            if(estado){
                estado.textContent = "";
            }

        }

    });
}
function celebrarAño(año){
    const emojis = [
        "⭐",
        "✨",
        "🎉"
    ];
    const rect =
        año.getBoundingClientRect();
    for(let i=0;i<15;i++){
        const emoji =
            document.createElement("div");
        emoji.className =
            "confeti-año";
        emoji.textContent =
            emojis[
                Math.floor(
                    Math.random()*emojis.length
                )
            ];
        emoji.style.left =
            (
                rect.left +
                Math.random()*rect.width
            )
            + "px";
        emoji.style.top =
            rect.top + "px";
        document.body.appendChild(
            emoji
        );
        setTimeout(()=>{
            emoji.remove();
        },1200);
    }
}


// ==========================
// DESBLOQUEOS
// ==========================
function actualizarDesbloqueos(){

    const esCursadas =
        modoActual === "cursadas";

    const seleccionadas =
        esCursadas
        ? obtenerCursadas()
        : obtenerAprobados();

    const requisitosModo =
        esCursadas
        ? prerequisitosCursadas
        : prerequisitos;

    for(
        const [materia, requisitos]
        of Object.entries(requisitosModo)
    ){

        const elemento =
            document.getElementById(materia);

        if(!elemento) continue;

        const puede =
            requisitos.every(
                requisito =>
                    seleccionadas.includes(requisito)
            );

        const estaSeleccionada =
            seleccionadas.includes(materia);

        if(estaSeleccionada){

            elemento.classList.remove(
                "bloqueado"
            );

        }else if(puede){

            if(elemento.classList.contains("bloqueado")){

                elemento.classList.remove(
                    "bloqueado"
                );

                elemento.classList.add(
                    "desbloqueada"
                );

                setTimeout(()=>{
                    elemento.classList.remove(
                        "desbloqueada"
                    );
                },550);

            }

        }else{

            elemento.classList.add(
                "bloqueado"
            );

        }
    }

    actualizarProgreso();
}


// ==========================
// CELEBRACIÓN
// ==========================
let estabaCompleto = false;
function comprobarFinalCarrera(){

    const esCursadas =
        modoActual === "cursadas";

    const seleccionadas =
        esCursadas
        ? obtenerCursadas()
        : obtenerAprobados();

    const total =
        esCursadas ? 29 : 30;

    const completo =
        seleccionadas.length === total;

    if(completo && !estabaCompleto){

        mostrarCelebracion();

    }

    estabaCompleto =
        completo;
}

function mostrarCelebracion(){

    const overlay =
        document.getElementById("overlay");

    const texto =
        document.getElementById(
            "texto-celebracion"
        );

    if(modoActual === "cursadas"){

        texto.innerHTML =
            '¡Terminaste de cursar <strong>Geofísica</strong>!';

    }else{

        texto.innerHTML =
            'Terminaste la carrera de <strong>Geofísica</strong>.';

    }

    overlay.classList.add("visible");

    crearConfeti();
}

function cerrarPopup(){
    document
        .getElementById("overlay")
        .classList.remove("visible");
}


// ==========================
// CONFETI
// ==========================
function crearConfeti(){
    const emojis = [
        "🎉",
        "🎊",
        "⭐",
        "✨",
        "🌟",
        "💫"
    ];
    const contenedor =
        document.getElementById("lluvia");
    let tiempo =
        setInterval(()=>{
            for(let i=0;i<12;i++){
                const confeti =
                    document.createElement("div");
                confeti.className =
                    "confeti";
                confeti.textContent =
                    emojis[
                        Math.floor(
                            Math.random()*emojis.length
                        )
                    ];
                confeti.style.left =
                    Math.random()*100 + "vw";
                confeti.style.fontSize =
                    (15 + Math.random()*30) + "px";
                confeti.style.animationDuration =
                    (2 + Math.random()*2) + "s";
                confeti.style.transform =
                    `rotate(${Math.random()*360}deg)`;
                contenedor.appendChild(confeti);
                setTimeout(()=>{
                    confeti.remove();
                },4000);
            }
        },200);
    // dura 5 segundos la lluvia
    setTimeout(()=>{
        clearInterval(tiempo);
    },5000);
}


// ==========================
// APROBAR MATERIA
// ==========================
function aprobar(evento){

    const ramo =
        evento.currentTarget;

    if(
        ramo.classList.contains("bloqueado")
    ){
        return;
    }

    const esCursadas =
        modoActual === "cursadas";

    const seleccionadas =
        esCursadas
        ? obtenerCursadas()
        : obtenerAprobados();

    ramo.classList.toggle("aprobado");

    if(
        ramo.classList.contains("aprobado")
    ){

        if(
            !seleccionadas.includes(ramo.id)
        ){
            seleccionadas.push(ramo.id);
        }

    }else{

        const indice =
            seleccionadas.indexOf(ramo.id);

        if(indice !== -1){
            seleccionadas.splice(
                indice,
                1
            );
        }
    }

    if(esCursadas){

        guardarCursadas(
            seleccionadas
        );

    }else{

        guardarAprobados(
            seleccionadas
        );

    }

    actualizarDesbloqueos();
    comprobarFinalCarrera();
}

// ==========================
// INICIO
// ==========================
window.addEventListener(
    "DOMContentLoaded",
    ()=>{
        const ramos =
            document.querySelectorAll(".ramo");
        const aprobados =
            obtenerAprobados();
        ramos.forEach(ramo=>{
            if(
                aprobados.includes(ramo.id)
            ){
                ramo.classList.add(
                    "aprobado"
                );
            }
            ramo.addEventListener(
                "click",
                aprobar
            );
            ramo.addEventListener(
                "mouseenter",
                (e)=>{
                    tiempoTooltip = setTimeout(()=>{
                        mostrarTooltip(ramo,e);
                        resaltarCorrelativas(ramo);
                    },1000);
                }
            );
            ramo.addEventListener(
                "mousemove",
                (e)=>{
                    if(
                        tooltip.classList.contains("visible")
                    ){
                        tooltip.style.left =
                            e.clientX + 15 + "px";
                        tooltip.style.top =
                            e.clientY + 15 + "px";
                    }
                }
            );
            ramo.addEventListener(
                "mouseleave",
                ()=>{
                    clearTimeout(tiempoTooltip);
                    ocultarTooltip();
                    quitarResaltadoCorrelativas();
                }
            );
            ramo.addEventListener(
                "touchstart",
                ()=>{
                    iniciarTouch(ramo);
                },
                {passive:true}
            );
            ramo.addEventListener(
                "touchend",
                ()=>{
                    cancelarTouch();
                }
            );
            ramo.addEventListener(
                "touchmove",
                ()=>{
                    cancelarTouch();
                }
            );
        });
        document
            .getElementById("cerrarPopup")
            .addEventListener(
                "click",
                cerrarPopup
            );
        actualizarDesbloqueos();
        const total =
            document.querySelectorAll(".ramo").length;
        if(
            aprobados.length === total
        ){
            estabaCompleto = true;
        }


// ==========================
// MODO OSCURO
// ==========================
const botonModo =
    document.getElementById("modo-oscuro");
const modoGuardado =
    localStorage.getItem("modoOscuro");
if(modoGuardado === "true"){
    document.body.classList.add("oscuro");
    botonModo.textContent =
        "☀️ Modo claro";
}

botonModo.addEventListener(
    "click",
    ()=>{
        document.body.classList.toggle(
            "oscuro"
        );
        const activo =
            document.body.classList.contains(
                "oscuro"
            );
        localStorage.setItem(
            "modoOscuro",
            activo
        );
        botonModo.textContent =
            activo
            ? "☀️ Modo claro"
            : "🌙 Modo oscuro";
    }
);

// ==========================
// SWITCH FINALES / CURSADAS
// ==========================

const switchCursadas =
    document.getElementById(
        "modo-cursadas"
    );

const modoCursadasGuardado =
    localStorage.getItem(
        "modoCursadas"
    );

if(modoCursadasGuardado === "true"){

    modoActual = "cursadas";

    switchCursadas.checked = true;

    document.body.classList.add(
        "modo-cursadas"
    );

}

switchCursadas.addEventListener(
    "change",
    ()=>{

        modoActual =
            switchCursadas.checked
            ? "cursadas"
            : "finales";

        document.body.classList.toggle(
            "modo-cursadas",
            modoActual === "cursadas"
        );

        localStorage.setItem(
            "modoCursadas",
            modoActual === "cursadas"
        );

        estabaCompleto = false;

        document
            .querySelectorAll(".ramo")
            .forEach(ramo => {

                ramo.classList.remove(
                    "aprobado"
                );

            });

        const seleccionadas =
            modoActual === "cursadas"
            ? obtenerCursadas()
            : obtenerAprobados();

        document
            .querySelectorAll(".ramo")
            .forEach(ramo => {

                if(
                    seleccionadas.includes(
                        ramo.id
                    )
                ){

                    ramo.classList.add(
                        "aprobado"
                    );

                }

            });

        actualizarDesbloqueos();

        comprobarFinalCarrera();

    }
);

document
    .getElementById("reset")
    .addEventListener(
        "click",
        ()=>{
            const confirmar =
                confirm(
                    "¿Seguro que querés borrar todo el progreso?"
                );
            if(!confirmar) return;
        if(modoActual === "cursadas"){

            localStorage.removeItem(
                "mallaCursadas"
            );

        }else{

            localStorage.removeItem(
                "mallaAprobados"
            );

        }
            document
                .querySelectorAll(".ramo")
                .forEach(ramo=>{
                    ramo.classList.remove(
                        "aprobado"
                    );
                });
            actualizarDesbloqueos();
            estabaCompleto = false;
        }
    );
    }
);


// ==========================
// TOOLTIP CORRELATIVAS
// ==========================
const tooltip =
    document.getElementById(
        "tooltip-correlativas"
    );

let tiempoTooltip;
let tiempoTouch;
let materiaTouch;
function mostrarTooltip(materia, evento){
    const requisitos =
        prerequisitos[materia.id];
    let contenido = `
        <h4>${materia.textContent}</h4>
    `;
    if(requisitos){
        contenido += `
        <p><strong>Correlativas:</strong></p>
        `;
        requisitos.forEach(r=>{
            const aprobada =
                obtenerAprobados()
                .includes(r);
            contenido += `
            <p>
            ${aprobada ? "✔" : "🔒"}
            ${nombresMaterias[r]}
            </p>
            `;
        });
        const disponible =
            requisitos.every(
                r => obtenerAprobados().includes(r)
            );
        contenido += `
        <p>
        ${
            disponible
            ? "Disponible: ✅"
            : "Disponible: ❌"
        }
        </p>
        `;
    }
    else {
        contenido += `
        <p>
        Sin correlativas
        </p>
        `;
    }
    tooltip.innerHTML =
        contenido;
    tooltip.classList.add(
        "visible"
    );
    // posición inicial
    let posicionX =
        evento.clientX + 15;
    let posicionY =
        evento.clientY + 15;
    // esperar a que el navegador calcule el tamaño
    setTimeout(()=>{
        const rect =
            tooltip.getBoundingClientRect();
        // si se va por la derecha
        if(
            rect.right > window.innerWidth
        ){
            posicionX =
                evento.clientX - rect.width - 15;
        }
        // si se va por abajo
        if(
            rect.bottom > window.innerHeight
        ){
            posicionY =
                evento.clientY - rect.height - 15;
        }
        // evitar salir por arriba
        if(posicionY < 10){
            posicionY = 10;
        }
        // evitar salir por izquierda
        if(posicionX < 10){
            posicionX = 10;
        }
        tooltip.style.left =
            posicionX + "px";
        tooltip.style.top =
            posicionY + "px";
    }, 0);
}

function ocultarTooltip(){
    tooltip.classList.remove(
        "visible"
    );
}
function resaltarCorrelativas(materia){
    const requisitos =
        prerequisitos[materia.id];
    if(!requisitos) return;
    requisitos.forEach(id => {
        const elemento =
            document.getElementById(id);
        if(elemento){
            elemento.classList.add(
                "correlativa-resaltada"
            );
        }
    });
}

function resaltarDesbloqueadas(materia){
    const desbloqueadas = [];
    for(const [id, requisitos] of Object.entries(prerequisitos)){
        if(requisitos.includes(materia.id)){
            desbloqueadas.push(id);
        }
    }
    desbloqueadas.forEach(id => {
        const elemento =
            document.getElementById(id);
        if(elemento){
            elemento.classList.add(
                "materia-desbloqueada-resaltada"
            );
        }
    });
}

function quitarResaltadoCorrelativas(){
    document
        .querySelectorAll(
            ".correlativa-resaltada"
        )
        .forEach(elemento => {
            elemento.classList.remove(
                "correlativa-resaltada"
            );
        });
}

function iniciarTouch(materia){
    materiaTouch = materia;
    tiempoTouch = setTimeout(()=>{
        mostrarTooltip(materia, {
            clientX: window.innerWidth / 2,
            clientY: window.innerHeight / 2
        });
        resaltarCorrelativas(materia);
    }, 600);
}

function cancelarTouch(){
    clearTimeout(tiempoTouch);
}

function resaltarDesbloqueadas(materia){
    for(const [id, requisitos] of Object.entries(prerequisitos)){
        // La materia actual es una correlativa
        if(requisitos.includes(materia.id)){
            const elemento =
                document.getElementById(id);
            // Solo resaltar si todavía está bloqueada
            if(
                elemento &&
                elemento.classList.contains("bloqueado")
            ){
                elemento.classList.add(
                    "materia-desbloqueada-resaltada"
                );
            }
        }
    }
}

function quitarResaltadoDesbloqueadas(){
    document
        .querySelectorAll(
            ".materia-desbloqueada-resaltada"
        )
        .forEach(elemento => {
            elemento.classList.remove(
                "materia-desbloqueada-resaltada"
            );
        });

}

function quitarResaltadoDesbloqueadas(){
    document
        .querySelectorAll(
            ".materia-desbloqueada-resaltada"
        )
        .forEach(elemento => {
            elemento.classList.remove(
                "materia-desbloqueada-resaltada"
            );
        });
}

document.addEventListener(
    "touchstart",
    (evento)=>{
        if(
            materiaTouch &&
            !materiaTouch.contains(evento.target) &&
            !tooltip.contains(evento.target)
        ){
            ocultarTooltip();
            quitarResaltadoCorrelativas();
            materiaTouch = null;
        }
    }
);


// ==========================
// BUSCADOR DE MATERIAS
// ==========================
const buscadorMateria =
    document.getElementById(
        "busqueda-materia"
    );
const resultadosBusqueda =
    document.getElementById(
        "resultados-busqueda"
    );
const infoMateria =
    document.getElementById(
        "info-materia"
    );
const tituloInfoMateria =
    document.getElementById(
        "titulo-info-materia"
    );
const linkPaginaMateria =
    document.getElementById(
        "link-pagina-materia"
    );
const linkProgramaMateria =
    document.getElementById(
        "link-programa-materia"
    );
const cerrarInfoMateria =
    document.getElementById(
        "cerrar-info-materia"
    );
function normalizar(texto){
    return texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}
buscadorMateria.addEventListener(
    "input",
    ()=>{
        const texto =
            buscadorMateria.value
            .toLowerCase()
            .trim();
        resultadosBusqueda.innerHTML = "";
        if(!texto){
            resultadosBusqueda.classList.remove(
                "visible"
            );
            return;
        }
        const resultados =
            Object.entries(
                informacionMaterias
            ).filter(([id,materia])=>{

            return normalizar(materia.nombre)
                .includes(
                    normalizar(texto)
                );

            });
        if(resultados.length === 0){
            resultadosBusqueda.innerHTML = `
                <div class="sin-resultados">
                    No se encontró ninguna materia
                </div>
            `;
        }
        else {
            resultados.forEach(
                ([id,materia])=>{
                    const resultado =
                        document.createElement(
                            "div"
                        );
                    resultado.className =
                        "resultado-materia";
                    resultado.textContent =
                        materia.nombre;
                    resultado.addEventListener(
                        "click",
                        ()=>{
                            abrirInfoMateria(
                                id
                            );
                        }
                    );
                    resultadosBusqueda.appendChild(
                        resultado
                    );
                }
            );
        }
        resultadosBusqueda.classList.add(
            "visible"
        );
    }
);

function abrirInfoMateria(id){
    const materia =
        informacionMaterias[id];


    if(!materia) return;
    tituloInfoMateria.textContent =
        materia.nombre;

    // ==========================
    // PÁGINA
    // ==========================
    if(materia.pagina){
        linkPaginaMateria.href =
            materia.pagina;
        linkPaginaMateria.classList.remove(
            "desactivado"
        );
    }
    else{
        linkPaginaMateria.removeAttribute(
            "href"
        );
        linkPaginaMateria.classList.add(
            "desactivado"
        );
    }

    // ==========================
    // PROGRAMA
    // ==========================
    if(materia.programa){
        linkProgramaMateria.href =
            materia.programa;
        linkProgramaMateria.classList.remove(
            "desactivado"
        );
    }
    else{
        linkProgramaMateria.removeAttribute(
            "href"
        );
        linkProgramaMateria.classList.add(
            "desactivado"
        );
    }

    infoMateria.classList.add(
        "visible"
    );

    resultadosBusqueda.classList.remove(
        "visible"
    );

    buscadorMateria.value = "";

}

cerrarInfoMateria.addEventListener(
    "click",
    ()=>{
        infoMateria.classList.remove(
            "visible"
        );
    }
);

infoMateria.addEventListener(
    "click",
    (evento)=>{
        if(
            evento.target === infoMateria
        ){
            infoMateria.classList.remove(
                "visible"
            );
        }
    }
);


/* =========================================
   CALENDARIO — ABRIR Y CERRAR
========================================= */

const botonCalendario =
    document.getElementById("abrir-calendario");

const panelCalendario =
    document.getElementById("panel-calendario");

const cerrarCalendario =
    document.getElementById("cerrar-calendario");

const fondoCalendario =
    document.getElementById("fondo-calendario");

const tituloCalendario =
    document.getElementById("titulo-calendario");


function abrirCalendario() {

    // El título cambia según el modo seleccionado
    if(document.body.classList.contains("modo-cursadas")) {

        tituloCalendario.textContent =
            "Calendario de cursadas";

    } else {

        tituloCalendario.textContent =
            "Calendario de finales";

    }

    panelCalendario.classList.add("visible");
    fondoCalendario.classList.add("visible");

}


function cerrarPanelCalendario() {

    panelCalendario.classList.remove("visible");
    fondoCalendario.classList.remove("visible");

}


botonCalendario.addEventListener(
    "click",
    abrirCalendario
);

cerrarCalendario.addEventListener(
    "click",
    cerrarPanelCalendario
);

fondoCalendario.addEventListener(
    "click",
    cerrarPanelCalendario
);


// Cerrar también con la tecla Escape
document.addEventListener(
    "keydown",
    (evento) => {

        if(evento.key === "Escape") {
            cerrarPanelCalendario();
        }

    }
);
