/*
 * JUEGO: QUIZ DE PELÍCULAS
 *
 * Objetivo: El usuario debe responder preguntas sobre películas usando su voz
 *
 * Paso a paso:
 * 1. Crear banco de 100 preguntas sobre películas
 * 2. Seleccionar 10 preguntas aleatorias para cada juego
 * 3. Configurar el reconocimiento de voz y síntesis de voz
 * 4. Leer la pregunta con síntesis de voz
 * 5. Escuchar la respuesta del usuario con reconocimiento de voz
 * 6. Verificar si la respuesta es correcta
 * 7. Sumar puntos y pasar a la siguiente pregunta
 * 8. Mostrar resultados finales
 */

// Elementos del DOM
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options');
const messageContainer = document.getElementById('message');
const scoreElement = document.getElementById('score');
const timeElement = document.getElementById('time');
const currentQuestionElement = document.getElementById('current-question');
const startButton = document.getElementById('start-btn');
const repeatButton = document.getElementById('repeat-btn');

// Variables del juego
let score = 0;
let currentQuestionIndex = 0;
let selectedQuestions = [];
let timer;
let timeLeft = 15;
let isPlaying = false;
let recognition; // Variable de reconocimiento de voz global

// Banco de 100 preguntas sobre películas
const questionBank = [
     {
                question: "¿En qué película un joven descubre que es un mago y asiste a la escuela Hogwarts?",
                options: ["El Señor de los Anillos", "Harry Potter", "Las Crónicas de Narnia", "Percy Jackson"],
                answer: "Harry Potter"
            },
            {
                question: "¿Qué película de Disney trata sobre una princesa que tiene poderes mágicos para crear hielo?",
                options: ["Frozen", "Moana", "Enredados", "Valiente"],
                answer: "Frozen"
            },
            {
                question: "¿Quién interpretó a Jack Dawson en la película Titanic?",
                options: ["Brad Pitt", "Johnny Depp", "Leonardo DiCaprio", "Tom Cruise"],
                answer: "Leonardo DiCaprio"
            },
            {
                question: "¿Qué película cuenta la historia de un robot llamado WALL-E?",
                options: ["Inteligencia Artificial", "Yo, Robot", "WALL-E", "Transformers"],
                answer: "WALL-E"
            },
            {
                question: "¿En qué película aparece el personaje Thanos como el villano principal?",
                options: ["Avengers: Infinity War", "Guardianes de la Galaxia", "Thor: Ragnarok", "Capitán América: Civil War"],
                answer: "Avengers: Infinity War"
            },
            {
                question: "¿Qué director dirigió la película 'El Padrino'?",
                options: ["Martin Scorsese", "Steven Spielberg", "Francis Ford Coppola", "Alfred Hitchcock"],
                answer: "Francis Ford Coppola"
            },
            {
                question: "¿Qué película ganó el Oscar a Mejor Película en 2020?",
                options: ["Parásitos", "1917", "Joker", "Érase una vez en Hollywood"],
                answer: "Parásitos"
            },
            {
                question: "¿Qué actor interpreta a Iron Man en el Universo Cinematográfico de Marvel?",
                options: ["Chris Evans", "Chris Hemsworth", "Robert Downey Jr.", "Mark Ruffalo"],
                answer: "Robert Downey Jr."
            },
            {
                question: "¿En qué película aparece la frase 'Hasta el infinito y más allá'?",
                options: ["Star Wars", "Toy Story", "Buzz Lightyear", "Guardianes de la Galaxia"],
                answer: "Toy Story"
            },
            {
                question: "¿Qué película está basada en el libro de Stephen King 'Rita Hayworth y la redención de Shawshank'?",
                options: ["It", "El resplandor", "Cadena perpetua", "Misery"],
                answer: "Cadena perpetua"
            },
            {
                question: "¿Qué película presenta a un grupo de hackers llamado 'Fsociety'?",
                options: ["Blackhat", "Mr. Robot", "Hackers", "Matrix"],
                answer: "Mr. Robot"
            },
            {
                question: "¿Quién dirigió la película 'Pulp Fiction'?",
                options: ["Quentin Tarantino", "Martin Scorsese", "Guy Ritchie", "Steven Soderbergh"],
                answer: "Quentin Tarantino"
            },
            {
                question: "¿Qué película protagonizó Tom Hanks como un naufrago en una isla desierta?",
                options: ["Náufrago", "Forrest Gump", "La terminal", "El capitán Phillips"],
                answer: "Náufrago"
            },
            {
                question: "¿Qué actor interpreta a Wolverine en las películas de X-Men?",
                options: ["Hugh Jackman", "Ryan Reynolds", "Chris Hemsworth", "Christian Bale"],
                answer: "Hugh Jackman"
            },
            {
                question: "¿En qué película aparece el personaje de Harley Quinn por primera vez?",
                options: ["Escuadrón suicida", "Birds of Prey", "El caballero de la noche", "Liga de la Justicia"],
                answer: "Escuadrón suicida"
            },
            {
                question: "¿Qué película animada de Disney está basada en la historia de China?",
                options: ["Mulan", "Aladdin", "Pocahontas", "La sirenita"],
                answer: "Mulan"
            },
            {
                question: "¿Quién interpretó a Neo en la película Matrix?",
                options: ["Keanu Reeves", "Brad Pitt", "Tom Cruise", "Will Smith"],
                answer: "Keanu Reeves"
            },
            {
                question: "¿Qué película ganó el Oscar a Mejor Película en 1994?",
                options: ["Forrest Gump", "Pulp Fiction", "Cadena perpetua", "El Rey León"],
                answer: "Forrest Gump"
            },
            {
                question: "¿Qué director es conocido por sus películas de terror como 'Halloween'?",
                options: ["John Carpenter", "Wes Craven", "Alfred Hitchcock", "James Wan"],
                answer: "John Carpenter"
            },
            {
                question: "¿Qué película trata sobre un hombre que repite el mismo día una y otra vez?",
                options: ["Atrapado en el tiempo", "El día de la marmota", "Source Code", "Interstellar"],
                answer: "El día de la marmota"
            },
            {
                question: "¿Qué película de superhéroes está ambientada en Wakanda?",
                options: ["Black Panther", "Capitán América", "Thor", "Iron Man"],
                answer: "Black Panther"
            },
            {
                question: "¿Quién interpretó a la Reina Isabel II en la película 'La Reina'?",
                options: ["Helen Mirren", "Meryl Streep", "Judi Dench", "Kate Winslet"],
                answer: "Helen Mirren"
            },
            {
                question: "¿Qué película está basada en la novela de J.R.R. Tolkien?",
                options: ["El Señor de los Anillos", "Harry Potter", "Las Crónicas de Narnia", "Juego de Tronos"],
                answer: "El Señor de los Anillos"
            },
            {
                question: "¿Qué película cuenta la historia de un pianista en la Segunda Guerra Mundial?",
                options: ["El pianista", "La lista de Schindler", "El niño con el pijama de rayas", "Salvar al soldado Ryan"],
                answer: "El pianista"
            },
            {
                question: "¿Qué director dirigió 'Avatar'?",
                options: ["James Cameron", "Steven Spielberg", "George Lucas", "Peter Jackson"],
                answer: "James Cameron"
            },
            {
                question: "¿Qué película trata sobre un hombre que sufre de pérdida de memoria a corto plazo?",
                options: ["Memento", "Origen", "Shutter Island", "Shrek"],
                answer: "Memento"
            },
            {
                question: "¿Qué actor interpreta a Sherlock Holmes en las películas dirigidas por Guy Ritchie?",
                options: ["Robert Downey Jr.", "Benedict Cumberbatch", "Jonny Lee Miller", "Ian McKellen"],
                answer: "Robert Downey Jr."
            },
            {
                question: "¿Qué película ganó el Oscar a Mejor Película en 2014?",
                options: ["12 años de esclavitud", "Gravity", "American Hustle", "El lobo de Wall Street"],
                answer: "12 años de esclavitud"
            },
            {
                question: "¿Qué película está basada en el musical de Broadway sobre los padres de Tracy Turnblad?",
                options: ["Hairspray", "Mamma Mia", "Los Miserables", "Chicago"],
                answer: "Hairspray"
            },
            {
                question: "¿Qué película trata sobre un hombre que cría a un niño como si estuviera en un reality show?",
                options: ["El show de Truman", "Matrix", "El sexto sentido", "Forrest Gump"],
                answer: "El show de Truman"
            },
            {
                question: "¿Qué película de Disney-Pixar trata sobre una familia de superhéroes?",
                options: ["Los Increíbles", "Monsters Inc.", "Buscando a Nemo", "Cars"],
                answer: "Los Increíbles"
            },
            {
                question: "¿Quién interpretó a Maléfica en la película live-action de Disney?",
                options: ["Angelina Jolie", "Charlize Theron", "Nicole Kidman", "Cate Blanchett"],
                answer: "Angelina Jolie"
            },
            {
                question: "¿Qué película trata sobre un hombre que viaja en el tiempo para salvar a John Connor?",
                options: ["Terminator", "Predator", "RoboCop", "Alien"],
                answer: "Terminator"
            },
            {
                question: "¿Qué película está basada en la vida de Ray Charles?",
                options: ["Ray", "Walk the Line", "Amadeus", "Bohemian Rhapsody"],
                answer: "Ray"
            },
            {
                question: "¿Qué director es conocido por sus películas de animación stop-motion como 'Pesadilla antes de Navidad'?",
                options: ["Tim Burton", "Guillermo del Toro", "Henry Selick", "Wes Anderson"],
                answer: "Tim Burton"
            },
            {
                question: "¿Qué película trata sobre un grupo de hombres que organizan un club de lucha?",
                options: ["El club de la lucha", "American History X", "Trainspotting", "Miedo y asco en Las Vegas"],
                answer: "El club de la lucha"
            },
            {
                question: "¿Qué actor interpreta a John Wick?",
                options: ["Keanu Reeves", "Jason Statham", "Bruce Willis", "Tom Hardy"],
                answer: "Keanu Reeves"
            },
            {
                question: "¿Qué película ganó el Oscar a Mejor Película en 2008?",
                options: ["Slumdog Millionaire", "El curioso caso de Benjamin Button", "Milk", "El caballero de la noche"],
                answer: "Slumdog Millionaire"
            },
            {
                question: "¿Qué película trata sobre un espía que sufre de amnesia?",
                options: ["Jason Bourne", "James Bond", "Mission Impossible", "Kingsman"],
                answer: "Jason Bourne"
            },
            {
                question: "¿Qué película de Disney trata sobre un niño que quiere ser un luchador?",
                options: ["Big Hero 6", "Wreck-It Ralph", "Lilo & Stitch", "Los Increíbles"],
                answer: "Big Hero 6"
            },
            {
                question: "¿Quién interpretó a Katniss Everdeen en 'Los juegos del hambre'?",
                options: ["Jennifer Lawrence", "Emma Watson", "Shailene Woodley", "Kristen Stewart"],
                answer: "Jennifer Lawrence"
            },
            {
                question: "¿Qué película trata sobre un hombre que se adentra en los sueños de otras personas?",
                options: ["Origen", "Matrix", "El origen del planeta de los simios", "Shutter Island"],
                answer: "Origen"
            },
            {
                question: "¿Qué película está basada en la novela 'Do Androids Dream of Electric Sheep?'",
                options: ["Blade Runner", "Matrix", "Terminator", "Minority Report"],
                answer: "Blade Runner"
            },
            {
                question: "¿Qué director es conocido por sus películas de terror como 'Psicosis'?",
                options: ["Alfred Hitchcock", "Wes Craven", "John Carpenter", "James Wan"],
                answer: "Alfred Hitchcock"
            },
            {
                question: "¿Qué película trata sobre un hombre que se queda atrapado en Marte?",
                options: ["Marte", "Interstellar", "Gravity", "Apollo 13"],
                answer: "Marte"
            },
            {
                question: "¿Qué actor interpreta a Tony Stark en el Universo Cinematográfico de Marvel?",
                options: ["Robert Downey Jr.", "Chris Evans", "Chris Hemsworth", "Mark Ruffalo"],
                answer: "Robert Downey Jr."
            },
            {
                question: "¿Qué película ganó el Oscar a Mejor Película en 2010?",
                options: ["The Hurt Locker", "Avatar", "Distrito 9", "Up en el aire"],
                answer: "The Hurt Locker"
            },
            {
                question: "¿Qué película trata sobre un hombre que se hace pasar por un profesor sustituto?",
                options: ["Mentes peligrosas", "El club de los poetas muertos", "Los sustitutos", "Entre maestros"],
                answer: "Los sustitutos"
            },
            {
                question: "¿Qué película de Disney trata sobre un ratón que cocina?",
                options: ["Ratatouille", "Buscando a Nemo", "Los Increíbles", "Cars"],
                answer: "Ratatouille"
            },
            {
                question: "¿Quién interpretó a James Bond en 'Casino Royale'?",
                options: ["Daniel Craig", "Pierce Brosnan", "Sean Connery", "Roger Moore"],
                answer: "Daniel Craig"
            },
            {
                question: "¿Qué película trata sobre un hombre que descubre que es el elegido para liberar a Matrix?",
                options: ["Matrix", "Terminator", "Blade Runner", "Minority Report"],
                answer: "Matrix"
            },
            {
                question: "¿Qué película está basada en la vida de Freddie Mercury?",
                options: ["Bohemian Rhapsody", "Rocketman", "Elvis", "Walk the Line"],
                answer: "Bohemian Rhapsody"
            },
            {
                question: "¿Qué director es conocido por sus películas de animación como 'Spirited Away'?",
                options: ["Hayao Miyazaki", "Isao Takahata", "Mamoru Hosoda", "Makoto Shinkai"],
                answer: "Hayao Miyazaki"
            },
            {
                question: "¿Qué película trata sobre un hombre que viaja en el tiempo para cambiar el pasado?",
                options: ["Volver al futuro", "Terminator", "Looper", "X-Men: días del futuro pasado"],
                answer: "Volver al futuro"
            },
            {
                question: "¿Qué actor interpreta a Black Panther en el Universo Cinematográfico de Marvel?",
                options: ["Chadwick Boseman", "Michael B. Jordan", "Idris Elba", "Don Cheadle"],
                answer: "Chadwick Boseman"
            },
            {
                question: "¿Qué película ganó el Oscar a Mejor Película en 2012?",
                options: ["The Artist", "Hugo", "Midnight in Paris", "The Help"],
                answer: "The Artist"
            },
            {
                question: "¿Qué película trata sobre un hombre que se hace pasar por un profesor en una escuela de mujeres?",
                options: ["She's the Man", "Chicas pesadas", "10 cosas que odio de ti", "Easy A"],
                answer: "She's the Man"
            },
            {
                question: "¿Qué película de Disney trata sobre una joven que se convierte en princesa?",
                options: ["La princesa y el sapo", "Enredados", "Frozen", "Valiente"],
                answer: "La princesa y el sapo"
            },
            {
                question: "¿Quién interpretó a Jack Sparrow en 'Piratas del Caribe'?",
                options: ["Johnny Depp", "Orlando Bloom", "Geoffrey Rush", "Javier Bardem"],
                answer: "Johnny Depp"
            },
            {
                question: "¿Qué película trata sobre un hombre que lucha contra criaturas alienígenas en un juego de survival?",
                options: ["Depredador", "Alien", "The Thing", "Starship Troopers"],
                answer: "Depredador"
            },
            {
                question: "¿Qué película está basada en la vida de Steve Jobs?",
                options: ["Jobs", "The Social Network", "The Imitation Game", "The Founder"],
                answer: "Jobs"
            },
            {
                question: "¿Qué director es conocido por sus películas de ciencia ficción como '2001: Una odisea del espacio'?",
                options: ["Stanley Kubrick", "Steven Spielberg", "Ridley Scott", "James Cameron"],
                answer: "Stanley Kubrick"
            },
            {
                question: "¿Qué película trata sobre un hombre que se hace pasar por un agente secreto?",
                options: ["Mr. & Mrs. Smith", "Kingsman", "Spy", "Austin Powers"],
                answer: "Austin Powers"
            },
            {
                question: "¿Qué actor interpreta a Thor en el Universo Cinematográfico de Marvel?",
                options: ["Chris Hemsworth", "Chris Evans", "Tom Hiddleston", "Anthony Hopkins"],
                answer: "Chris Hemsworth"
            },
            {
                question: "¿Qué película ganó el Oscar a Mejor Película en 2016?",
                options: ["Spotlight", "El renacido", "Mad Max: furia en la carretera", "The Big Short"],
                answer: "Spotlight"
            },
            {
                question: "¿Qué película trata sobre un hombre que se hace pasar por un estudiante de secundaria?",
                options: ["17 otra vez", "Superbad", "American Pie", "The Breakfast Club"],
                answer: "17 otra vez"
            },
            {
                question: "¿Qué película de Disney trata sobre un niño que viaja a la tierra de los muertos?",
                options: ["Coco", "Moana", "Frozen", "Encanto"],
                answer: "Coco"
            },
            {
                question: "¿Quién interpretó a Hannibal Lecter en 'El silencio de los corderos'?",
                options: ["Anthony Hopkins", "Jodie Foster", "Mads Mikkelsen", "Brian Cox"],
                answer: "Anthony Hopkins"
            },
            {
                question: "¿Qué película trata sobre un hombre que lucha contra un tiburón asesino?",
                options: ["Tiburón", "Deep Blue Sea", "The Meg", "Open Water"],
                answer: "Tiburón"
            },
            {
                question: "¿Qué película está basada en la vida de Mark Zuckerberg?",
                options: ["The Social Network", "Jobs", "The Imitation Game", "The Founder"],
                answer: "The Social Network"
            },
            {
                question: "¿Qué director es conocido por sus películas de superhéroes como 'The Avengers'?",
                options: ["Joss Whedon", "James Gunn", "Zack Snyder", "Patty Jenkins"],
                answer: "Joss Whedon"
            },
            {
                question: "¿Qué película trata sobre un hombre que se hace pasar por un profesor de música?",
                options: ["School of Rock", "Whiplash", "Ray", "Amadeus"],
                answer: "School of Rock"
            },
            {
                question: "¿Qué actor interpreta a Captain America en el Universo Cinematográfico de Marvel?",
                options: ["Chris Evans", "Chris Hemsworth", "Robert Downey Jr.", "Mark Ruffalo"],
                answer: "Chris Evans"
            },
            {
                question: "¿Qué película ganó el Oscar a Mejor Película en 2018?",
                options: ["La forma del agua", "Tres anuncios en las afueras", "Dunkerque", "Lady Bird"],
                answer: "La forma del agua"
            },
            {
                question: "¿Qué película trata sobre un hombre que se hace pasar por un periodista?",
                options: ["Almost Famous", "Spotlight", "The Post", "Zodiac"],
                answer: "Almost Famous"
            },
            {
                question: "¿Qué película de Disney trata sobre una joven que descubre que tiene poderes mágicos?",
                options: ["Encanto", "Frozen", "Moana", "Raya y el último dragón"],
                answer: "Encanto"
            },
            {
                question: "¿Quién interpretó a The Joker en 'The Dark Knight'?",
                options: ["Heath Ledger", "Joaquin Phoenix", "Jack Nicholson", "Jared Leto"],
                answer: "Heath Ledger"
            },
            {
                question: "¿Qué película trata sobre un hombre que lucha contra un virus mortal?",
                options: ["Estallido", "Contagio", "28 días después", "Soy leyenda"],
                answer: "Contagio"
            },
            {
                question: "¿Qué película está basada en la vida de Stephen Hawking?",
                options: ["La teoría del todo", "Una mente brillante", "El código Enigma", "The Imitation Game"],
                answer: "La teoría del todo"
            },
            {
                question: "¿Qué director es conocido por sus películas de animación como 'Shrek'?",
                options: ["Andrew Adamson", "John Lasseter", "Brad Bird", "Pete Docter"],
                answer: "Andrew Adamson"
            },
            {
                question: "¿Qué película trata sobre un hombre que se hace pasar por un agente del FBI?",
                options: ["Donnie Brasco", "El infiltrado", "The Departed", "Catch Me If You Can"],
                answer: "Catch Me If You Can"
            },
            {
                question: "¿Qué actor interpreta a Hulk en el Universo Cinematográfico de Marvel?",
                options: ["Mark Ruffalo", "Edward Norton", "Eric Bana", "Lou Ferrigno"],
                answer: "Mark Ruffalo"
            },
            {
                question: "¿Qué película ganó el Oscar a Mejor Película en 2021?",
                options: ["Nomadland", "El juicio de los 7 de Chicago", "Mank", "La padre"],
                answer: "Nomadland"
            },
            {
                question: "¿Qué película trata sobre un hombre que se hace pasar por un cantante de ópera?",
                options: ["Mrs. Doubtfire", "Tootsie", "Victor Victoria", "Some Like It Hot"],
                answer: "Mrs. Doubtfire"
            },
            {
                question: "¿Qué película de Disney trata sobre una joven que se convierte en una sirena?",
                options: ["La sirenita", "Frozen", "Moana", "Encanto"],
                answer: "La sirenita"
            },
            {
                question: "¿Quién interpretó a Iron Man en el Universo Cinematográfico de Marvel?",
                options: ["Robert Downey Jr.", "Chris Evans", "Chris Hemsworth", "Mark Ruffalo"],
                answer: "Robert Downey Jr."
            },
            {
                question: "¿Qué película trata sobre un hombre que lucha contra un monstruo en Nueva York?",
                options: ["Godzilla", "King Kong", "Cloverfield", "Pacific Rim"],
                answer: "King Kong"
            },
            {
                question: "¿Qué película está basada en la vida de Alan Turing?",
                options: ["The Imitation Game", "Una mente brillante", "La teoría del todo", "The Social Network"],
                answer: "The Imitation Game"
            },
            {
                question: "¿Qué director es conocido por sus películas de terror como 'El conjuro'?",
                options: ["James Wan", "Wes Craven", "John Carpenter", "Alfred Hitchcock"],
                answer: "James Wan"
            },
            {
                question: "¿Qué película trata sobre un hombre que se hace pasar por un padre de familia?",
                options: ["Mrs. Doubtfire", "Tootsie", "Victor Victoria", "Some Like It Hot"],
                answer: "Mrs. Doubtfire"
            },
            {
                question: "¿Qué actor interpreta a Spider-Man en el Universo Cinematográfico de Marvel?",
                options: ["Tom Holland", "Tobey Maguire", "Andrew Garfield", "Jake Gyllenhaal"],
                answer: "Tom Holland"
            },
            {
                question: "¿Qué película ganó el Oscar a Mejor Película en 2019?",
                options: ["Green Book", "Roma", "Black Panther", "Bohemian Rhapsody"],
                answer: "Green Book"
            },
            {
                question: "¿Qué película trata sobre un hombre que se hace pasar por un profesor de historia?",
                options: ["School of Rock", "Whiplash", "The History Boys", "Dead Poets Society"],
                answer: "The History Boys"
            },
            {
                question: "¿Qué película de Disney trata sobre una joven que se convierte en una guerrera?",
                options: ["Mulan", "Pocahontas", "Brave", "Moana"],
                answer: "Mulan"
            },
            {
                question: "¿Quién interpretó a The Joker en 'Joker'?",
                options: ["Joaquin Phoenix", "Heath Ledger", "Jack Nicholson", "Jared Leto"],
                answer: "Joaquin Phoenix"
            },
            {
                question: "¿Qué película trata sobre un hombre que lucha contra un dinosaurio clonado?",
                options: ["Jurassic Park", "King Kong", "Godzilla", "Pacific Rim"],
                answer: "Jurassic Park"
            },
            {
                question: "¿Qué película está basada en la vida de Ray Kroc?",
                options: ["The Founder", "Jobs", "The Social Network", "The Wolf of Wall Street"],
                answer: "The Founder"
            },
            {
                question: "¿Qué director es conocido por sus películas de animación como 'Toy Story'?",
                options: ["John Lasseter", "Andrew Stanton", "Brad Bird", "Pete Docter"],
                answer: "John Lasseter"
            },
            {
                question: "¿Qué película trata sobre un hombre que se hace pasar por un príncipe?",
                options: ["The Prince and Me", "The Princess Diaries", "Coming to America", "The Kid"],
                answer: "Coming to America"
            },
            {
                question: "¿Qué actor interpreta a Doctor Strange en el Universo Cinematográfico de Marvel?",
                options: ["Benedict Cumberbatch", "Robert Downey Jr.", "Chris Evans", "Tom Hiddleston"],
                answer: "Benedict Cumberbatch"
            },
            {
                question: "¿Qué película ganó el Oscar a Mejor Película en 2017?",
                options: ["Moonlight", "La La Land", "Manchester by the Sea", "Arrival"],
                answer: "Moonlight"
            },
            {
                question: "¿Qué película trata sobre un hombre que se hace pasar por un agente de la CIA?",
                options: ["Spy", "Kingsman", "The Man from U.N.C.L.E.", "Mission Impossible"],
                answer: "Spy"
            },
            {
                question: "¿Qué película de Disney trata sobre una joven que se convierte en una princesa guerrera?",
                options: ["Raya y el último dragón", "Moana", "Frozen", "Brave"],
                answer: "Raya y el último dragón"
            },
    {
        question: "¿En qué película un joven descubre que es un mago y asiste a la escuela Hogwarts?",
        options: ["El Señor de los Anillos", "Harry Potter", "Las Crónicas de Narnia", "Percy Jackson"],
        answer: "Harry Potter"
    },
    {
        question: "¿Qué película de Disney trata sobre una princesa que tiene poderes mágicos para crear hielo?",
        options: ["Frozen", "Moana", "Enredados", "Valiente"],
        answer: "Frozen"
    },
    {
        question: "¿Quién interpretó a Jack Dawson en la película Titanic?",
        options: ["Brad Pitt", "Johnny Depp", "Leonardo DiCaprio", "Tom Cruise"],
        answer: "Leonardo DiCaprio"
    },
    {
        question: "¿Qué película cuenta la historia de un robot llamado WALL-E?",
        options: ["Inteligencia Artificial", "Yo, Robot", "WALL-E", "Transformers"],
        answer: "WALL-E"
    },
    {
        question: "¿En qué película aparece el personaje Thanos como el villano principal?",
        options: ["Avengers: Infinity War", "Guardianes de la Galaxia", "Thor: Ragnarok", "Capitán América: Civil War"],
        answer: "Avengers: Infinity War"
    },
    {
        question: "¿Qué director dirigió la película 'El Padrino'?",
        options: ["Martin Scorsese", "Steven Spielberg", "Francis Ford Coppola", "Alfred Hitchcock"],
        answer: "Francis Ford Coppola"
    },
    {
        question: "¿Qué película ganó el Oscar a Mejor Película en 2020?",
        options: ["Parásitos", "1917", "Joker", "Érase una vez en Hollywood"],
        answer: "Parásitos"
    },
    {
        question: "¿Qué actor interpreta a Iron Man en el Universo Cinematográfico de Marvel?",
        options: ["Chris Evans", "Chris Hemsworth", "Robert Downey Jr.", "Mark Ruffalo"],
        answer: "Robert Downey Jr."
    },
    {
        question: "¿En qué película aparece la frase 'Hasta el infinito y más allá'?",
        options: ["Star Wars", "Toy Story", "Buzz Lightyear", "Guardianes de la Galaxia"],
        answer: "Toy Story"
    },
    {
        question: "¿Qué película está basada en el libro de Stephen King 'Rita Hayworth y la redención de Shawshank'?",
        options: ["It", "El resplandor", "Cadena perpetua", "Misery"],
        answer: "Cadena perpetua"
    },
    {
        question: "¿Qué película presenta a un grupo de hackers llamado 'Fsociety'?",
        options: ["Blackhat", "Mr. Robot", "Hackers", "Matrix"],
        answer: "Mr. Robot"
    },
    {
        question: "¿Quién dirigió la película 'Pulp Fiction'?",
        options: ["Quentin Tarantino", "Martin Scorsese", "Guy Ritchie", "Steven Soderbergh"],
        answer: "Quentin Tarantino"
    }
];

