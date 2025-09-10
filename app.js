/*
 * JUEGO: QUIZ DE PELÍCULAS CON VOZ
 *
 * Descripción: El usuario responde preguntas sobre películas usando su voz
 *
 * Funcionamiento:
 * 1. Crear banco de 100 preguntas sobre películas
 * 2. Seleccionar 10 preguntas al azar para cada partida
 * 3. Configurar el reconocimiento de voz y síntesis de voz
 * 4. Leer la pregunta con síntesis de voz
 * 5. Escuchar la respuesta del usuario con reconocimiento de voz
 * 6. Verificar si la respuesta es correcta
 * 7. Sumar puntos y continuar con la siguiente pregunta
 * 8. Mostrar resultados finales
 */

// Elementos del HTML
const textoPregunta = document.getElementById('question-text');
const contenedorOpciones = document.getElementById('options');
const contenedorMensaje = document.getElementById('message');
const elementoPuntuacion = document.getElementById('score');
const elementoTiempo = document.getElementById('time');
const elementoPreguntaActual = document.getElementById('current-question');
const botonIniciar = document.getElementById('start-btn');
const botonRepetir = document.getElementById('repeat-btn');

// Variables del juego
let puntuacion = 0;
let indicePreguntaActual = 0;
let preguntasSeleccionadas = [];
let temporizador;
let tiempoRestante = 15;
let juegoActivo = false;
let reconocimientoVoz; // Variable global para el reconocimiento de voz

