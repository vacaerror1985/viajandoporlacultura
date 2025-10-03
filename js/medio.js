let preguntas_aleatorias = true;
let mostrar_pantalla_juego = true;
let reiniciar_puntos_al_reiniciar = true;
let nivel = 2;
let puntos = 0;
let pregunta;
let num_pregunta;
let incorrectas = 0;

let categoria = 0;

let texto_pregunta = [
    "Qué importante proceso histórico se inició después de la llegada de los españoles a América y consistió en la imposición de su cultura, idioma y religión?",
    "Además de las cordilleras Occidental, Central y Oriental, ¿cómo se llama el sistema montañoso que se encuentra en el norte de Colombia, cerca del mar Caribe?",
    "¿Qué nombre recibieron las grandes propiedades de tierra entregadas por la Corona Española a los colonizadores, donde trabajaban los indígenas?",
    "¿Cuál es el río más largo de Colombia?",
    "¿Qué civilización indígena es conocida por su trabajo en oro, especialmente la balsa Muisca, que representa la leyenda de El Dorado?",
    "¿Cuál es la diferencia principal entre el sector primario y el secundario?",
    "¿Qué país limita con Colombia al sur y es famoso por su selva amazónica?",
    "¿Qué período histórico en Colombia se caracterizó por las constantes luchas entre liberales y conservadores, causando varias guerras civiles?",
    "¿Qué personaje del Renacimiento fue un genio en varias áreas: pintura, anatomía, ingeniería y botánica?",
    "¿Qué producto agrícola ha sido históricamente el más importante para la economía de Colombia?",
    "¿Qué tipo de música y baile son típicos de la región del Pacífico colombiano?",
    "¿Qué nombre se le dio a la organización política y social que los españoles impusieron en América, con virreyes, audiencias y capitanías?",
    "¿En qué región de Colombia se encuentra el desierto de la Tatacoa?",
    "¿Cuál de los siguientes es un bien o servicio del sector terciario?",
    "¿Qué se considera uno de los mayores logros del Renacimiento?",
    "¿Qué grupo indígena colombiano es famoso por su resistencia a la conquista española en la región del Cauca?",
    "¿Qué nombre recibe el sistema de cultivo que utilizaban los indígenas para sembrar sus alimentos en las laderas de las montañas?",
    "¿Qué país africano tiene más cercanía cultural con el origen de la cumbia colombiana?",
    "¿Qué institución de la época colonial se encargaba de controlar el comercio entre España y sus colonias?",
    "¿Cuál de los siguientes monumentos es una obra representativa del Renacimiento?"
];

let respuestas = [
    ["La evangelización", "La colonización", "La independencia"],
    ["La Sierra Nevada de Santa Marta", "El Macizo Colombiano", "El Nudo de los Pastos"],
    ["Hacienda", "Encomienda", "Resguardo"],
    ["Río Cauca", "Río Magdalena", "Río Orinoco"],
    ["Los Quimbayas", "Los Muiscas", "Los Zenúes"],
    ["El primario extrae recursos y el secundario los transforma", "El primario vende productos y el secundario los produce", "El primario ofrece servicios y el secundario produce bienes"],
    ["Venezuela", "Brasil", "Ecuador"],
    ["La Conquista", "El siglo XIX", "El Renacimiento"],
    ["Miguel Ángel", "Donatello", "Leonardo da Vinci"],
    ["Las esmeraldas", "El café", "El petróleo"],
    ["Cumbia", "Currulao", "Bambuco"],
    ["El Virreinato", "El Reinado", "El Corregimiento"],
    ["Región Caribe", "Región Andina", "Región Orinoquía"],
    ["Un libro hecho de papel", "Una clase en un colegio", "Una papa cultivada"],
    ["El descubrimiento de América", "El desarrollo de la imprenta", "La construcción de las Pirámides de Egipto"],
    ["Los Pijaos", "Los Muiscas", "Los Paeces (Nasa)"],
    ["Terrazas", "Rotación de cultivos", "Monocultivo"],
    ["Nigeria", "Congo", "Senegal"],
    ["La Casa de Contratación de Sevilla", "La Real Audiencia", "El Consejo de Indias"],
    ["Las pirámides de Giza", "La estatua de la Libertad", "La Basílica de San Pedro"]
];

let correctas = [
    "La colonización",
    "La Sierra Nevada de Santa Marta",
    "Encomienda",
    "Río Magdalena",
    "Los Muiscas",
    "El primario extrae recursos y el secundario los transforma",
    "Brasil",
    "El siglo XIX",
    "Leonardo da Vinci",
    "El café",
    "Currulao",
    "El Virreinato",
    "Región Andina",
    "Una clase en un colegio",
    "El desarrollo de la imprenta",
    "Los Paeces (Nasa)",
    "Terrazas",
    "Senegal",
    "La Casa de Contratación de Sevilla",
    "La Basílica de San Pedro"
];

let preguntas_disponibles = [...texto_pregunta];

function iniciar_juego() {
    puntos = 0;
    incorrectas = 0;
    preguntas_disponibles = [...texto_pregunta]; // Reiniciar la lista de preguntas disponibles
    document.getElementById("puntaje").innerHTML = puntos;
    document.getElementById("nivel").innerHTML = `Nivel ${nivel}`;
    document.getElementById("numero").innerHTML = nivel;
    cargar_pregunta();
}

function cargar_pregunta() {
    // Si no quedan preguntas disponibles, recargamos la lista
    if (preguntas_disponibles.length === 0) {
        preguntas_disponibles = [...texto_pregunta];
    }

    // Elegir una pregunta al azar de las disponibles
    let pregunta_aleatoria = preguntas_disponibles[Math.floor(Math.random() * preguntas_disponibles.length)];

    // Encontrar el índice de la pregunta en el array original para obtener las respuestas
    num_pregunta = texto_pregunta.indexOf(pregunta_aleatoria);
    pregunta = texto_pregunta[num_pregunta];
    document.getElementById("pregunta").innerHTML = pregunta;

    // Eliminar la pregunta ya mostrada de la lista de disponibles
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