function selectRandomQuestions() {
    const shuffled = [...questionBank].sort(() => 0.5 - Math.random());
    selectedQuestions = shuffled.slice(0, 10);
}

function startGame() {
    score = 0;
    currentQuestionIndex = 0;
    selectRandomQuestions();
    scoreElement.textContent = score;
    currentQuestionElement.textContent = `1/${selectedQuestions.length}`;
    
    isPlaying = true;
    startButton.disabled = true;
    repeatButton.disabled = false;
    
    showQuestion();
}

function showQuestion() {
    if (currentQuestionIndex >= selectedQuestions.length) {
        endGame();
        return;
    }
    
    const currentQuestion = selectedQuestions[currentQuestionIndex];
    questionText.textContent = currentQuestion.question;
    currentQuestionElement.textContent = `${currentQuestionIndex + 1}/${selectedQuestions.length}`;
    
    optionsContainer.innerHTML = '';
    
    currentQuestion.options.forEach(option => {
        const optionElement = document.createElement('div');
        optionElement.classList.add('option');
        optionElement.textContent = option;
        optionElement.dataset.option = option;
        optionElement.addEventListener('click', () => checkAnswer(option));
        optionsContainer.appendChild(optionElement);
    });
    
    // Leemos la pregunta y, SOLO CUANDO TERMINE, iniciamos el timer y el micrófono.
    readQuestion(currentQuestion, () => {
        if (isPlaying) {
            startTimer();
            if (recognition) {
                try {
                    recognition.start();
                } catch(e) {
                    console.error("El reconocimiento de voz ya estaba iniciado.", e);
                }
            }
        }
    });
}

