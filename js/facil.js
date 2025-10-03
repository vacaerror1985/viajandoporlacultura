let preguntas_aleatorias = true;
let mostrar_pantalla_juego = true;
let reiniciar_puntos_al_reiniciar = true;
let nivel = 1;
let puntos = 0;
let pregunta;
let num_pregunta;
let incorrectas = 0;


let categoria = 0;

let texto_pregunta = [
  "¿Quién fue el navegante que llegó a América en 1492?",
  "¿Cómo se llama la cordillera más grande de Colombia que se divide en tres ramas?",
  "¿Cuál de los siguientes es un producto agrícola importante en Colombia?",
  "¿Qué famoso pintor del Renacimiento pintó la Mona Lisa?",
  "¿Qué departamento de Colombia es famoso por sus vallenatos y su festival?",
  "¿Cuál es la capital de Colombia?",
  "¿A qué se dedican las personas del sector económico primario?",
  "¿Cuál fue el nombre de la civilización indígena que habitó el territorio donde hoy está Bogotá y sus alrededores?",
  "¿Cómo se llama el océano que baña las costas del occidente de Colombia?",
  "¿Qué sector económico se encarga de transformar la materia prima en productos?",
  "¿Qué ciudad colonial de Colombia es famosa por sus murallas y su historia?",
  "¿Cuál de estos instrumentos musicales es típico de la región andina de Colombia?",
  "¿Quién fue uno de los líderes de la independencia de Colombia?",
  "¿Cómo se le llamó al intercambio de animales, plantas y enfermedades entre América y Europa después de la llegada de Colón?",
  "¿Qué tipo de relieve caracteriza a la región amazónica de Colombia?",
  "¿Cuál de las siguientes festividades es un patrimonio cultural de Colombia?",
  "¿Qué sector económico incluye actividades como la educación y el turismo?",
  "¿Qué fue el Renacimiento?",
  "¿Qué famoso parque nacional colombiano es conocido por sus playas y selva en la costa caribe?",
  "¿Cuál fue la primera ciudad fundada por los españoles en Colombia?"
];

let respuestas = [
  ["Cristóbal Colón", "Simón Bolívar", "Francisco Pizarro"],
  ["Los Andes", "Los Alpes", "Los Himalayas"],
  ["El arroz", "El café", "El cacao"],
  ["Miguel Ángel", "Leonardo da Vinci", "Donatello"],
  ["Antioquia", "La Guajira", "Cesar"],
  ["Medellín", "Bogotá", "Cali"],
  ["A la industria", "A la agricultura y minería", "Al comercio"],
  ["Muiscas", "Tayronas", "Pijaos"],
  ["Océano Atlántico", "Océano Pacífico", "Océano Índico"],
  ["Sector primario", "Sector secundario", "Sector terciario"],
  ["Cartagena", "Santa Marta", "Popayán"],
  ["La marimba", "El acordeón", "El tiple"],
  ["Pablo Neruda", "Simón Bolívar", "Ernesto 'Che' Guevara"],
  ["La Ruta de la Seda", "El Intercambio Colombino", "El Pacto de Cartagena"],
  ["Montañoso", "Llano o de selva", "Desértico"],
  ["El Festival de la Leyenda Vallenata", "La Tomatina", "La Oktoberfest"],
  ["Sector primario", "Sector secundario", "Sector terciario"],
  ["Una guerra muy larga", "Un periodo de gran desarrollo artístico y cultural", "La construcción de las pirámides"],
  ["Parque Nacional Natural Tayrona", "Parque Nacional Natural Los Nevados", "Parque Nacional Natural Amacayacu"],
  ["Bogotá", "Santa Marta", "Medellín"]
];

let correctas = [
  "Cristóbal Colón",
  "Los Andes",
  "El café",
  "Leonardo da Vinci",
  "Cesar",
  "Bogotá",
  "A la agricultura y minería",
  "Muiscas",
  "Océano Pacífico",
  "Sector secundario",
  "Cartagena",
  "El tiple",
  "Simón Bolívar",
  "El Intercambio Colombino",
  "Llano o de selva",
  "El Festival de la Leyenda Vallenata",
  "Sector terciario",
  "Un periodo de gran desarrollo artístico y cultural",
  "Parque Nacional Natural Tayrona",
  "Santa Marta"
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