// Banco de preguntas sobre películas
const bancoDePeliculas = [
    {
        pregunta: "¿En qué película un joven descubre que es un mago y asiste a la escuela Hogwarts?",
        opciones: ["El Señor de los Anillos", "Harry Potter", "Las Crónicas de Narnia", "Percy Jackson"],
        respuesta: "Harry Potter"
    },
    {
        pregunta: "¿Qué película de Disney trata sobre una princesa que tiene poderes mágicos para crear hielo?",
        opciones: ["Frozen", "Moana", "Enredados", "Valiente"],
        respuesta: "Frozen"
    },
    {
        pregunta: "¿Quién interpretó a Jack Dawson en la película Titanic?",
        opciones: ["Brad Pitt", "Johnny Depp", "Leonardo DiCaprio", "Tom Cruise"],
        respuesta: "Leonardo DiCaprio"
    },
    {
        pregunta: "¿Qué película cuenta la historia de un robot llamado WALL-E?",
        opciones: ["Inteligencia Artificial", "Yo, Robot", "WALL-E", "Transformers"],
        respuesta: "WALL-E"
    },
    {
        pregunta: "¿En qué película aparece el personaje Thanos como el villano principal?",
        opciones: ["Avengers: Infinity War", "Guardianes de la Galaxia", "Thor: Ragnarok", "Capitán América: Civil War"],
        respuesta: "Avengers: Infinity War"
    },
    {
        pregunta: "¿Qué director dirigió la película 'El Padrino'?",
        opciones: ["Martin Scorsese", "Steven Spielberg", "Francis Ford Coppola", "Alfred Hitchcock"],
        respuesta: "Francis Ford Coppola"
    },
    {
        pregunta: "¿Qué película ganó el Oscar a Mejor Película en 2020?",
        opciones: ["Parásitos", "1917", "Joker", "Érase una vez en Hollywood"],
        respuesta: "Parásitos"
    },
    {
        pregunta: "¿Qué actor interpreta a Iron Man en el Universo Cinematográfico de Marvel?",
        opciones: ["Chris Evans", "Chris Hemsworth", "Robert Downey Jr.", "Mark Ruffalo"],
        respuesta: "Robert Downey Jr."
    },
    {
        pregunta: "¿En qué película aparece la frase 'Hasta el infinito y más allá'?",
        opciones: ["Star Wars", "Toy Story", "Buzz Lightyear", "Guardianes de la Galaxia"],
        respuesta: "Toy Story"
    },
    {
        pregunta: "¿Qué película está basada en el libro de Stephen King 'Rita Hayworth y la redención de Shawshank'?",
        opciones: ["It", "El resplandor", "Cadena perpetua", "Misery"],
        respuesta: "Cadena perpetua"
    },
    {
        pregunta: "¿Qué película presenta a un grupo de hackers llamado 'Fsociety'?",
        opciones: ["Blackhat", "Mr. Robot", "Hackers", "Matrix"],
        respuesta: "Mr. Robot"
    },
    {
        pregunta: "¿Quién dirigió la película 'Pulp Fiction'?",
        opciones: ["Quentin Tarantino", "Martin Scorsese", "Guy Ritchie", "Steven Soderbergh"],
        respuesta: "Quentin Tarantino"
    },
    {
        pregunta: "¿Qué película protagonizó Tom Hanks como un náufrago en una isla desierta?",
        opciones: ["Náufrago", "Forrest Gump", "La terminal", "El capitán Phillips"],
        respuesta: "Náufrago"
    },
    {
        pregunta: "¿Qué actor interpreta a Wolverine en las películas de X-Men?",
        opciones: ["Hugh Jackman", "Ryan Reynolds", "Chris Hemsworth", "Christian Bale"],
        respuesta: "Hugh Jackman"
    },
    {
        pregunta: "¿En qué película aparece el personaje de Harley Quinn por primera vez?",
        opciones: ["Escuadrón suicida", "Birds of Prey", "El caballero de la noche", "Liga de la Justicia"],
        respuesta: "Escuadrón suicida"
    },
    {
        pregunta: "¿Qué película animada de Disney está basada en la historia de China?",
        opciones: ["Mulan", "Aladdin", "Pocahontas", "La sirenita"],
        respuesta: "Mulan"
    },
    {
        pregunta: "¿Quién interpretó a Neo en la película Matrix?",
        opciones: ["Keanu Reeves", "Brad Pitt", "Tom Cruise", "Will Smith"],
        respuesta: "Keanu Reeves"
    },
    {
        pregunta: "¿Qué película ganó el Oscar a Mejor Película en 1994?",
        opciones: ["Forrest Gump", "Pulp Fiction", "Cadena perpetua", "El Rey León"],
        respuesta: "Forrest Gump"
    },
    {
        pregunta: "¿Qué director es conocido por sus películas de terror como 'Halloween'?",
        opciones: ["John Carpenter", "Wes Craven", "Alfred Hitchcock", "James Wan"],
        respuesta: "John Carpenter"
    },
    {
        pregunta: "¿Qué película trata sobre un hombre que repite el mismo día una y otra vez?",
        opciones: ["Atrapado en el tiempo", "El día de la marmota", "Source Code", "Interstellar"],
        respuesta: "El día de la marmota"
    },
    {
        pregunta: "¿Qué película de superhéroes está ambientada en Wakanda?",
        opciones: ["Black Panther", "Capitán América", "Thor", "Iron Man"],
        respuesta: "Black Panther"
    },
    {
        pregunta: "¿Quién interpretó a la Reina Isabel II en la película 'La Reina'?",
        opciones: ["Helen Mirren", "Meryl Streep", "Judi Dench", "Kate Winslet"],
        respuesta: "Helen Mirren"
    },
    {
        pregunta: "¿Qué película está basada en la novela de J.R.R. Tolkien?",
        opciones: ["El Señor de los Anillos", "Harry Potter", "Las Crónicas de Narnia", "Juego de Tronos"],
        respuesta: "El Señor de los Anillos"
    },
    {
        pregunta: "¿Qué película cuenta la historia de un pianista en la Segunda Guerra Mundial?",
        opciones: ["El pianista", "La lista de Schindler", "El niño con el pijama de rayas", "Salvar al soldado Ryan"],
        respuesta: "El pianista"
    },
    {
        pregunta: "¿Qué director dirigió 'Avatar'?",
        opciones: ["James Cameron", "Steven Spielberg", "George Lucas", "Peter Jackson"],
        respuesta: "James Cameron"
    },
    {
        pregunta: "¿Qué película trata sobre un hombre que sufre de pérdida de memoria a corto plazo?",
        opciones: ["Memento", "Origen", "Shutter Island", "Shrek"],
        respuesta: "Memento"
    },
    {
        pregunta: "¿Qué actor interpreta a Sherlock Holmes en las películas dirigidas por Guy Ritchie?",
        opciones: ["Robert Downey Jr.", "Benedict Cumberbatch", "Jonny Lee Miller", "Ian McKellen"],
        respuesta: "Robert Downey Jr."
    },
    {
        pregunta: "¿Qué película ganó el Oscar a Mejor Película en 2014?",
        opciones: ["12 años de esclavitud", "Gravity", "American Hustle", "El lobo de Wall Street"],
        respuesta: "12 años de esclavitud"
    },
    {
        pregunta: "¿Qué película está basada en el musical de Broadway sobre los padres de Tracy Turnblad?",
        opciones: ["Hairspray", "Mamma Mia", "Los Miserables", "Chicago"],
        respuesta: "Hairspray"
    },
    {
        pregunta: "¿Qué película trata sobre un hombre que cría a un niño como si estuviera en un reality show?",
        opciones: ["El show de Truman", "Matrix", "El sexto sentido", "Forrest Gump"],
        respuesta: "El show de Truman"
    }
];