function readQuestion(question, onEndCallback) {
    if ('speechSynthesis' in window && isPlaying) {
        // CORRECCIÓN CLAVE 1: Cancelar cualquier voz pendiente antes de hablar.
        // Esto evita que se reproduzcan preguntas antiguas que quedaron en la cola.
        window.speechSynthesis.cancel();

        const speech = new SpeechSynthesisUtterance();
        speech.text = `${question.question}. Las opciones son: ${question.options.join(", ")}`;
        speech.lang = 'es-ES';
        speech.volume = 1;
        speech.rate = 1;
        speech.pitch = 1;

        // El callback se ejecutará solo cuando la voz termine.
        speech.onend = () => {
            if (onEndCallback) {
                onEndCallback();
            }
        };

        // Si ocurre un error, también intentamos ejecutar el callback para no bloquear el juego.
        speech.onerror = (event) => {
            console.error("Error en la síntesis de voz:", event);
            if (onEndCallback) {
                onEndCallback();
            }
        };
        
        window.speechSynthesis.speak(speech);
    } else {
        if (onEndCallback) {
            onEndCallback();
        }
    }
}

function startTimer() {
    if (!isPlaying) return;
    
    timeLeft = 15;
    timeElement.textContent = timeLeft;
    
    clearInterval(timer);
    timer = setInterval(() => {
        timeLeft--;
        timeElement.textContent = timeLeft;
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            messageContainer.textContent = "¡Tiempo agotado!";
            if(recognition) recognition.stop(); // Detener el micrófono
            setTimeout(nextQuestion, 2000);
        }
    }, 1000);
}

