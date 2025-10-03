let preguntas_aleatorias = true;
let mostrar_pantalla_juego = true;
let reiniciar_puntos_al_reiniciar = true;
let nivel = 3;
let puntos = 0;
let pregunta;
let num_pregunta;
let incorrectas = 0;

let categoria = 0;

let texto_pregunta = [
    "¿Cuál fue el nombre del tratado que firmaron España y Portugal para dividirse los territorios del 'Nuevo Mundo'?",
    "¿Cómo se llama la corriente marina que, según algunos estudios, ayudó a la llegada de los primeros pobladores a América a través del Estrecho de Bering?",
    "¿Quién fue la figura del Renacimiento que, además de ser un gran escultor, también pintó la Capilla Sixtina?",
    "¿Cuál de las siguientes actividades no pertenece al sector primario?",
    "¿Qué es la 'Mita'?",
    "¿En qué año se firmó el Acta de la Independencia de Colombia?",
    "¿Cuál de las siguientes regiones de Colombia no tiene salida al mar?",
    "¿Qué es el 'sincretismo cultural'?",
    "¿Quiénes fueron los 'Libertadores' de Colombia?",
    "¿Cuál fue la principal razón para la llegada de los africanos a América durante la colonización?",
    "¿Qué es un 'corregimiento'?",
    "¿Cuál fue la corriente intelectual que influyó en la Revolución Francesa y la Independencia de los Estados Unidos, y también en la de Colombia?",
    "¿Qué tipo de clima predomina en la región de la Orinoquía colombiana?",
    "¿Cuál de estos eventos no está relacionado con el Renacimiento?",
    "¿Qué país sudamericano fue fundado por Simón Bolívar y lleva su nombre en honor a él?",
    "¿Cómo se llama la región de Colombia que es una de las más biodiversas del planeta y se extiende por varios departamentos como Chocó, Valle del Cauca y Cauca?",
    "¿Qué ciudad de Colombia fue conocida como 'La Atenas Suramericana' por su actividad intelectual y cultural en el siglo XIX?",
    "¿Qué fue la 'Guerra de los Mil Días'?",
    "¿Qué artista del Renacimiento es famoso por sus esculturas de mármol, como el David y la Piedad?",
    "¿Qué sector económico incluye la industria de la tecnología y la información?"
];

let respuestas = [
    ["Tratado de Tordesillas", "Tratado de Versalles", "Tratado de San Ildefonso"],
    ["Corriente del Golfo", "Corriente de Humboldt", "No es una corriente, es un puente terrestre."],
    ["Leonardo da Vinci", "Donatello", "Miguel Ángel"],
    ["La silvicultura", "El ecoturismo", "La apicultura"],
    ["Un sistema de intercambio comercial", "Un trabajo obligatorio y forzado impuesto a los indígenas", "Un tipo de impuesto colonial"],
    ["1810", "1819", "1821"],
    ["Región Pacífica", "Región Orinoquía", "Región Caribe"],
    ["La mezcla de diferentes culturas", "La extinción de una cultura", "El estudio de las culturas antiguas"],
    ["Francisco de Paula Santander y Simón Bolívar", "Simón Bolívar y Antonio Nariño", "Antonio Nariño y Camilo Torres"],
    ["Fueron invitados a colonizar", "Fueron traídos como esclavos para el trabajo forzado", "Venían en busca de oro"],
    ["Una división territorial y administrativa en la época colonial", "Un grupo de indígenas que se rebelaba", "El cargo de un funcionario real"],
    ["El Romanticismo", "La Ilustración", "El Realismo"],
    ["Clima de alta montaña", "Clima tropical de sabana", "Clima desértico"],
    ["El humanismo", "El heliocentrismo de Copérnico", "La invención de la máquina de vapor"],
    ["Bolivia", "Venezuela", "Ecuador"],
    ["Región Andina", "Región Pacífica", "Región Orinoquía"],
    ["Medellín", "Popayán", "Bogotá"],
    ["Un conflicto con el Imperio Español", "Una guerra civil entre liberales y conservadores", "Una guerra por la independencia de Panamá"],
    ["Donatello", "Miguel Ángel", "Sandro Botticelli"],
    ["Sector primario", "Sector secundario", "Sector terciario"]
];

let correctas = [
    "Tratado de Tordesillas",
    "No es una corriente, es un puente terrestre.",
    "Miguel Ángel",
    "El ecoturismo",
    "Un trabajo obligatorio y forzado impuesto a los indígenas",
    "1810",
    "Región Orinoquía",
    "La mezcla de diferentes culturas",
    "Francisco de Paula Santander y Simón Bolívar",
    "Fueron traídos como esclavos para el trabajo forzado",
    "Una división territorial y administrativa en la época colonial",
    "La Ilustración",
    "Clima tropical de sabana",
    "La invención de la máquina de vapor",
    "Bolivia",
    "Región Pacífica",
    "Bogotá",
    "Una guerra civil entre liberales y conservadores",
    "Miguel Ángel",
    "Sector terciario"
];

let preguntas_disponibles = [...texto_pregunta];

function iniciar_juego() {
    puntos = 0;
    incorrectas = 0;
    preguntas_disponibles = [...texto_pregunta];
    document.getElementById("puntaje").innerHTML = puntos;
    document.getElementById("nivel").innerHTML = `Nivel ${nivel}`;
    document.getElementById("numero").innerHTML = nivel;
    cargar_pregunta();
}

function cargar_pregunta() {
    if (preguntas_disponibles.length === 0) {
        preguntas_disponibles = [...texto_pregunta];
    }

    let pregunta_aleatoria = preguntas_disponibles[Math.floor(Math.random() * preguntas_disponibles.length)];

    num_pregunta = texto_pregunta.indexOf(pregunta_aleatoria);
    pregunta = texto_pregunta[num_pregunta];
    document.getElementById("pregunta").innerHTML = pregunta;

    preguntas_disponibles.splice(preguntas_disponibles.indexOf(pregunta_aleatoria), 1);

    let opciones = [...respuestas[num_pregunta]];
    opciones.sort(() => Math.random() - 0.5);

    document.getElementById("btn1").innerHTML = opciones[0];
    document.getElementById("btn2").innerHTML = opciones[1];
    document.getElementById("btn3").innerHTML = opciones[2];
}

function oprimir_btn(i) {
    let opcion_seleccionada = document.getElementById(`btn${i + 1}`).innerHTML;
    if (opcion_seleccionada == correctas[num_pregunta]) {
        puntos++;
        document.getElementById("puntaje").innerHTML = puntos;
        alert("¡Respuesta correcta!");
    } else {
        incorrectas++;
        alert("Respuesta incorrecta. La respuesta correcta era: " + correctas[num_pregunta]);
    }

    cargar_pregunta();
}

iniciar_juego();