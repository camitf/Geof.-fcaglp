/* ===========================
   GENERAL
=========================== */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: "Manrope", sans-serif;
    background: linear-gradient(
        180deg,
        #b4edf1 0%,
        #e5fafb 100%
    );
    color: #00474a;
    min-height: 100vh;
    padding: 25px;
}


/* ===========================
   HEADER
=========================== */
.header {
    text-align: center;
    margin-bottom: 30px;
}

.header h1 {
    font-family: "Poppins", sans-serif;
    font-size: 2.2rem;
    color: #137c80;
    margin-bottom: 8px;
}

.subtitulo {
    color: #47777a;
    font-size: .9rem;
    margin-bottom: 25px;
}


/* ===========================
   PROGRESO
=========================== */
.progreso {
    width: 450px;
    max-width: 90%;
    margin: auto;
}

.barra {
    width: 100%;
    height: 13px;
    background: rgba(255,255,255,.7);
    border-radius: 20px;
    overflow: hidden;
    box-shadow:
        inset 0 2px 5px rgba(0,0,0,.1);
}

#barra-progreso {
    width: 0%;
    height: 100%;
    background:
        linear-gradient(
            90deg,
            #0dc2c9,
            #19dad1
        );
    border-radius: 20px;
    transition:
        width .5s ease,
        background .5s ease;
}

body.oscuro #barra-progreso {
    background:
        linear-gradient(
            90deg,
            #087f83,
            #19c7bc
        );
}

#barra-progreso.completa {
    background:
        linear-gradient(
            90deg,
            #ffd54f,
            #ffb300
        );
}



#texto-progreso {
    margin-top: 10px;
    font-weight: 700;
    color:#176d70;
    font-size:.9rem;
}


/* ===========================
   MALLA
=========================== */
.malla-grid {
    display:flex;
    gap:22px;
    overflow-x:auto;
    padding-bottom:20px;
}

.columna-año {
    display:flex;
    flex-direction:column;
    gap:22px;
}

.malla-grid::-webkit-scrollbar {
    height:8px;
}
a
.malla-grid::-webkit-scrollbar-thumb {
    background:#82dfe2;
    border-radius:20px;
}


/* ===========================
   COLUMNAS
=========================== */
.semestre {
    min-width:225px;
    background:
        rgba(255,255,255,.45);
    backdrop-filter: blur(8px);
    border-radius:18px;
    padding:18px;
    border:
        1px solid rgba(255,255,255,.6);
    box-shadow:
        0 8px 25px rgba(0,0,0,.08);
    transition:.25s;
}

.semestre:hover {
    transform:translateY(-3px);
}

.semestre h2 {
    text-align:center;
    color:#116d70;
    font-size:1.05rem;
    margin-bottom:15px;
}

.semestre h3 {
    color:#208488;
    font-size:.85rem;
    margin-top:15px;
    margin-bottom:9px;
    border-bottom:
        1px solid rgba(0,0,0,.08);
    padding-bottom:5px;
}


/* ===========================
   MATERIAS
=========================== */
.ramo {
    background:white;
    border:
        1px solid #bdeef1;
    border-radius:12px;
    padding:10px;
    margin-bottom:10px;
    text-align:center;
    font-size:.86rem;
    font-weight:700;
    cursor:pointer;
    user-select:none;
    box-shadow:
        0 4px 12px rgba(0,0,0,.08);
    transition:
        transform .2s,
        box-shadow .2s,
        background .3s;


}

.ramo:hover {
    transform:
        translateY(-3px);
    box-shadow:
        0 10px 20px rgba(0,0,0,.12);
}


/* ==========================
   BLOQUEADA
=========================== */
.ramo.bloqueado {
    background:#f4f7f8;
    color:#9aa5a7;
    border:
        1px dashed #c5d1d3;
    cursor:not-allowed;
    box-shadow:none;
}

.ramo.bloqueado:hover {
    transform:none;
}


/* ===========================
   APROBADA
=========================== */
.ramo.aprobado {
    background:
        linear-gradient(
            135deg,
            #0dc2c9,
            #10999e
        );
    color:white;
    border:none;
    box-shadow:
        0 3px 8px rgba(0,90,90,.35);
}


/* ===========================
   APROBADAS - MODO OSCURO
=========================== */
body.oscuro .ramo.aprobado {
    background:
        linear-gradient(
            135deg,
            #0b8f8f,
            #075b60
        );
    color:white;
    box-shadow:
        0 5px 12px rgba(13,194,201,.25);
}
.ramo.aprobado::before {
    content:"✔ ";
}