function checkAnswer(selectedOption) {
    if (!isPlaying) return;
    
    // Detener todo para procesar la respuesta
    isPlaying = false; // Pausar el juego temporalmente
    clearInterval(timer);
    if (recognition) {
        recognition.stop();
    }
    window.speechSynthesis.cancel(); // Detener cualquier voz

    const currentQuestion = selectedQuestions[currentQuestionIndex];
    const isCorrect = selectedOption.toLowerCase() === currentQuestion.answer.toLowerCase();
    
    if (isCorrect) {
        score += 10;
        scoreElement.textContent = score;
        messageContainer.textContent = "¡Correcto! +10 puntos";
        messageContainer.style.color = "#00ff80";
    } else {
        messageContainer.textContent = `Incorrecto. La respuesta era: ${currentQuestion.answer}`;
        messageContainer.style.color = "#ff0080";
    }
    
    const options = document.querySelectorAll('.option');
    options.forEach(option => {
        option.style.pointerEvents = 'none';
        if (option.dataset.option.toLowerCase() === currentQuestion.answer.toLowerCase()) {
            option.classList.add('correct');
        } else if (option.dataset.option.toLowerCase() === selectedOption.toLowerCase()) {
            option.classList.add('incorrect');
        }
    });
    
    setTimeout(nextQuestion, 3000);
}