// Función para seleccionar preguntas aleatorias
function seleccionarPreguntasAleatorias() {
    const mezcladas = [...bancoDePeliculas].sort(() => 0.5 - Math.random());
    preguntasSeleccionadas = mezcladas.slice(0, 10);
}

// Función para iniciar el juego
function iniciarJuego() {
    puntuacion = 0;
    indicePreguntaActual = 0;
    seleccionarPreguntasAleatorias();
    elementoPuntuacion.textContent = puntuacion;
    elementoPreguntaActual.textContent = `1/${preguntasSeleccionadas.length}`;
    
    juegoActivo = true;
    botonIniciar.disabled = true;
    botonRepetir.disabled = false;
    
    mostrarPregunta();
}

// Función para mostrar la pregunta
function mostrarPregunta() {
    if (indicePreguntaActual >= preguntasSeleccionadas.length) {
        finalizarJuego();
        return;
    }
    
    const preguntaActual = preguntasSeleccionadas[indicePreguntaActual];
    textoPregunta.textContent = preguntaActual.pregunta;
    elementoPreguntaActual.textContent = `${indicePreguntaActual + 1}/${preguntasSeleccionadas.length}`;
    
    contenedorOpciones.innerHTML = '';
    
    preguntaActual.opciones.forEach(opcion => {
        const elementoOpcion = document.createElement('div');
        elementoOpcion.classList.add('option');
        elementoOpcion.textContent = opcion;
        elementoOpcion.dataset.opcion = opcion;
        elementoOpcion.addEventListener('click', () => verificarRespuesta(opcion));
        contenedorOpciones.appendChild(elementoOpcion);
    });
    
    // Leer la pregunta y después iniciar el temporizador y micrófono
    leerPregunta(preguntaActual, () => {
        if (juegoActivo) {
            iniciarTemporizador();
            if (reconocimientoVoz) {
                try {
                    reconocimientoVoz.start();
                } catch(error) {
                    console.error("El reconocimiento de voz ya estaba iniciado.", error);
                }
            }
        }
    });
}

// Función para leer la pregunta con síntesis de voz
function leerPregunta(pregunta, alTerminar) {
    if ('speechSynthesis' in window && juegoActivo) {
        // Cancelar cualquier voz pendiente antes de hablar
        window.speechSynthesis.cancel();

        const vozSintetica = new SpeechSynthesisUtterance();
        vozSintetica.text = `${pregunta.pregunta}. Las opciones son: ${pregunta.opciones.join(", ")}`;
        vozSintetica.lang = 'es-ES';
        vozSintetica.volume = 1;
        vozSintetica.rate = 1;
        vozSintetica.pitch = 1;

        // Ejecutar callback cuando termine de hablar
        vozSintetica.onend = () => {
            if (alTerminar) {
                alTerminar();
            }
        };

        // Si hay error, también ejecutar el callback
        vozSintetica.onerror = (evento) => {
            console.error("Error en la síntesis de voz:", evento);
            if (alTerminar) {
                alTerminar();
            }
        };
        
        window.speechSynthesis.speak(vozSintetica);
    } else {
        if (alTerminar) {
            alTerminar();
        }
    }
}

// Función para iniciar el temporizador
function iniciarTemporizador() {
    if (!juegoActivo) return;
    
    tiempoRestante = 15;
    elementoTiempo.textContent = tiempoRestante;
    
    clearInterval(temporizador);
    temporizador = setInterval(() => {
        tiempoRestante--;
        elementoTiempo.textContent = tiempoRestante;
        
        if (tiempoRestante <= 0) {
            clearInterval(temporizador);
            contenedorMensaje.textContent = "¡Se acabó el tiempo!";
            if(reconocimientoVoz) reconocimientoVoz.stop();
            setTimeout(siguientePregunta, 2000);
        }
    }, 1000);
}

// Función para verificar la respuesta
function verificarRespuesta(opcionSeleccionada) {
    if (!juegoActivo) return;
    
    // Detener todo para procesar la respuesta
    juegoActivo = false;
    clearInterval(temporizador);
    if (reconocimientoVoz) {
        reconocimientoVoz.stop();
    }
    window.speechSynthesis.cancel();

    const preguntaActual = preguntasSeleccionadas[indicePreguntaActual];
    const esCorrecto = opcionSeleccionada.toLowerCase() === preguntaActual.respuesta.toLowerCase();
    
    if (esCorrecto) {
        puntuacion += 10;
        elementoPuntuacion.textContent = puntuacion;
        contenedorMensaje.textContent = "¡Correcto! +10 puntos";
        contenedorMensaje.style.color = "#00ff80";
    } else {
        contenedorMensaje.textContent = `Incorrecto. La respuesta era: ${preguntaActual.respuesta}`;
        contenedorMensaje.style.color = "#ff0080";
    }
    
    const opciones = document.querySelectorAll('.option');
    opciones.forEach(opcion => {
        opcion.style.pointerEvents = 'none';
        if (opcion.dataset.opcion.toLowerCase() === preguntaActual.respuesta.toLowerCase()) {
            opcion.classList.add('correct');
        } else if (opcion.dataset.opcion.toLowerCase() === opcionSeleccionada.toLowerCase()) {
            opcion.classList.add('incorrect');
        }
    });
    
    setTimeout(siguientePregunta, 3000);
}