/* ===========================
   POPUP
=========================== */
.overlay {
    position:fixed;
    inset:0;
    background:
        rgba(0,0,0,.45);
    display:none;
    align-items:center;
    justify-content:center;
    z-index:3000;
}

.overlay.visible {
    display:flex;
}

.popup {
    position:relative;
    background:
        linear-gradient(
            145deg,
            #fff8d6,
            #ffd54f
        );
    width:380px;
    max-width:90%;
    padding:40px;
    border-radius:30px;
    text-align:center;
    box-shadow:
        0 20px 60px rgba(255,193,7,.5);
    border:3px solid #ffb300;
    animation:
        aparecer .5s ease,
        flotando 2s ease-in-out infinite;
}

.popup h2 {
    color:#8a5a00;
    font-size:1.8rem;
    margin-bottom:18px;
}

.popup p {
    color:#6b4a00;
    font-weight:600;
}

.cerrar {
    position:absolute;
    right:15px;
    top:10px;
    border:none;
    background:none;
    font-size:28px;
    cursor:pointer;
    color:#777;
}

@keyframes aparecer {
    from {
        transform:scale(.8);
        opacity:0;
    }
    to {
        transform:scale(1);
        opacity:1;
    }
}

@keyframes flotando {
    0%,100%{
        transform:translateY(0);
    }
    50%{
        transform:translateY(-10px);
    }
}


/* ===========================
   CONFETI
=========================== */
.confeti {
    position:fixed;
    top:-40px;
    z-index:1500;
    animation:
        caer linear forwards;
    pointer-events:none;
}

@keyframes caer {
    0%{
        transform:
            translateY(0)
            rotate(0deg);
        opacity:1;
    }
    100%{
        transform:
            translateY(110vh)
            rotate(720deg);
        opacity:0;
    }
}


/* ===========================
   RESPONSIVE
=========================== */
@media(max-width:700px){
    body{
        padding:15px;
    }
    .semestre{
        min-width:210px;
    }
    .header h1{
        font-size:1.8rem;
    }
}


/* ===========================
   BOTÓN RESET
=========================== */
.reset {
    margin-top:15px;
    padding:10px 22px;
    border:none;
    border-radius:25px;
    background:#137c80;
    color:white;
    font-family:"Manrope", sans-serif;
    font-weight:700;
    cursor:pointer;
    transition:.25s;
    box-shadow:
        0 5px 15px rgba(0,0,0,.15);
}

.reset:hover {
    background:#0dc2c9;
    transform:translateY(-3px);
}

.reset:active {
    transform:scale(.95);
}


/* ===========================
   PROGRESO POR AÑO
=========================== */
.progreso-año {
    margin-bottom:15px;
}

.barra-año {
    height:7px;
    background:#d8f4f5;
    border-radius:20px;
    overflow:hidden;

}

.barra-año-relleno {
    height:100%;
    width:0%;
    background:
        linear-gradient(
            90deg,
            #0dc2c9,
            #19dad1
        );
    border-radius:20px;
    transition:.5s;
}

.texto-año {
    display:block;
    text-align:right;
    font-size:.75rem;
    margin-top:4px;
    color:#176d70;
    font-weight:700;
}


/* ===========================
   AÑO TERMINADO
=========================== */
.semestre.completo {
    border:
        2px solid #d6b84c;
    box-shadow:
        0 0 12px rgba(214,184,76,.25);
}

.semestre.completo .barra-año-relleno {
    background:
        linear-gradient(
            90deg,
            #ffd54f,
            #ff9800
        );
}

.estado-año {
    margin-left:6px;
    color:#ffb300;
    font-size:1.1rem;
}
.confeti-año {
    position:fixed;
    z-index:2500;
    font-size:20px;
    animation:
        subir-año 1.2s ease forwards;
    pointer-events:none;
}

@keyframes subir-año {
    0%{
        transform:
            translateY(0)
            scale(1);
        opacity:1;
    }
    100%{
        transform:
            translateY(-100px)
            scale(1.5);
        opacity:0;
    }

}


/* ===========================
   MODO OSCURO
=========================== */
body.oscuro {
    background:
        linear-gradient(
            180deg,
            #071827,
            #102f3d
        );
    color:#d8ffff;
}

/* HEADER */
body.oscuro .header h1 {
    color:#55e6eb;
}
body.oscuro .subtitulo {
    color:#a5cfd2;
}