function nextQuestion() {
    currentQuestionIndex++;
    messageContainer.textContent = '';
    messageContainer.style.color = '#e0e0e0';
    isPlaying = true; // Reanudar el juego
    
    if (currentQuestionIndex < selectedQuestions.length) {
        showQuestion();
    } else {
        endGame();
    }
}

function endGame() {
    isPlaying = false;
    clearInterval(timer);
    startButton.disabled = false;
    repeatButton.disabled = true;
    
    questionText.textContent = "¡Juego terminado!";
    optionsContainer.innerHTML = '';
    currentQuestionElement.textContent = `${selectedQuestions.length}/${selectedQuestions.length}`;
    
    Swal.fire({
        title: '¡Quiz completado!',
        html: `Obtuviste <b>${score}</b> puntos de <b>${selectedQuestions.length * 10}</b> posibles`,
        icon: 'success',
        confirmButtonText: 'Jugar de nuevo',
        background: '#0f0c29',
        color: '#fff',
        customClass: { confirmButton: 'swal-btn' }
    }).then((result) => {
        if (result.isConfirmed) {
            // Reiniciar estado para un nuevo juego
            currentQuestionIndex = 0;
            score = 0;
            scoreElement.textContent = '0';
            currentQuestionElement.textContent = '0/10';
            questionText.textContent = 'Presiona "Comenzar" para jugar';
        }
    });
}

function setupVoiceRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        messageContainer.textContent = "Tu navegador no soporta reconocimiento de voz";
        return null;
    }
    
    const rec = new SpeechRecognition();
    rec.lang = 'es-ES';
    rec.continuous = false;
    rec.interimResults = false;
    
    rec.onresult = function(event) {
        const transcript = event.results[0][0].transcript.toLowerCase().trim();
        checkVoiceAnswer(transcript);
    };
    
    rec.onerror = function(event) {
        if (event.error !== 'no-speech') {
            console.error('Error en reconocimiento de voz:', event.error);
        }
    };
    
    return rec;
}

function checkVoiceAnswer(transcript) {
    if (!isPlaying) return;
    
    const currentQuestion = selectedQuestions[currentQuestionIndex];
    const foundOption = currentQuestion.options.find(opt => transcript.includes(opt.toLowerCase()));
    if(foundOption) {
        checkAnswer(foundOption);
        return;
    }

    const numberMap = {
        'uno': 0, 'primera': 0, '1': 0,
        'dos': 1, 'segunda': 1, '2': 1,
        'tres': 2, 'tercera': 2, '3': 2,
        'cuatro': 3, 'cuarta': 3, '4': 3
    };

    for (const key in numberMap) {
        if (transcript.includes(key)) {
            const index = numberMap[key];
            if(index < currentQuestion.options.length) {
                checkAnswer(currentQuestion.options[index]);
                return;
            }
        }
    }
}

function init() {
    recognition = setupVoiceRecognition();
    startButton.addEventListener('click', startGame);
    
    repeatButton.addEventListener('click', () => {
        if (isPlaying) {
            // CORRECCIÓN CLAVE 2: Al repetir, también usamos el callback
            // para reiniciar el timer y el micrófono correctamente.
            const currentQuestion = selectedQuestions[currentQuestionIndex];
            readQuestion(currentQuestion, () => {
                startTimer();
                if (recognition) recognition.start();
            });
        }
    });
}

document.addEventListener('DOMContentLoaded', init);