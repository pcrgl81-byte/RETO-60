const categories = [
  { id: "geografia", name: "🌍 Geografía" },
  { id: "ciencia", name: "🔬 Ciencia" },
  { id: "historia", name: "🏛️ Historia" },
  { id: "deportes", name: "⚽ Deportes" },
  { id: "cultura", name: "📚 Cultura" },
  { id: "matematicas", name: "🧮 Matemáticas" }
];

const questions = [

  // 🌍 GEOGRAFÍA

  { q: "¿Cuál es la capital de Australia?", a: ["Sídney", "Canberra", "Melbourne", "Perth"], correct: 1, image: "🦘", category: "geografia", level: "facil" },
  { q: "¿En qué continente está Egipto?", a: ["Asia", "Europa", "África", "Oceanía"], correct: 2, image: "🏜️", category: "geografia", level: "facil" },
  { q: "¿Cuál es el océano más grande?", a: ["Atlántico", "Índico", "Ártico", "Pacífico"], correct: 3, image: "🌊", category: "geografia", level: "facil" },
  { q: "¿Cuál es la capital de Francia?", a: ["Roma", "París", "Berlín", "Lisboa"], correct: 1, image: "🗼", category: "geografia", level: "facil" },
  { q: "¿En qué país está Machu Picchu?", a: ["México", "Chile", "Perú", "Brasil"], correct: 2, image: "⛰️", category: "geografia", level: "facil" },
  { q: "¿Qué país tiene forma de bota?", a: ["Grecia", "Italia", "Portugal", "Croacia"], correct: 1, image: "👢", category: "geografia", level: "facil" },
  { q: "¿Cuál es la capital de Japón?", a: ["Pekín", "Seúl", "Tokio", "Bangkok"], correct: 2, image: "🗾", category: "geografia", level: "facil" },
  { q: "¿En qué continente está Argentina?", a: ["África", "Asia", "América del Sur", "Europa"], correct: 2, image: "🌎", category: "geografia", level: "facil" },
  { q: "¿Qué mar baña la costa de Barcelona?", a: ["Mar Negro", "Mar Mediterráneo", "Mar Báltico", "Mar Rojo"], correct: 1, image: "🏖️", category: "geografia", level: "facil" },
  { q: "¿Cuál es la capital de Portugal?", a: ["Oporto", "Lisboa", "Coímbra", "Faro"], correct: 1, image: "🇵🇹", category: "geografia", level: "facil" },

  { q: "¿Cuál es el país más extenso del mundo?", a: ["Canadá", "China", "Rusia", "Estados Unidos"], correct: 2, image: "🌐", category: "geografia", level: "medio" },
  { q: "¿Qué cordillera separa España de Francia?", a: ["Alpes", "Pirineos", "Apeninos", "Cárpatos"], correct: 1, image: "🏔️", category: "geografia", level: "medio" },
  { q: "¿Cuál es la capital de Canadá?", a: ["Toronto", "Vancouver", "Ottawa", "Montreal"], correct: 2, image: "🍁", category: "geografia", level: "medio" },
  { q: "¿Qué río atraviesa Budapest?", a: ["Rin", "Danubio", "Sena", "Támesis"], correct: 1, image: "🚣", category: "geografia", level: "medio" },
  { q: "¿En qué país se encuentra el monte Kilimanjaro?", a: ["Kenia", "Tanzania", "Etiopía", "Uganda"], correct: 1, image: "🗻", category: "geografia", level: "medio" },
  { q: "¿Cuál es la capital de Marruecos?", a: ["Casablanca", "Marrakech", "Rabat", "Fez"], correct: 2, image: "🕌", category: "geografia", level: "medio" },
  { q: "¿Qué estrecho separa Europa de África?", a: ["Bósforo", "Gibraltar", "Dardanelos", "Ormuz"], correct: 1, image: "🚢", category: "geografia", level: "medio" },
  { q: "¿Cuál es la isla más grande del mundo?", a: ["Madagascar", "Borneo", "Groenlandia", "Nueva Guinea"], correct: 2, image: "🏝️", category: "geografia", level: "medio" },
  { q: "¿En qué país está la ciudad de Dubrovnik?", a: ["Croacia", "Eslovenia", "Serbia", "Albania"], correct: 0, image: "🏰", category: "geografia", level: "medio" },
  { q: "¿Qué país tiene como capital a Reikiavik?", a: ["Noruega", "Finlandia", "Islandia", "Dinamarca"], correct: 2, image: "❄️", category: "geografia", level: "medio" },

  { q: "¿Cuál es la capital de Bután?", a: ["Katmandú", "Thimphu", "Daca", "Vientián"], correct: 1, image: "🏔️", category: "geografia", level: "dificil" },
  { q: "¿Qué país está completamente rodeado por Sudáfrica?", a: ["Botsuana", "Lesoto", "Namibia", "Esuatini"], correct: 1, image: "🌍", category: "geografia", level: "dificil" },
  { q: "¿Cuál es la capital de Kirguistán?", a: ["Taskent", "Biskek", "Dusambé", "Asjabad"], correct: 1, image: "🗺️", category: "geografia", level: "dificil" },
  { q: "¿Qué río europeo atraviesa más países?", a: ["Rin", "Danubio", "Volga", "Elba"], correct: 1, image: "🌊", category: "geografia", level: "dificil" },
  { q: "¿En qué país se encuentra el desierto de Atacama?", a: ["Perú", "Bolivia", "Chile", "Argentina"], correct: 2, image: "🏜️", category: "geografia", level: "dificil" },
  { q: "¿Cuál es la capital de Moldavia?", a: ["Tirana", "Chisináu", "Skopie", "Sofía"], correct: 1, image: "🏙️", category: "geografia", level: "dificil" },
  { q: "¿Qué país africano tiene como capital a Yamusukro?", a: ["Ghana", "Costa de Marfil", "Senegal", "Benín"], correct: 1, image: "🌍", category: "geografia", level: "dificil" },
  { q: "¿Cuál es el lago más profundo del mundo?", a: ["Victoria", "Tanganica", "Baikal", "Superior"], correct: 2, image: "💧", category: "geografia", level: "dificil" },
  { q: "¿En qué país está la región de Transilvania?", a: ["Hungría", "Rumanía", "Bulgaria", "Polonia"], correct: 1, image: "🧛", category: "geografia", level: "dificil" },
  { q: "¿Qué país tiene como capital a Ulán Bator?", a: ["Kazajistán", "Mongolia", "Nepal", "Laos"], correct: 1, image: "🐎", category: "geografia", level: "dificil" },

  // 🔬 CIENCIA

  { q: "¿Cuál es el planeta más grande?", a: ["Marte", "Saturno", "Júpiter", "Venus"], correct: 2, image: "🪐", category: "ciencia", level: "facil" },
  { q: "¿Cuál es el símbolo químico del oro?", a: ["Ag", "Au", "Fe", "O"], correct: 1, image: "🥇", category: "ciencia", level: "facil" },
  { q: "¿Qué gas necesitamos para respirar?", a: ["Oxígeno", "Helio", "Hidrógeno", "Neón"], correct: 0, image: "🫁", category: "ciencia", level: "facil" },
  { q: "¿Cuántos huesos tiene aproximadamente un adulto?", a: ["106", "206", "306", "406"], correct: 1, image: "🦴", category: "ciencia", level: "facil" },
  { q: "¿Qué órgano bombea la sangre?", a: ["Pulmón", "Cerebro", "Corazón", "Hígado"], correct: 2, image: "❤️", category: "ciencia", level: "facil" },
  { q: "¿Qué estrella ilumina la Tierra?", a: ["Sirio", "El Sol", "Vega", "Polaris"], correct: 1, image: "☀️", category: "ciencia", level: "facil" },
  { q: "¿En qué estado está el agua cuando es hielo?", a: ["Líquido", "Gaseoso", "Sólido", "Plasma"], correct: 2, image: "🧊", category: "ciencia", level: "facil" },
  { q: "¿Qué animal es un mamífero?", a: ["Tiburón", "Delfín", "Trucha", "Pulpo"], correct: 1, image: "🐬", category: "ciencia", level: "facil" },
  { q: "¿Qué parte de la planta absorbe agua?", a: ["Flor", "Hoja", "Raíz", "Fruto"], correct: 2, image: "🌱", category: "ciencia", level: "facil" },
  { q: "¿Cuántos planetas hay en el sistema solar?", a: ["7", "8", "9", "10"], correct: 1, image: "🪐", category: "ciencia", level: "facil" },

  { q: "¿Qué elemento químico tiene el símbolo Fe?", a: ["Flúor", "Hierro", "Fósforo", "Francio"], correct: 1, image: "⚙️", category: "ciencia", level: "medio" },
  { q: "¿Qué científico formuló la teoría de la relatividad?", a: ["Newton", "Einstein", "Galileo", "Darwin"], correct: 1, image: "🧠", category: "ciencia", level: "medio" },
  { q: "¿Cuál es la unidad de fuerza en el Sistema Internacional?", a: ["Julio", "Vatio", "Newton", "Pascal"], correct: 2, image: "💪", category: "ciencia", level: "medio" },
  { q: "¿Qué vitamina produce la piel con ayuda de la luz solar?", a: ["Vitamina A", "Vitamina B12", "Vitamina C", "Vitamina D"], correct: 3, image: "🌞", category: "ciencia", level: "medio" },
  { q: "¿Qué órgano produce la insulina?", a: ["Hígado", "Páncreas", "Riñón", "Bazo"], correct: 1, image: "🧬", category: "ciencia", level: "medio" },
  { q: "¿Cuál es el pH neutro a temperatura ambiente aproximadamente?", a: ["0", "5", "7", "14"], correct: 2, image: "🧪", category: "ciencia", level: "medio" },
  { q: "¿Qué científico propuso la selección natural?", a: ["Pasteur", "Darwin", "Mendel", "Curie"], correct: 1, image: "🐢", category: "ciencia", level: "medio" },
  { q: "¿Qué tipo de animal es una rana?", a: ["Reptil", "Anfibio", "Mamífero", "Ave"], correct: 1, image: "🐸", category: "ciencia", level: "medio" },
  { q: "¿Qué gas es más abundante en la atmósfera terrestre?", a: ["Oxígeno", "Dióxido de carbono", "Nitrógeno", "Argón"], correct: 2, image: "🌫️", category: "ciencia", level: "medio" },
  { q: "¿Qué estructura celular contiene la mayor parte del ADN?", a: ["Membrana", "Núcleo", "Ribosoma", "Citoplasma"], correct: 1, image: "🔬", category: "ciencia", level: "medio" },

  { q: "¿Cuál es la unidad de resistencia eléctrica?", a: ["Amperio", "Ohmio", "Voltio", "Culombio"], correct: 1, image: "⚡", category: "ciencia", level: "dificil" },
  { q: "¿Qué partículas tienen carga eléctrica negativa?", a: ["Protones", "Neutrones", "Electrones", "Fotones"], correct: 2, image: "⚛️", category: "ciencia", level: "dificil" },
  { q: "¿Qué científico descubrió la radiactividad natural?", a: ["Rutherford", "Becquerel", "Bohr", "Fermi"], correct: 1, image: "☢️", category: "ciencia", level: "dificil" },
  { q: "¿Qué orgánulo celular realiza la fotosíntesis?", a: ["Mitocondria", "Cloroplasto", "Lisosoma", "Ribosoma"], correct: 1, image: "🌿", category: "ciencia", level: "dificil" },
  { q: "¿Cuál es la velocidad aproximada de la luz en el vacío?", a: ["30.000 km/s", "150.000 km/s", "300.000 km/s", "500.000 km/s"], correct: 2, image: "💡", category: "ciencia", level: "dificil" },
  { q: "¿Qué tipo de enlace comparte pares de electrones?", a: ["Iónico", "Covalente", "Metálico", "Nuclear"], correct: 1, image: "🧫", category: "ciencia", level: "dificil" },
  { q: "¿Qué ley relaciona presión y volumen de un gas a temperatura constante?", a: ["Ley de Ohm", "Ley de Boyle", "Ley de Hooke", "Ley de Faraday"], correct: 1, image: "🧪", category: "ciencia", level: "dificil" },
  { q: "¿Qué científico desarrolló las leyes del movimiento planetario?", a: ["Kepler", "Copérnico", "Hubble", "Herschel"], correct: 0, image: "🪐", category: "ciencia", level: "dificil" },
  { q: "¿Cuál es el número atómico del carbono?", a: ["4", "6", "8", "12"], correct: 1, image: "⚛️", category: "ciencia", level: "dificil" },
  { q: "¿Qué nombre recibe el paso directo de sólido a gas?", a: ["Condensación", "Fusión", "Sublimación", "Evaporación"], correct: 2, image: "💨", category: "ciencia", level: "dificil" },

  // 🏛️ HISTORIA

  { q: "¿Quién escribió Don Quijote?", a: ["Lope de Vega", "Cervantes", "Góngora", "Quevedo"], correct: 1, image: "📚", category: "historia", level: "facil" },
  { q: "¿En qué año llegó Colón a América?", a: ["1492", "1520", "1453", "1601"], correct: 0, image: "⛵", category: "historia", level: "facil" },
  { q: "¿Qué civilización construyó las pirámides de Giza?", a: ["Romana", "Griega", "Egipcia", "Maya"], correct: 2, image: "🏺", category: "historia", level: "facil" },
  { q: "¿En qué país comenzó el Renacimiento?", a: ["Francia", "Italia", "España", "Alemania"], correct: 1, image: "🎨", category: "historia", level: "facil" },
  { q: "¿Quién fue el primer emperador romano?", a: ["Julio César", "Nerón", "Augusto", "Trajano"], correct: 2, image: "🏛️", category: "historia", level: "facil" },
  { q: "¿En qué ciudad se encuentra la Torre Eiffel?", a: ["Londres", "París", "Roma", "Madrid"], correct: 1, image: "🗼", category: "historia", level: "facil" },
  { q: "¿Quién fue conocido como el Libertador de América?", a: ["Simón Bolívar", "Napoleón", "San Martín", "Hidalgo"], correct: 0, image: "🗡️", category: "historia", level: "facil" },
  { q: "¿Qué muro cayó en 1989?", a: ["Muro de Adriano", "Muro de Berlín", "Gran Muralla", "Muro de las Lamentaciones"], correct: 1, image: "🧱", category: "historia", level: "facil" },
  { q: "¿Quién fue la reina de Egipto famosa por su relación con Roma?", a: ["Nefertiti", "Hatshepsut", "Cleopatra", "Isis"], correct: 2, image: "👑", category: "historia", level: "facil" },
  { q: "¿En qué país se originó la democracia ateniense?", a: ["Italia", "Grecia", "Egipto", "Persia"], correct: 1, image: "🏺", category: "historia", level: "facil" },

  { q: "¿En qué año comenzó la Revolución francesa?", a: ["1776", "1789", "1812", "1848"], correct: 1, image: "🇫🇷", category: "historia", level: "medio" },
  { q: "¿Qué tratado puso fin oficialmente a la Primera Guerra Mundial con Alemania?", a: ["Tratado de Utrecht", "Tratado de Versalles", "Tratado de Roma", "Tratado de París"], correct: 1, image: "📜", category: "historia", level: "medio" },
  { q: "¿Quién fue el primer presidente de Estados Unidos?", a: ["Abraham Lincoln", "Thomas Jefferson", "George Washington", "John Adams"], correct: 2, image: "🇺🇸", category: "historia", level: "medio" },
  { q: "¿Qué pueblo fundó la ciudad de Roma según la tradición?", a: ["Griegos", "Etruscos", "Romanos", "Fenicios"], correct: 1, image: "🐺", category: "historia", level: "medio" },
  { q: "¿Qué dinastía gobernó España durante gran parte de los siglos XVI y XVII?", a: ["Borbones", "Austrias", "Trastámara", "Saboya"], correct: 1, image: "👑", category: "historia", level: "medio" },
  { q: "¿En qué año terminó la Segunda Guerra Mundial?", a: ["1943", "1944", "1945", "1946"], correct: 2, image: "🕊️", category: "historia", level: "medio" },
  { q: "¿Quién lideró la independencia de la India mediante la resistencia no violenta?", a: ["Nehru", "Gandhi", "Jinnah", "Tagore"], correct: 1, image: "🕊️", category: "historia", level: "medio" },
  { q: "¿Qué imperio tenía su capital en Constantinopla?", a: ["Carolingio", "Bizantino", "Persa", "Mongol"], correct: 1, image: "🏰", category: "historia", level: "medio" },
  { q: "¿Qué reina española financió el primer viaje de Colón junto a Fernando?", a: ["Juana I", "Isabel la Católica", "María de Molina", "Isabel II"], correct: 1, image: "👸", category: "historia", level: "medio" },
  { q: "¿En qué año se aprobó la actual Constitución española?", a: ["1975", "1978", "1981", "1982"], correct: 1, image: "📖", category: "historia", level: "medio" },

  { q: "¿Qué paz de 1648 puso fin a la Guerra de los Treinta Años?", a: ["Paz de Augsburgo", "Paz de Westfalia", "Paz de Viena", "Paz de Nimega"], correct: 1, image: "📜", category: "historia", level: "dificil" },
  { q: "¿Qué rey inglés firmó la Carta Magna en 1215?", a: ["Enrique VIII", "Ricardo I", "Juan sin Tierra", "Eduardo I"], correct: 2, image: "👑", category: "historia", level: "dificil" },
  { q: "¿Qué civilización utilizaba la escritura cuneiforme?", a: ["Sumeria", "Inca", "Azteca", "Fenicia"], correct: 0, image: "🪨", category: "historia", level: "dificil" },
  { q: "¿En qué año se produjo la batalla de Lepanto?", a: ["1492", "1571", "1605", "1648"], correct: 1, image: "⚓", category: "historia", level: "dificil" },
  { q: "¿Qué emperador romano legalizó el cristianismo mediante el Edicto de Milán?", a: ["Nerón", "Constantino", "Teodosio", "Augusto"], correct: 1, image: "🏛️", category: "historia", level: "dificil" },
  { q: "¿Qué dinastía china construyó gran parte de la Gran Muralla en su forma más conocida?", a: ["Han", "Tang", "Ming", "Qing"], correct: 2, image: "🐉", category: "historia", level: "dificil" },
  { q: "¿Qué batalla de 732 frenó el avance omeya hacia el norte de Europa occidental?", a: ["Poitiers", "Hastings", "Waterloo", "Austerlitz"], correct: 0, image: "⚔️", category: "historia", level: "dificil" },
  { q: "¿Quién fue el último zar de Rusia?", a: ["Alejandro II", "Nicolás II", "Pedro III", "Iván IV"], correct: 1, image: "🏰", category: "historia", level: "dificil" },
  { q: "¿Qué tratado dividió las zonas de expansión entre Castilla y Portugal en 1494?", a: ["Tratado de Utrecht", "Tratado de Tordesillas", "Tratado de Alcáçovas", "Tratado de Lisboa"], correct: 1, image: "🌎", category: "historia", level: "dificil" },
  { q: "¿Qué rey francés era conocido como el Rey Sol?", a: ["Luis XIII", "Luis XIV", "Luis XV", "Francisco I"], correct: 1, image: "☀️", category: "historia", level: "dificil" },

  // ⚽ DEPORTES

  { q: "¿Cuántos jugadores tiene un equipo de fútbol en el campo?", a: ["9", "10", "11", "12"], correct: 2, image: "⚽", category: "deportes", level: "facil" },
  { q: "¿Cada cuántos años se celebran los Juegos Olímpicos de verano?", a: ["2", "3", "4", "5"], correct: 2, image: "🏅", category: "deportes", level: "facil" },
  { q: "¿En qué deporte se utiliza una raqueta?", a: ["Baloncesto", "Tenis", "Natación", "Atletismo"], correct: 1, image: "🎾", category: "deportes", level: "facil" },
  { q: "¿Cuántos puntos vale un triple en baloncesto?", a: ["1", "2", "3", "4"], correct: 2, image: "🏀", category: "deportes", level: "facil" },
  { q: "¿En qué deporte destaca Rafael Nadal?", a: ["Golf", "Tenis", "Ciclismo", "Fútbol"], correct: 1, image: "🎾", category: "deportes", level: "facil" },
  { q: "¿Qué deporte se practica en una piscina?", a: ["Natación", "Ciclismo", "Rugby", "Esgrima"], correct: 0, image: "🏊", category: "deportes", level: "facil" },
  { q: "¿Qué color tiene el cinturón de mayor nivel en muchas artes marciales?", a: ["Blanco", "Verde", "Negro", "Azul"], correct: 2, image: "🥋", category: "deportes", level: "facil" },
  { q: "¿Cuántos hoyos tiene normalmente un campo de golf?", a: ["9", "12", "18", "24"], correct: 2, image: "⛳", category: "deportes", level: "facil" },
  { q: "¿En qué deporte se utiliza un bate?", a: ["Béisbol", "Tenis", "Balonmano", "Voleibol"], correct: 0, image: "⚾", category: "deportes", level: "facil" },
  { q: "¿Qué país ganó el Mundial de fútbol masculino de 2010?", a: ["Alemania", "Brasil", "España", "Argentina"], correct: 2, image: "🏆", category: "deportes", level: "facil" },

  { q: "¿Cuántos jugadores de cada equipo están en pista en baloncesto?", a: ["4", "5", "6", "7"], correct: 1, image: "🏀", category: "deportes", level: "medio" },
  { q: "¿En qué ciudad se celebra tradicionalmente el torneo de Wimbledon?", a: ["Manchester", "Londres", "Dublín", "Edimburgo"], correct: 1, image: "🎾", category: "deportes", level: "medio" },
  { q: "¿Qué distancia tiene una maratón oficial?", a: ["40 km", "42,195 km", "45 km", "50 km"], correct: 1, image: "🏃", category: "deportes", level: "medio" },
  { q: "¿En qué deporte se disputa el Tour de Francia?", a: ["Atletismo", "Ciclismo", "Automovilismo", "Motociclismo"], correct: 1, image: "🚴", category: "deportes", level: "medio" },
  { q: "¿Cuántos sets debe ganar un jugador para vencer normalmente en un partido masculino de Grand Slam?", a: ["2", "3", "4", "5"], correct: 1, image: "🏆", category: "deportes", level: "medio" },
  { q: "¿Qué selección ganó la Eurocopa masculina de 2008?", a: ["Alemania", "Italia", "España", "Francia"], correct: 2, image: "🇪🇸", category: "deportes", level: "medio" },
  { q: "¿En qué deporte se utiliza el término 'ippon'?", a: ["Judo", "Boxeo", "Esgrima", "Karate"], correct: 0, image: "🥋", category: "deportes", level: "medio" },
  { q: "¿Cuántos minutos dura un partido de rugby union sin contar el descanso?", a: ["60", "70", "80", "90"], correct: 2, image: "🏉", category: "deportes", level: "medio" },
  { q: "¿Qué país es famoso por el origen del sumo?", a: ["China", "Japón", "Corea", "Tailandia"], correct: 1, image: "🇯🇵", category: "deportes", level: "medio" },
  { q: "¿En qué deporte compite un piloto de Fórmula 1?", a: ["Motociclismo", "Automovilismo", "Ciclismo", "Aviación"], correct: 1, image: "🏎️", category: "deportes", level: "medio" },

  { q: "¿Qué atleta estableció el récord mundial masculino de 100 metros en 9,58 segundos?", a: ["Carl Lewis", "Usain Bolt", "Tyson Gay", "Yohan Blake"], correct: 1, image: "🏃", category: "deportes", level: "dificil" },
  { q: "¿En qué año se celebraron los primeros Juegos Olímpicos modernos?", a: ["1888", "1896", "1900", "1904"], correct: 1, image: "🏛️", category: "deportes", level: "dificil" },
  { q: "¿Qué país ganó la primera Copa Mundial de fútbol masculino en 1930?", a: ["Brasil", "Argentina", "Uruguay", "Italia"], correct: 2, image: "🏆", category: "deportes", level: "dificil" },
  { q: "¿Cuántos puntos se conceden por un ensayo en rugby union desde 2017?", a: ["3", "4", "5", "6"], correct: 2, image: "🏉", category: "deportes", level: "dificil" },
  { q: "¿Qué tenista fue conocido como el 'Expreso de Basilea'?", a: ["Rafael Nadal", "Novak Djokovic", "Roger Federer", "Andy Murray"], correct: 2, image: "🎾", category: "deportes", level: "dificil" },
  { q: "¿En qué país nació el taekwondo?", a: ["Japón", "China", "Corea del Sur", "Tailandia"], correct: 2, image: "🥋", category: "deportes", level: "dificil" },
  { q: "¿Qué prueba combina natación, ciclismo y carrera a pie?", a: ["Pentatlón", "Triatlón", "Decatlón", "Heptatlón"], correct: 1, image: "🏊", category: "deportes", level: "dificil" },
  { q: "¿Qué equipo ganó la primera edición de la Copa de Europa de fútbol en 1956?", a: ["Barcelona", "Real Madrid", "Milan", "Benfica"], correct: 1, image: "🏆", category: "deportes", level: "dificil" },
  { q: "¿Qué significa la bandera amarilla en una carrera de Fórmula 1?", a: ["Fin de carrera", "Peligro en pista", "Vuelta rápida", "Parada obligatoria"], correct: 1, image: "🏎️", category: "deportes", level: "dificil" },
  { q: "¿Qué país ha ganado más Copas Mundiales masculinas de fútbol?", a: ["Alemania", "Italia", "Argentina", "Brasil"], correct: 3, image: "🇧🇷", category: "deportes", level: "dificil" },
  // 📚 CULTURA

  { q: "¿Qué idioma se habla en Brasil?", a: ["Español", "Portugués", "Francés", "Italiano"], correct: 1, image: "🇧🇷", category: "cultura", level: "facil" },
  { q: "¿Quién pintó la Mona Lisa?", a: ["Picasso", "Van Gogh", "Leonardo da Vinci", "Dalí"], correct: 2, image: "🖼️", category: "cultura", level: "facil" },
  { q: "¿Cuántas notas musicales hay en la escala básica?", a: ["5", "6", "7", "8"], correct: 2, image: "🎵", category: "cultura", level: "facil" },
  { q: "¿Cuál es el instrumento de seis cuerdas más habitual?", a: ["Flauta", "Guitarra", "Violín", "Trompeta"], correct: 1, image: "🎸", category: "cultura", level: "facil" },
  { q: "¿En qué ciudad está el Museo del Prado?", a: ["Barcelona", "Sevilla", "Madrid", "Valencia"], correct: 2, image: "🏛️", category: "cultura", level: "facil" },
  { q: "¿Quién escribió Romeo y Julieta?", a: ["Charles Dickens", "William Shakespeare", "Oscar Wilde", "Jane Austen"], correct: 1, image: "🎭", category: "cultura", level: "facil" },
  { q: "¿Qué animal representa la sabiduría en muchas culturas?", a: ["Búho", "León", "Caballo", "Tigre"], correct: 0, image: "🦉", category: "cultura", level: "facil" },
  { q: "¿Qué instrumento tiene teclas blancas y negras?", a: ["Violín", "Piano", "Flauta", "Arpa"], correct: 1, image: "🎹", category: "cultura", level: "facil" },
  { q: "¿Cómo se llama el arte de doblar papel?", a: ["Origami", "Mosaico", "Grabado", "Collage"], correct: 0, image: "📄", category: "cultura", level: "facil" },
  { q: "¿Qué personaje de ficción vive en el País de Nunca Jamás?", a: ["Pinocho", "Peter Pan", "Alicia", "Dumbo"], correct: 1, image: "🧚", category: "cultura", level: "facil" },

  { q: "¿Quién compuso Las cuatro estaciones?", a: ["Mozart", "Vivaldi", "Beethoven", "Bach"], correct: 1, image: "🎻", category: "cultura", level: "medio" },
  { q: "¿Qué escritor creó al detective Sherlock Holmes?", a: ["Agatha Christie", "Arthur Conan Doyle", "Edgar Allan Poe", "Jules Verne"], correct: 1, image: "🔎", category: "cultura", level: "medio" },
  { q: "¿Qué movimiento artístico se asocia especialmente con Salvador Dalí?", a: ["Cubismo", "Surrealismo", "Impresionismo", "Barroco"], correct: 1, image: "🎨", category: "cultura", level: "medio" },
  { q: "¿En qué museo se encuentra la obra Guernica de Picasso?", a: ["Museo del Prado", "Museo Reina Sofía", "Museo Thyssen", "Louvre"], correct: 1, image: "🖼️", category: "cultura", level: "medio" },
  { q: "¿Qué escritor escribió Cien años de soledad?", a: ["Mario Vargas Llosa", "Gabriel García Márquez", "Jorge Luis Borges", "Pablo Neruda"], correct: 1, image: "📖", category: "cultura", level: "medio" },
  { q: "¿Qué género musical nació en Nueva Orleans?", a: ["Flamenco", "Jazz", "Reggae", "Tango"], correct: 1, image: "🎷", category: "cultura", level: "medio" },
  { q: "¿Quién esculpió el David de mármol de Florencia?", a: ["Donatello", "Miguel Ángel", "Bernini", "Rodin"], correct: 1, image: "🗿", category: "cultura", level: "medio" },
  { q: "¿Qué idioma clásico utilizaban los antiguos romanos?", a: ["Griego", "Latín", "Arameo", "Sánscrito"], correct: 1, image: "📜", category: "cultura", level: "medio" },
  { q: "¿Qué arquitecto diseñó la Sagrada Familia?", a: ["Frank Lloyd Wright", "Antoni Gaudí", "Le Corbusier", "Norman Foster"], correct: 1, image: "⛪", category: "cultura", level: "medio" },
  { q: "¿Qué novela comienza con la frase «En un lugar de la Mancha»?", a: ["La Regenta", "Don Quijote", "Fortunata y Jacinta", "Lazarillo de Tormes"], correct: 1, image: "📚", category: "cultura", level: "medio" },

  { q: "¿Qué compositor escribió la ópera La flauta mágica?", a: ["Mozart", "Verdi", "Wagner", "Puccini"], correct: 0, image: "🎼", category: "cultura", level: "dificil" },
  { q: "¿Quién escribió la novela Ulises?", a: ["James Joyce", "Virginia Woolf", "Franz Kafka", "Marcel Proust"], correct: 0, image: "📚", category: "cultura", level: "dificil" },
  { q: "¿Qué pintor neerlandés realizó La ronda de noche?", a: ["Vermeer", "Rembrandt", "Rubens", "Van Gogh"], correct: 1, image: "🖼️", category: "cultura", level: "dificil" },
  { q: "¿Qué dramaturgo escribió Esperando a Godot?", a: ["Samuel Beckett", "Bertolt Brecht", "Eugène Ionesco", "Jean-Paul Sartre"], correct: 0, image: "🎭", category: "cultura", level: "dificil" },
  { q: "¿Qué poeta chileno recibió el Nobel de Literatura en 1971?", a: ["Gabriela Mistral", "Pablo Neruda", "Vicente Huidobro", "Nicanor Parra"], correct: 1, image: "✒️", category: "cultura", level: "dificil" },
  { q: "¿Qué arquitecto diseñó el Museo Guggenheim de Bilbao?", a: ["Santiago Calatrava", "Frank Gehry", "Norman Foster", "Renzo Piano"], correct: 1, image: "🏛️", category: "cultura", level: "dificil" },
  { q: "¿A qué movimiento literario pertenece principalmente Federico García Lorca?", a: ["Generación del 98", "Generación del 27", "Romanticismo", "Novecentismo"], correct: 1, image: "✒️", category: "cultura", level: "dificil" },
  { q: "¿Qué pintor creó el cuadro El jardín de las delicias?", a: ["El Bosco", "Brueghel el Viejo", "Goya", "El Greco"], correct: 0, image: "🎨", category: "cultura", level: "dificil" },
  { q: "¿Qué escritor creó el personaje de Gregor Samsa?", a: ["Thomas Mann", "Franz Kafka", "Hermann Hesse", "Albert Camus"], correct: 1, image: "📖", category: "cultura", level: "dificil" },
  { q: "¿Qué compositor terminó la Novena Sinfonía estando prácticamente sordo?", a: ["Bach", "Beethoven", "Schubert", "Haydn"], correct: 1, image: "🎹", category: "cultura", level: "dificil" },

  // 🧮 MATEMÁTICAS

  { q: "¿Cuántos lados tiene un hexágono?", a: ["5", "6", "7", "8"], correct: 1, image: "⬡", category: "matematicas", level: "facil" },
  { q: "¿Cuánto es 12 × 8?", a: ["86", "92", "96", "108"], correct: 2, image: "🧮", category: "matematicas", level: "facil" },
  { q: "¿Cuántos minutos tiene una hora?", a: ["50", "100", "60", "90"], correct: 2, image: "⏰", category: "matematicas", level: "facil" },
  { q: "¿Cuánto es 15 + 27?", a: ["32", "42", "45", "52"], correct: 1, image: "➕", category: "matematicas", level: "facil" },
  { q: "¿Cuál es la mitad de 150?", a: ["50", "65", "75", "80"], correct: 2, image: "➗", category: "matematicas", level: "facil" },
  { q: "¿Cuánto es 9 × 9?", a: ["72", "81", "90", "99"], correct: 1, image: "✖️", category: "matematicas", level: "facil" },
  { q: "¿Cuántos grados tiene un ángulo recto?", a: ["45", "90", "180", "360"], correct: 1, image: "📐", category: "matematicas", level: "facil" },
  { q: "¿Cuál es el resultado de 100 dividido entre 4?", a: ["20", "25", "40", "50"], correct: 1, image: "➗", category: "matematicas", level: "facil" },
  { q: "¿Cuánto es 7 + 8?", a: ["13", "14", "15", "16"], correct: 2, image: "➕", category: "matematicas", level: "facil" },
  { q: "¿Cuántos lados tiene un triángulo?", a: ["2", "3", "4", "5"], correct: 1, image: "🔺", category: "matematicas", level: "facil" },

  { q: "¿Cuál es el resultado de 15²?", a: ["125", "200", "225", "250"], correct: 2, image: "🔢", category: "matematicas", level: "medio" },
  { q: "¿Cuál es el 20 % de 250?", a: ["25", "40", "50", "75"], correct: 2, image: "📊", category: "matematicas", level: "medio" },
  { q: "¿Cuál es el mínimo común múltiplo de 4 y 6?", a: ["8", "10", "12", "24"], correct: 2, image: "🧮", category: "matematicas", level: "medio" },
  { q: "¿Cuánto suman los ángulos interiores de un triángulo?", a: ["90°", "180°", "270°", "360°"], correct: 1, image: "📐", category: "matematicas", level: "medio" },
  { q: "Si x + 7 = 19, ¿cuánto vale x?", a: ["10", "11", "12", "13"], correct: 2, image: "✏️", category: "matematicas", level: "medio" },
  { q: "¿Cuál es la raíz cuadrada de 144?", a: ["10", "11", "12", "14"], correct: 2, image: "√", category: "matematicas", level: "medio" },
  { q: "¿Qué fracción equivale a 0,75?", a: ["1/2", "2/3", "3/4", "4/5"], correct: 2, image: "🍰", category: "matematicas", level: "medio" },
  { q: "¿Cuál es el perímetro de un cuadrado de lado 8 cm?", a: ["16 cm", "24 cm", "32 cm", "64 cm"], correct: 2, image: "⬜", category: "matematicas", level: "medio" },
  { q: "¿Cuánto es 2 elevado a la quinta potencia?", a: ["16", "24", "32", "64"], correct: 2, image: "🔢", category: "matematicas", level: "medio" },
  { q: "¿Cuál es la media de 4, 8 y 12?", a: ["6", "8", "10", "12"], correct: 1, image: "📊", category: "matematicas", level: "medio" },

  { q: "¿Cuál es el valor aproximado de π con cuatro decimales?", a: ["3,1416", "3,1516", "3,1245", "3,1614"], correct: 0, image: "🥧", category: "matematicas", level: "dificil" },
  { q: "¿Cuál es la derivada de x²?", a: ["x", "2x", "x³", "2"], correct: 1, image: "📈", category: "matematicas", level: "dificil" },
  { q: "¿Cuántas diagonales tiene un hexágono?", a: ["6", "8", "9", "12"], correct: 2, image: "⬡", category: "matematicas", level: "dificil" },
  { q: "¿Cuál es la suma de los ángulos interiores de un pentágono?", a: ["360°", "450°", "540°", "720°"], correct: 2, image: "📐", category: "matematicas", level: "dificil" },
  { q: "¿Cuál es el resultado de 3⁴?", a: ["27", "64", "81", "243"], correct: 2, image: "🔢", category: "matematicas", level: "dificil" },
  { q: "¿Qué número es primo?", a: ["21", "27", "29", "33"], correct: 2, image: "🔢", category: "matematicas", level: "dificil" },
  { q: "¿Cuál es la probabilidad de obtener un 6 al lanzar un dado equilibrado?", a: ["1/2", "1/3", "1/6", "1/12"], correct: 2, image: "🎲", category: "matematicas", level: "dificil" },
  { q: "¿Cuál es el determinante de la matriz [[1,2],[3,4]]?", a: ["-2", "2", "10", "14"], correct: 0, image: "🔢", category: "matematicas", level: "dificil" },
  { q: "¿Cuál es el logaritmo en base 10 de 1000?", a: ["2", "3", "10", "100"], correct: 1, image: "📉", category: "matematicas", level: "dificil" },
  { q: "¿Cuál es la solución positiva de x² = 169?", a: ["11", "12", "13", "14"], correct: 2, image: "✏️", category: "matematicas", level: "dificil" },
  // ⭐ PREGUNTAS EXTRA DE CULTURA GENERAL

  { q: "¿Cuál es la capital de Nueva Zelanda?", a: ["Auckland", "Wellington", "Christchurch", "Hamilton"], correct: 1, image: "🇳🇿", category: "geografia", level: "dificil" },
  { q: "¿Qué país tiene más de 17.000 islas?", a: ["Filipinas", "Indonesia", "Japón", "Grecia"], correct: 1, image: "🏝️", category: "geografia", level: "medio" },
  { q: "¿Qué científico formuló las tres leyes clásicas del movimiento?", a: ["Einstein", "Newton", "Galileo", "Faraday"], correct: 1, image: "🍎", category: "ciencia", level: "medio" },
  { q: "¿Qué parte del ojo regula la cantidad de luz que entra?", a: ["Retina", "Córnea", "Iris", "Cristalino"], correct: 2, image: "👁️", category: "ciencia", level: "medio" },
  { q: "¿Qué faraón egipcio tuvo una tumba descubierta casi intacta en 1922?", a: ["Ramsés II", "Tutankamón", "Akenatón", "Keops"], correct: 1, image: "⚱️", category: "historia", level: "medio" },
  { q: "¿Qué navegante completó la primera vuelta al mundo iniciada por Magallanes?", a: ["Vasco da Gama", "Juan Sebastián Elcano", "Américo Vespucio", "James Cook"], correct: 1, image: "⛵", category: "historia", level: "medio" },
  { q: "¿En qué deporte se disputa el torneo de Roland Garros?", a: ["Golf", "Tenis", "Rugby", "Ciclismo"], correct: 1, image: "🎾", category: "deportes", level: "facil" },
  { q: "¿Cuántos jugadores tiene un equipo de voleibol en pista?", a: ["5", "6", "7", "8"], correct: 1, image: "🏐", category: "deportes", level: "facil" },
  { q: "¿Quién escribió La metamorfosis?", a: ["Franz Kafka", "Hermann Hesse", "Albert Camus", "Fiódor Dostoievski"], correct: 0, image: "📖", category: "cultura", level: "medio" },
  { q: "¿Qué artista pintó el techo de la Capilla Sixtina?", a: ["Rafael", "Miguel Ángel", "Leonardo da Vinci", "Botticelli"], correct: 1, image: "🎨", category: "cultura", level: "facil" },
  { q: "¿Cuánto es el 15 % de 200?", a: ["15", "20", "30", "40"], correct: 2, image: "🧮", category: "matematicas", level: "medio" },
  { q: "¿Cuál es el resultado de 7 factorial (7!)?", a: ["720", "2.520", "5.040", "10.080"], correct: 2, image: "🔢", category: "matematicas", level: "dificil" },
  { q: "¿Qué país tiene como capital a Ereván?", a: ["Georgia", "Armenia", "Azerbaiyán", "Albania"], correct: 1, image: "🌍", category: "geografia", level: "dificil" },
  { q: "¿Qué tipo de radiación tiene una longitud de onda mayor que la luz visible?", a: ["Rayos X", "Rayos gamma", "Infrarroja", "Ultravioleta"], correct: 2, image: "🌈", category: "ciencia", level: "dificil" },
  { q: "¿Qué ciudad fue capital del Imperio bizantino?", a: ["Atenas", "Constantinopla", "Alejandría", "Antioquía"], correct: 1, image: "🏛️", category: "historia", level: "medio" },
  { q: "¿Qué país ganó el Mundial de rugby masculino de 2023?", a: ["Francia", "Nueva Zelanda", "Sudáfrica", "Inglaterra"], correct: 2, image: "🏉", category: "deportes", level: "dificil" },
  { q: "¿Qué compositor creó El lago de los cisnes?", a: ["Tchaikovsky", "Chopin", "Debussy", "Liszt"], correct: 0, image: "🩰", category: "cultura", level: "medio" },
  { q: "¿Cuánto suman los ángulos interiores de un hexágono?", a: ["540°", "600°", "720°", "900°"], correct: 2, image: "📐", category: "matematicas", level: "dificil" },
  { q: "¿Cuál es el país más pequeño del mundo por superficie?", a: ["Mónaco", "San Marino", "Liechtenstein", "Ciudad del Vaticano"], correct: 3, image: "🌍", category: "geografia", level: "medio" },
  { q: "¿Qué científico propuso el principio de incertidumbre?", a: ["Niels Bohr", "Werner Heisenberg", "Max Planck", "Erwin Schrödinger"], correct: 1, image: "⚛️", category: "ciencia", level: "dificil" },
];
// =====================================
// MOTOR DEL JUEGO RETO 60
// =====================================