/* COLUMNAS */
body.oscuro .semestre {
    background:
        rgba(9,45,45,.80);
    border:
        1px solid rgba(255,255,255,.15);
    box-shadow:
        0 8px 25px rgba(0,0,0,.4);
}

body.oscuro .semestre h2 {
    color:#63e7eb;
}

body.oscuro .semestre h3 {
    color:#55d9de;
}

/* MATERIAS */
body.oscuro .ramo {
    background:#12383b;
    color:#d9ffff;
    border-color:#286b6d;
}

body.oscuro .ramo.bloqueado {
    background:#25343b;
    color:#83959a;
    border-color:#53676c;
}

/* BARRAS */
body.oscuro .barra,
body.oscuro .barra-año {
    background:#263f4c;
}

body.oscuro #texto-progreso,
body.oscuro .texto-año {
    color:#a9eff2;
}

/* BOTÓN */
body.oscuro .reset {
    background:#0dc2c9;
    color:#00383a;
}

/* Barra completa - modo oscuro */
body.oscuro #barra-progreso.completa {
    background:
        linear-gradient(
            90deg,
            #ffd54f,
            #ff9800
        );
}


/* ===========================
   TOOLTIP CORRELATIVAS
=========================== */
#tooltip-correlativas {
    position:fixed;
    display:none;
    width:250px;
    background:white;
    color:#00474a;
    padding:15px;
    border-radius:15px;
    box-shadow:
        0 10px 30px rgba(0,0,0,.18);
    font-size:.85rem;
    z-index:5000;
    pointer-events:none;
}

#tooltip-correlativas.visible {
    display:block;
}

#tooltip-correlativas h4 {
    margin-bottom:10px;
    color:#137c80;
}

#tooltip-correlativas p {
    margin:5px 0;
}

/* modo oscuro */
body.oscuro #tooltip-correlativas {
    background:#12383b;
    color:#eaffff;
    box-shadow:
        0 8px 20px rgba(0,0,0,.5);
}

body.oscuro #tooltip-correlativas h4 {
    color:#55e6eb;
}


/* ===========================
   CORRELATIVAS RESALTADAS
=========================== */
.ramo.correlativa-resaltada {
    transform: translateY(-3px) scale(1.03);
    border: 2px solid #19c7bc;
    box-shadow:
        0 0 10px rgba(25,199,188,.45);
    position: relative;
    z-index: 10;
}

/* Modo oscuro */
body.oscuro .ramo.correlativa-resaltada {
    border: 2px solid #159b91;
    box-shadow:
        0 0 7px rgba(21,155,145,.30);
}

.ramo.materia-desbloqueada-resaltada {
    transform: translateY(-3px) scale(1.03);
    border: 2px solid #9b7ede;
    box-shadow:
        0 0 10px rgba(155,126,222,.40);
    position:relative;
    z-index:10;
}


/* ===========================
   RECURSOS
=========================== */
.recursos {
    display: flex;
    justify-content: center;
    align-items: stretch;
    gap: 18px;
    margin: 35px auto 10px;
    max-width: 850px;
    padding: 0 10px;
}

.burbuja-recurso {
    flex: 1;
    min-height: 75px;
    padding: 14px 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 9px;
    text-align: center;
    text-decoration: none;
    color: #176d70;
    background:
        rgba(255,255,255,.55);
    border:
        1px solid rgba(255,255,255,.75);
    border-radius: 22px;
    backdrop-filter: blur(8px);
    box-shadow:
        0 6px 18px rgba(0,0,0,.07);
    font-size: .82rem;
    font-weight: 800;
    transition:
        transform .25s ease,
        box-shadow .25s ease,
        background .25s ease;
}

.icono-recurso {
    font-size: 1.2rem;
}

.burbuja-recurso:hover {
    transform:
        translateY(-4px);
    background:
        rgba(255,255,255,.8);
    box-shadow:
        0 10px 25px rgba(0,0,0,.12);
}

.burbuja-recurso:active {
    transform:
        scale(.97);
}


/* ===========================
   RECURSOS - MODO OSCURO
=========================== */
body.oscuro .burbuja-recurso {
    background:
        rgba(20,70,70,.55);
    border:
        1px solid rgba(50,130,125,.45);
    color: #8ddbd5;
    box-shadow:
        0 6px 18px rgba(0,0,0,.18);
}

body.oscuro .burbuja-recurso:hover {
    background:
        rgba(25,85,83,.75);
    box-shadow:
        0 8px 22px rgba(0,0,0,.25);
}