// Función para pasar a la siguiente pregunta
function siguientePregunta() {
    indicePreguntaActual++;
    contenedorMensaje.textContent = '';
    contenedorMensaje.style.color = '#e0e0e0';
    juegoActivo = true;
    
    if (indicePreguntaActual < preguntasSeleccionadas.length) {
        mostrarPregunta();
    } else {
        finalizarJuego();
    }
}

// Función para finalizar el juego
function finalizarJuego() {
    juegoActivo = false;
    clearInterval(temporizador);
    botonIniciar.disabled = false;
    botonRepetir.disabled = true;
    
    textoPregunta.textContent = "¡Juego terminado!";
    contenedorOpciones.innerHTML = '';
    elementoPreguntaActual.textContent = `${preguntasSeleccionadas.length}/${preguntasSeleccionadas.length}`;
    
    Swal.fire({
        title: '¡Quiz completado!',
        html: `Obtuviste <b>${puntuacion}</b> puntos de <b>${preguntasSeleccionadas.length * 10}</b> posibles`,
        icon: 'success',
        confirmButtonText: 'Jugar de nuevo',
        background: '#0f0c29',
        color: '#fff',
        customClass: { confirmButton: 'swal-btn' }
    }).then((resultado) => {
        if (resultado.isConfirmed) {
            // Reiniciar estado para un nuevo juego
            indicePreguntaActual = 0;
            puntuacion = 0;
            elementoPuntuacion.textContent = '0';
            elementoPreguntaActual.textContent = '0/10';
            textoPregunta.textContent = 'Presiona "Comenzar" para jugar';
        }
    });
}

// Función para configurar el reconocimiento de voz
function configurarReconocimientoVoz() {
    const ReconocimientoDeVoz = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!ReconocimientoDeVoz) {
        contenedorMensaje.textContent = "Tu navegador no soporta reconocimiento de voz";
        return null;
    }
    
    const reconocedor = new ReconocimientoDeVoz();
    reconocedor.lang = 'es-ES';
    reconocedor.continuous = false;
    reconocedor.interimResults = false;
    
    reconocedor.onresult = function(evento) {
        const transcripcion = evento.results[0][0].transcript.toLowerCase().trim();
        verificarRespuestaPorVoz(transcripcion);
    };
    
    reconocedor.onerror = function(evento) {
        if (evento.error !== 'no-speech') {
            console.error('Error en reconocimiento de voz:', evento.error);
        }
    };
    
    return reconocedor;
}

// Función para verificar respuesta por voz
function verificarRespuestaPorVoz(transcripcion) {
    if (!juegoActivo) return;
    
    const preguntaActual = preguntasSeleccionadas[indicePreguntaActual];
    const opcionEncontrada = preguntaActual.opciones.find(opcion => 
        transcripcion.includes(opcion.toLowerCase())
    );
    
    if(opcionEncontrada) {
        verificarRespuesta(opcionEncontrada);
        return;
    }

    // Mapeo de números hablados a índices
    const mapeoNumeros = {
        'uno': 0, 'primera': 0, '1': 0,
        'dos': 1, 'segunda': 1, '2': 1,
        'tres': 2, 'tercera': 2, '3': 2,
        'cuatro': 3, 'cuarta': 3, '4': 3
    };

    for (const clave in mapeoNumeros) {
        if (transcripcion.includes(clave)) {
            const indice = mapeoNumeros[clave];
            if(indice < preguntaActual.opciones.length) {
                verificarRespuesta(preguntaActual.opciones[indice]);
                return;
            }
        }
    }
}

// Función de inicialización
function inicializar() {
    reconocimientoVoz = configurarReconocimientoVoz();
    botonIniciar.addEventListener('click', iniciarJuego);
    
    botonRepetir.addEventListener('click', () => {
        if (juegoActivo) {
            const preguntaActual = preguntasSeleccionadas[indicePreguntaActual];
            leerPregunta(preguntaActual, () => {
                iniciarTemporizador();
                if (reconocimientoVoz) reconocimientoVoz.start();
            });
        }
    });
}

// Inicializar cuando se carga la página
document.addEventListener('DOMContentLoaded', inicializar);