let current = 0;
let score = 0;
let time = 60;
let timerInterval;
let questionTimeout;
let selectedCategory = null;
let selectedDifficulty = "facil";
let gameQuestions = [];
let gameEnded = false;

const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const endScreen = document.getElementById("end-screen");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const timerDisplay = document.getElementById("timer");
const scoreDisplay = document.getElementById("score");
const questionDisplay = document.getElementById("question");
const answersDisplay = document.getElementById("answers");
const progressDisplay = document.getElementById("progress");
const finalScore = document.getElementById("final-score");
const questionImage = document.getElementById("question-image");
const categoriesDisplay = document.getElementById("categories");
const difficultyDisplay = document.getElementById("difficulty");

difficultyDisplay.querySelectorAll("button").forEach(button => {
  button.addEventListener("click", () => {
    selectedDifficulty = button.dataset.level;

    difficultyDisplay.querySelectorAll("button").forEach(btn => {
      btn.classList.remove("selected");
    });

    button.classList.add("selected");
  });
});
const startInfo = startScreen.querySelector("p");

// Mezclar preguntas aleatoriamente
function shuffle(array) {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

// Crear selector de categorías
function showCategories() {
  categoriesDisplay.innerHTML = "";

  categories.forEach(category => {
    const button = document.createElement("button");

    button.textContent = category.name;
    button.className = "category-button";

    button.addEventListener("click", () => {
      selectedCategory = category.id;

      categoriesDisplay.querySelectorAll("button").forEach(btn => {
        btn.classList.remove("selected");
      });

      button.classList.add("selected");
      startBtn.disabled = !(selectedCategory && selectedDifficulty);
      startInfo.textContent = "10 preguntas. 60 segundos.";
    });

    categoriesDisplay.appendChild(button);
  });
}

// Preparar 10 preguntas equilibradas
function prepareQuestions() {
  const categoryQuestions = questions.filter(
    q => q.category === selectedCategory &&
         q.level === selectedDifficulty
  );

  return shuffle(categoryQuestions).slice(0, 10);
}
// Comenzar partida
function startGame() {
  if (!selectedCategory) return;

  clearInterval(timerInterval);
  clearTimeout(questionTimeout);

  gameQuestions = prepareQuestions();

  if (gameQuestions.length !== 10) {
    alert("No hay suficientes preguntas para esta categoría.");
    return;
  }

  current = 0;
  score = 0;
  time = 60;
  gameEnded = false;

  startScreen.hidden = true;
  endScreen.hidden = true;
  gameScreen.hidden = false;

  scoreDisplay.textContent = score;
  timerDisplay.textContent = time;

  showQuestion();

  timerInterval = setInterval(() => {
    time--;
    timerDisplay.textContent = time;

    if (time <= 0) {
      endGame();
    }
  }, 1000);
}

// Mostrar pregunta
function showQuestion() {
  if (gameEnded) return;

  if (current >= gameQuestions.length) {
    endGame();
    return;
  }

  const question = gameQuestions[current];

  questionImage.textContent = question.image;
  questionDisplay.textContent = question.q;

  const levels = {
    facil: "🟢 Fácil",
    medio: "🟠 Media",
    dificil: "🔴 Difícil"
  };

  progressDisplay.textContent =
    `Pregunta ${current + 1} de 10 · ${levels[question.level]}`;

  answersDisplay.innerHTML = "";

  question.a.forEach((answer, index) => {
    const button = document.createElement("button");

    button.textContent = answer;

    button.addEventListener("click", () => {
      checkAnswer(index, button);
    });

    answersDisplay.appendChild(button);
  });
}

// Comprobar respuesta
function checkAnswer(index, selectedButton) {
  if (gameEnded) return;

  const question = gameQuestions[current];
  const buttons = answersDisplay.querySelectorAll("button");

  buttons.forEach(button => {
    button.disabled = true;
  });

  if (index === question.correct) {
    score++;
    selectedButton.classList.add("correct");
  } else {
    selectedButton.classList.add("wrong");
    buttons[question.correct].classList.add("correct");
  }

  scoreDisplay.textContent = score;

  questionTimeout = setTimeout(() => {
    current++;
    showQuestion();
  }, 650);
}

// Terminar partida
function endGame() {
  if (gameEnded) return;

  gameEnded = true;

  clearInterval(timerInterval);
  clearTimeout(questionTimeout);

  gameScreen.hidden = true;
  endScreen.hidden = false;

  finalScore.textContent = `${score}/10`;
let resultMessage = "";

if (score <= 3) {
  resultMessage = "💪 ¡A seguir practicando!";
} else if (score <= 6) {
  resultMessage = "🚀 ¡Vas progresando!";
} else if (score <= 8) {
  resultMessage = "🌟 ¡Muy bien!";
} else {
  resultMessage = "🏆 ¡Eres una máquina!";
}

let messageDisplay = document.getElementById("result-message");

if (!messageDisplay) {
  messageDisplay = document.createElement("p");
  messageDisplay.id = "result-message";
  finalScore.insertAdjacentElement("afterend", messageDisplay);
}

messageDisplay.textContent = resultMessage;
const bestKey = `reto60-best-${selectedCategory}-${selectedDifficulty}`;
  const best = Number(localStorage.getItem(bestKey) || 0);

  if (score > best) {
    localStorage.setItem(bestKey, score);
  }

  const newBest = Math.max(score, best);

  let bestDisplay = document.getElementById("best-score");

  if (!bestDisplay) {
    bestDisplay = document.createElement("p");
    bestDisplay.id = "best-score";
    finalScore.insertAdjacentElement("afterend", bestDisplay);
  }

  const categoryName = categories.find(
    c => c.id === selectedCategory
  ).name;

  bestDisplay.textContent =
    `🏆 Tu récord en ${categoryName}: ${newBest}/10`;

const statsKey = "reto60-statistics";
const stats = JSON.parse(localStorage.getItem(statsKey) || '{"games":0,"totalScore":0,"correctAnswers":0}');

stats.games++;
stats.totalScore += score;
stats.correctAnswers += score;

localStorage.setItem(statsKey, JSON.stringify(stats));
const statsDisplay = document.getElementById("game-statistics") || document.createElement("div");

statsDisplay.id = "game-statistics";

const average = (stats.totalScore / stats.games).toFixed(1);

statsDisplay.innerHTML = `
  <h3>📊 Tus estadísticas</h3>
  <p>🎮 Partidas jugadas: ${stats.games}</p>
  <p>⭐ Puntuación media: ${average}/10</p>
  <p>✅ Respuestas correctas: ${stats.correctAnswers}</p>
`;

endScreen.appendChild(statsDisplay);
}
// Volver al selector
function returnToStart() {
  clearInterval(timerInterval);
  clearTimeout(questionTimeout);

  gameEnded = true;

  endScreen.hidden = true;
  gameScreen.hidden = true;
  startScreen.hidden = false;

  showCategories();
}

// Inicializar
startBtn.disabled = true;
showCategories();

startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", returnToStart);