/* ===========================
   CELULAR
=========================== */
@media(max-width:700px){
    .recursos {
        gap: 10px;
        margin-top: 28px;
        padding: 0 5px;
    }
    .burbuja-recurso {
        min-height: 68px;
        padding: 10px 7px;
        border-radius: 18px;
        flex-direction: column;
        gap: 5px;
        font-size: .72rem;
    }
    .icono-recurso {
        font-size: 1.15rem;
    }
}
body.oscuro .ramo.materia-desbloqueada-resaltada {
    border:2px solid #8065b8;
    box-shadow:
        0 0 7px rgba(128,101,184,.25);
}


/* ===========================
   BUSCADOR DE MATERIAS
=========================== */
.buscador-contenedor {
    position: relative;
    width: 300px;
    max-width: 100%;
    margin-bottom: 22px;
    z-index: 100;
}

.buscador {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    background:
        rgba(255,255,255,.6);
    border:
        1px solid rgba(255,255,255,.8);
    border-radius: 18px;
    backdrop-filter: blur(8px);
    box-shadow:
        0 5px 15px rgba(0,0,0,.07);
}

.icono-busqueda {
    font-size: 1.15rem;
    color: #137c80;
}

#busqueda-materia {
    width: 100%;
    border: none;
    outline: none;
    background: transparent;
    color: #00474a;
    font-family: "Manrope", sans-serif;
    font-size: .85rem;
}

#busqueda-materia::placeholder {
    color: #6d9698;
}

.resultados-busqueda {
    position: absolute;
    top: calc(100% + 7px);
    left: 0;
    width: 100%;
    display: none;
    background: rgba(255,255,255,.95);
    border-radius: 16px;
    padding: 6px;
    box-shadow:
        0 10px 30px rgba(0,0,0,.12);
    backdrop-filter: blur(10px);
}

.resultados-busqueda.visible {
    display: block;
}

.resultado-materia {
    padding: 10px 12px;
    border-radius: 11px;
    cursor: pointer;
    font-size: .82rem;
    font-weight: 700;
    color: #176d70;
    transition: .2s;
}

.resultado-materia:hover {
    background: #dff7f7;
}

.sin-resultados {
    padding: 10px 12px;
    font-size: .8rem;
    color: #819395;
}


/* ===========================
   VENTANA DE MATERIA
=========================== */
.info-materia {
    position: fixed;
    inset: 0;
    z-index: 4000;
    display: none;
    align-items: center;
    justify-content: center;
    background: rgba(0,0,0,.35);
}

.info-materia.visible {
    display: flex;
}

.info-materia-caja {
    width: 360px;
    max-width: 90%;
    padding: 25px;
    border-radius: 24px;
    background: white;
    box-shadow:
        0 20px 60px rgba(0,0,0,.2);
    text-align: center;
}

.info-materia-caja h2 {
    color: #137c80;
    font-size: 1.2rem;
    margin-bottom: 20px;
}

.enlaces-materia {
    display: flex;
    gap: 10px;
}

.enlace-materia {
    flex: 1;
    padding: 11px;
    border-radius: 13px;
    text-decoration: none;
    font-size: .8rem;
    font-weight: 800;
    color: white;
    background: #137c80;
    transition: .2s;
}

.enlace-materia:hover {
    transform: translateY(-2px);
    background: #0dc2c9;
}

.cerrar-info-materia {
    margin-top: 15px;
    border: none;
    background: none;
    color: #819395;
    cursor: pointer;
    font-family: "Manrope", sans-serif;
    font-weight: 700;
}


/* ===========================
   MODO OSCURO
=========================== */
body.oscuro .buscador {
    background: rgba(20,70,70,.6);
    border-color: rgba(50,130,125,.45);
}

body.oscuro #busqueda-materia {
    color: #d5eeee;
}

body.oscuro #busqueda-materia::placeholder {
    color: #8bb8b8;
}

body.oscuro .resultados-busqueda {
    background: rgba(25,55,55,.97);
}

body.oscuro .resultado-materia {
    color: #8ddbd5;
}

body.oscuro .resultado-materia:hover {
    background: rgba(30,100,95,.5);
}

body.oscuro .info-materia-caja {
    background: #173b3b;
}

body.oscuro .info-materia-caja h2 {
    color: #8ddbd5;
}


/* ===========================
   CELULAR
=========================== */
@media(max-width:700px){
    .buscador-contenedor {
        width: 100%;
        margin-bottom: 18px;
    }
    .buscador {
        min-height: 48px;
    }
    .info-materia-caja {
        width: 90%;
    }
    .enlaces-materia {
        flex-direction: column;
    }

}


/* ===========================
   ENLACE NO DISPONIBLE
=========================== */
.enlace-materia.desactivado {
    background: #d5dddd;
    color: #8a9999;
    cursor: not-allowed;
    opacity: .65;
    pointer-events: none;
}

body.oscuro .enlace-materia.desactivado {
    background: #294545;
    color: #6f8b8b;
    opacity: .6;
}


/* ===========================
   ENLACES OFICIALES
=========================== */
.enlaces-oficiales {
    width: 100%;
    max-width: 900px;
    margin: 40px auto 10px;
    padding: 13px 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 18px;
    background:
        rgba(19,124,128,.08);
    border:
        1px solid rgba(19,124,128,.15);
    border-radius: 15px;
    clear: both;
}

/* Links */
.enlaces-oficiales a {
    color: #176d70;
    text-decoration: none;
    font-size: .78rem;
    font-weight: 700;
    transition: .2s;
}

.enlaces-oficiales a:hover {
    color: #0b999d;
    transform: translateY(-1px);
}

.separador-oficial {
    color: #8bbabb;
    font-size: .8rem;
}


/* ===========================
   MODO OSCURO
=========================== */
body.oscuro .enlaces-oficiales {
    background:
        rgba(30,95,90,.18);
    border-color:
        rgba(80,150,145,.2);
}

body.oscuro .enlaces-oficiales a {
    color: #8ddbd5;
}

body.oscuro .enlaces-oficiales a:hover {
    color: #b1ebe6;
}

body.oscuro .separador-oficial {
    color: #527d7c;
}

/* ===========================
   CELULAR
=========================== */
@media(max-width:700px){
    .enlaces-oficiales {
        margin-top: 30px;
        padding: 12px 8px;
        gap: 8px;
    }
    .enlaces-oficiales a {
        font-size: .68rem;
        text-align: center;
    }
    .separador-oficial {
        font-size: .65rem;
    }
}


/* ===========================
   RECURSOS
=========================== */
.recursos {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
}


/* ===========================
   RECURSOS PRINCIPALES
=========================== */
.recursos .enlaces {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 18px;
}


/* ===========================
   ENLACES OFICIALES
=========================== */
.enlaces-oficiales {
    width: 100%;
    max-width: 900px;
    margin: 35px auto 10px;
    padding: 13px 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 18px;
    background:
        rgba(19,124,128,.08);
    border:
        1px solid rgba(19,124,128,.15);
    border-radius: 15px;
}

.enlaces-oficiales a {
    color: #176d70;
    text-decoration: none;
    font-size: .78rem;
    font-weight: 700;
    transition: .2s;
}

.enlaces-oficiales a:hover {
    color: #0b999d;
    transform: translateY(-1px);
}

.separador-oficial {
    color: #8bbabb;
    font-size: .8rem;
}


/* ===========================
   MODO OSCURO
=========================== */
body.oscuro .enlaces-oficiales {
    background:
        rgba(30,95,90,.18);
    border-color:
        rgba(80,150,145,.2);
}

body.oscuro .enlaces-oficiales a {
    color: #8ddbd5;
}

body.oscuro .enlaces-oficiales a:hover {
    color: #b1ebe6;
}

body.oscuro .separador-oficial {
    color: #527d7c;
}


/* ===========================
   CELULAR
=========================== */
@media(max-width:700px){
    .recursos .enlaces {
        gap: 10px;
    }

    .enlaces-oficiales {
        margin-top: 28px;
        padding: 12px 8px;
        gap: 8px;
    }

    .enlaces-oficiales a {
        font-size: .68rem;
        text-align: center;
    }

    .separador-oficial {
        font-size: .65rem;
    }
}

/* ===========================
   ANIMACIÓN DESBLOQUEO
=========================== */
@keyframes desbloqueada {
    0%{
        transform: scale(0.9);
        box-shadow: 0 0 0 rgba(0,0,0,0);
    }
    40%{
        transform: scale(1.08);
        box-shadow: 0 0 18px rgba(13,194,201,.45);
    }
    100%{
        transform: scale(1);
        box-shadow: 0 4px 12px rgba(0,0,0,.08);
    }
}
.ramo.desbloqueada{
    animation: desbloqueada .55s ease;
}
