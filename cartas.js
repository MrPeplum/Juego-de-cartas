// Biblioteca de tarjetas.
// Para añadir una tarjeta nueva: guarda la imagen en la carpeta "cartas/"
// y añade una línea aquí con su tipo, nombre, colección y archivo.
// Tipos: "principal", "secundario", "lugar", "objeto".
window.CARTAS = [
  // Fantasía
  { id: "dragon-bueno", tipo: "principal", nombre: "Dragón bueno", coleccion: "Fantasía", img: "cartas/dragon-bueno.jpg" },
  { id: "rey-malo-y-tigre", tipo: "secundario", nombre: "Rey malo y tigre", coleccion: "Fantasía", img: "cartas/rey-malo-y-tigre.jpg" },
  { id: "castillo-de-dragones", tipo: "lugar", nombre: "Castillo de dragones", coleccion: "Fantasía", img: "cartas/castillo-de-dragones.jpg" },
  { id: "cueva-escondida", tipo: "lugar", nombre: "Cueva escondida", coleccion: "Fantasía", img: "cartas/cueva-escondida.jpg" },
  { id: "espada-de-caballero", tipo: "objeto", nombre: "Espada de caballero", coleccion: "Fantasía", img: "cartas/espada-de-caballero.jpg" },
  { id: "armadura-de-caballero", tipo: "objeto", nombre: "Armadura de caballero", coleccion: "Fantasía", img: "cartas/armadura-de-caballero.jpg" },

  // Espacio
  { id: "astronauta", tipo: "principal", nombre: "Astronauta en el espacio", coleccion: "Espacio", img: "cartas/astronauta.jpg" },
  { id: "extraterrestre", tipo: "secundario", nombre: "Extraterrestre", coleccion: "Espacio", img: "cartas/extraterrestre.jpg" },
  { id: "base-extraterrestre", tipo: "lugar", nombre: "Base militar extraterrestre", coleccion: "Espacio", img: "cartas/base-extraterrestre.jpg" },
  { id: "lanzadera-nave-espacial", tipo: "lugar", nombre: "Lanzadera de nave espacial", coleccion: "Espacio", img: "cartas/lanzadera-nave-espacial.jpg" },
  { id: "rayo-extraterrestre", tipo: "objeto", nombre: "Rayo extraterrestre", coleccion: "Espacio", img: "cartas/rayo-extraterrestre.jpg" },
  { id: "lanza-espacial", tipo: "objeto", nombre: "Lanza espacial", coleccion: "Espacio", img: "cartas/lanza-espacial.jpg" },

  // Granja
  { id: "granjero", tipo: "principal", nombre: "Granjero", coleccion: "Granja", img: "cartas/granjero.jpg" },
  { id: "hombre-lobo", tipo: "secundario", nombre: "Hombre lobo", coleccion: "Granja", img: "cartas/hombre-lobo.jpg" },
  { id: "cerco-de-ovejas", tipo: "lugar", nombre: "Cerco lleno de ovejas", coleccion: "Granja", img: "cartas/cerco-de-ovejas.jpg" },
  { id: "rio", tipo: "lugar", nombre: "Un río", coleccion: "Granja", img: "cartas/rio.jpg" },
  { id: "escopeta", tipo: "objeto", nombre: "Escopeta", coleccion: "Granja", img: "cartas/escopeta.jpg" },
  { id: "saco-de-ovejas", tipo: "objeto", nombre: "Saco para meter ovejas", coleccion: "Granja", img: "cartas/saco-de-ovejas.jpg" },

  // Bosque mágico
  { id: "hada", tipo: "principal", nombre: "Hada", coleccion: "Bosque mágico", img: "cartas/hada.jpg" },
  { id: "troll", tipo: "secundario", nombre: "Troll", coleccion: "Bosque mágico", img: "cartas/troll.jpg" },
  { id: "casa-cienaga", tipo: "lugar", nombre: "Casa en una ciénaga", coleccion: "Bosque mágico", img: "cartas/casa-cienaga.jpg" },
  { id: "bosque-de-hadas", tipo: "lugar", nombre: "Bosque de hadas", coleccion: "Bosque mágico", img: "cartas/bosque-de-hadas.jpg" },
  { id: "garrote-de-troll", tipo: "objeto", nombre: "Garrote de troll", coleccion: "Bosque mágico", img: "cartas/garrote-de-troll.jpg" },
  { id: "varita-magica", tipo: "objeto", nombre: "Varita mágica", coleccion: "Bosque mágico", img: "cartas/varita-magica.jpg" },

  // Misterio
  { id: "leo-investigador", tipo: "principal", nombre: "Leo investigador", coleccion: "Misterio", img: "cartas/leo-investigador.jpg" },
  { id: "fantasma-travieso", tipo: "secundario", nombre: "Fantasma travieso", coleccion: "Misterio", img: "cartas/fantasma-travieso.jpg" },
  { id: "vampiro-travieso", tipo: "secundario", nombre: "Vampiro travieso", coleccion: "Misterio", img: "cartas/vampiro-travieso.jpg" },
  { id: "casa-encantada", tipo: "lugar", nombre: "Casa encantada", coleccion: "Misterio", img: "cartas/casa-encantada.jpg" },
  { id: "pasadizo-secreto", tipo: "lugar", nombre: "Pasadizo secreto tenebroso", coleccion: "Misterio", img: "cartas/pasadizo-secreto.jpg" },
  { id: "antorcha", tipo: "objeto", nombre: "Antorcha", coleccion: "Misterio", img: "cartas/antorcha.jpg" },

  // Fondo del mar
  { id: "buzo-explorador-leo", tipo: "principal", nombre: "Buzo explorador Leo", coleccion: "Fondo del mar", img: "cartas/buzo-explorador-leo.jpg" },
  { id: "pulpo-gigante", tipo: "secundario", nombre: "Pulpo gigante", coleccion: "Fondo del mar", img: "cartas/pulpo-gigante.jpg" },
  { id: "barco-hundido", tipo: "lugar", nombre: "Barco hundido", coleccion: "Fondo del mar", img: "cartas/barco-hundido.jpg" },
  { id: "cueva-de-coral", tipo: "lugar", nombre: "Cueva de coral", coleccion: "Fondo del mar", img: "cartas/cueva-de-coral.jpg" },
  { id: "cofre-del-tesoro", tipo: "objeto", nombre: "Cofre del tesoro", coleccion: "Fondo del mar", img: "cartas/cofre-del-tesoro.jpg" },
  { id: "submarino", tipo: "objeto", nombre: "Submarino", coleccion: "Fondo del mar", img: "cartas/submarino.jpg" },

  // Bomberos
  { id: "bombero-leo", tipo: "principal", nombre: "Bombero Leo", coleccion: "Bomberos", img: "cartas/bombero-leo.jpg" },
  { id: "dragon-de-fuego", tipo: "secundario", nombre: "Dragón de fuego", coleccion: "Bomberos", img: "cartas/dragon-de-fuego.jpg" },
  { id: "parque-de-bomberos", tipo: "lugar", nombre: "Parque de bomberos", coleccion: "Bomberos", img: "cartas/parque-de-bomberos.jpg" },
  { id: "volcan-en-erupcion", tipo: "lugar", nombre: "Volcán en erupción", coleccion: "Bomberos", img: "cartas/volcan-en-erupcion.jpg" },
  { id: "manguera-de-agua", tipo: "objeto", nombre: "Manguera de agua", coleccion: "Bomberos", img: "cartas/manguera-de-agua.jpg" },
  { id: "hacha-de-bombero", tipo: "objeto", nombre: "Hacha de bombero", coleccion: "Bomberos", img: "cartas/hacha-de-bombero.jpg" },

  // Perros
  { id: "caballero-y-gus", tipo: "principal", nombre: "Caballero y Gus", coleccion: "Perros", img: "cartas/caballero-y-gus.jpg" },
  { id: "perra-kala", tipo: "secundario", nombre: "Perra Kala", coleccion: "Perros", img: "cartas/perra-kala.jpg" },
  { id: "perro-doggy", tipo: "secundario", nombre: "Perro Doggy", coleccion: "Perros", img: "cartas/perro-doggy.jpg" },
  { id: "casa-de-campo-con-piscina", tipo: "lugar", nombre: "Casa de campo con piscina", coleccion: "Perros", img: "cartas/casa-de-campo-con-piscina.jpg" },
  { id: "guarida-secreta", tipo: "lugar", nombre: "Guarida secreta", coleccion: "Perros", img: "cartas/guarida-secreta.jpg" },
  { id: "esposas-magicas", tipo: "objeto", nombre: "Esposas mágicas", coleccion: "Perros", img: "cartas/esposas-magicas.jpg" },

  // Superhéroes
  { id: "superheroina", tipo: "principal", nombre: "Superheroína", coleccion: "Superhéroes", img: "cartas/superheroina.jpg" },
  { id: "villano-duende", tipo: "secundario", nombre: "Villano duende", coleccion: "Superhéroes", img: "cartas/villano-duende.jpg" },
  { id: "banco-fantastico", tipo: "lugar", nombre: "Banco fantástico", coleccion: "Superhéroes", img: "cartas/banco-fantastico.jpg" },
  { id: "torre-futurista", tipo: "lugar", nombre: "Torre futurista", coleccion: "Superhéroes", img: "cartas/torre-futurista.jpg" },
  { id: "esferas-magicas", tipo: "objeto", nombre: "Esferas mágicas", coleccion: "Superhéroes", img: "cartas/esferas-magicas.jpg" },
  { id: "capa-encantada", tipo: "objeto", nombre: "Capa encantada", coleccion: "Superhéroes", img: "cartas/capa-encantada.jpg" },

  // Los abuelos
  { id: "abu-jose", tipo: "principal", nombre: "Abu Jose", coleccion: "Los abuelos", img: "cartas/abu-jose.jpg" },
  { id: "abu-claudia", tipo: "secundario", nombre: "Abu Claudia", coleccion: "Los abuelos", img: "cartas/abu-claudia.jpg" },
  { id: "casa-de-golosinas", tipo: "lugar", nombre: "Casa de golosinas", coleccion: "Los abuelos", img: "cartas/casa-de-golosinas.jpg" },
  { id: "lago-con-animales", tipo: "lugar", nombre: "Lago con animales", coleccion: "Los abuelos", img: "cartas/lago-con-animales.jpg" },
  { id: "escoba-magica", tipo: "objeto", nombre: "Escoba mágica", coleccion: "Los abuelos", img: "cartas/escoba-magica.jpg" },
  { id: "paella-valenciana", tipo: "objeto", nombre: "Paella valenciana", coleccion: "Los abuelos", img: "cartas/paella-valenciana.jpg" },

  // Héroes y villanos
  { id: "cristian", tipo: "principal", nombre: "Cristian", coleccion: "Héroes y villanos", img: "cartas/cristian.jpg" },
  { id: "fernando", tipo: "secundario", nombre: "Fernando", coleccion: "Héroes y villanos", img: "cartas/fernando.jpg" },
  { id: "hombre-lagarto", tipo: "secundario", nombre: "Hombre lagarto", coleccion: "Héroes y villanos", img: "cartas/hombre-lagarto.jpg" },
  { id: "ciudad-de-superheroes", tipo: "lugar", nombre: "Ciudad de superhéroes", coleccion: "Héroes y villanos", img: "cartas/ciudad-de-superheroes.jpg" },
  { id: "castillo-de-villanos", tipo: "lugar", nombre: "Castillo de villanos", coleccion: "Héroes y villanos", img: "cartas/castillo-de-villanos.jpg" },
  { id: "carcel-de-villanos", tipo: "lugar", nombre: "Cárcel de villanos", coleccion: "Héroes y villanos", img: "cartas/carcel-de-villanos.jpg" },

  // Magos y princesas
  { id: "mago-abel", tipo: "principal", nombre: "Mago Abel", coleccion: "Magos y princesas", img: "cartas/mago-abel.jpg" },
  { id: "lara-cambiaformas", tipo: "secundario", nombre: "Lara cambiaformas", coleccion: "Magos y princesas", img: "cartas/lara-cambiaformas.jpg" },
  { id: "princesa-victoria", tipo: "secundario", nombre: "Princesa Victoria", coleccion: "Magos y princesas", img: "cartas/princesa-victoria.jpg" },
  { id: "castillo-de-la-princesa", tipo: "lugar", nombre: "Castillo de la princesa", coleccion: "Magos y princesas", img: "cartas/castillo-de-la-princesa.jpg" },
  { id: "escuela-de-magos", tipo: "lugar", nombre: "Escuela de magos", coleccion: "Magos y princesas", img: "cartas/escuela-de-magos.jpg" },
  { id: "baston-magico", tipo: "objeto", nombre: "Bastón mágico", coleccion: "Magos y princesas", img: "cartas/baston-magico.jpg" },
  { id: "ciro-vaquero", tipo: "principal", nombre: "Ciro vaquero", coleccion: "Vaqueros", img: "cartas/ciro-vaquero.jpg" },
  { id: "perdigon", tipo: "secundario", nombre: "Perdigón", coleccion: "Vaqueros", img: "cartas/perdigon.jpg" },
  { id: "maria-vaquera", tipo: "secundario", nombre: "María vaquera", coleccion: "Vaqueros", img: "cartas/maria-vaquera.jpg" },
  { id: "pueblo-vaquero", tipo: "lugar", nombre: "Pueblo vaquero", coleccion: "Vaqueros", img: "cartas/pueblo-vaquero.jpg" },
  { id: "establo-magico", tipo: "lugar", nombre: "Establo mágico", coleccion: "Vaqueros", img: "cartas/establo-magico.jpg" },
  { id: "latigo-de-vaquero", tipo: "objeto", nombre: "Látigo de vaquero", coleccion: "Vaqueros", img: "cartas/latigo-de-vaquero.jpg" },
  { id: "luca", tipo: "principal", nombre: "Luca", coleccion: "Luca y el ogro", img: "cartas/luca.jpg" },
  { id: "ganadera-juana", tipo: "secundario", nombre: "Ganadera Juana", coleccion: "Luca y el ogro", img: "cartas/ganadera-juana.jpg" },
  { id: "ogro-malvado", tipo: "secundario", nombre: "Ogro malvado", coleccion: "Luca y el ogro", img: "cartas/ogro-malvado.jpg" },
  { id: "prado-verde", tipo: "lugar", nombre: "Prado verde", coleccion: "Luca y el ogro", img: "cartas/prado-verde.jpg" },
  { id: "tierra-de-los-ogros", tipo: "lugar", nombre: "Tierra de los ogros", coleccion: "Luca y el ogro", img: "cartas/tierra-de-los-ogros.jpg" },
  { id: "silbato-magico", tipo: "objeto", nombre: "Silbato mágico", coleccion: "Luca y el ogro", img: "cartas/silbato-magico.jpg" },
  { id: "buscadora-de-fantasmas", tipo: "principal", nombre: "Buscadora de fantasmas", coleccion: "Terror", img: "cartas/buscadora-de-fantasmas.jpg" },
  { id: "freddy-krueger", tipo: "secundario", nombre: "Freddy Krueger", coleccion: "Terror", img: "cartas/freddy-krueger.jpg" },
  { id: "jason", tipo: "secundario", nombre: "Jason", coleccion: "Terror", img: "cartas/jason.jpg" },
  { id: "cementerio-tenebroso", tipo: "lugar", nombre: "Cementerio tenebroso", coleccion: "Terror", img: "cartas/cementerio-tenebroso.jpg" },
  { id: "iglesia-abandonada", tipo: "lugar", nombre: "Iglesia abandonada", coleccion: "Terror", img: "cartas/iglesia-abandonada.jpg" },
  { id: "casa-maligna-viviente", tipo: "lugar", nombre: "Casa maligna viviente", coleccion: "Terror", img: "cartas/casa-maligna-viviente.jpg" },
  { id: "aviador-rodri", tipo: "principal", nombre: "Aviador Rodri", coleccion: "En el cielo", img: "cartas/aviador-rodri.jpg" },
  { id: "cuervo-corsario", tipo: "secundario", nombre: "Cuervo corsario", coleccion: "En el cielo", img: "cartas/cuervo-corsario.jpg" },
  { id: "nube-de-tormenta", tipo: "secundario", nombre: "Nube de tormenta", coleccion: "En el cielo", img: "cartas/nube-de-tormenta.jpg" },
  { id: "ciudad-de-las-nubes", tipo: "lugar", nombre: "Ciudad de las nubes", coleccion: "En el cielo", img: "cartas/ciudad-de-las-nubes.jpg" },
  { id: "isla-voladora-de-piratas", tipo: "lugar", nombre: "Isla voladora de piratas", coleccion: "En el cielo", img: "cartas/isla-voladora-de-piratas.jpg" },
  { id: "brujula-magica", tipo: "objeto", nombre: "Brújula mágica", coleccion: "En el cielo", img: "cartas/brujula-magica.jpg" },
  { id: "exploradores-lara-y-andi", tipo: "principal", nombre: "Exploradores Lara y Andi", coleccion: "Dinosaurios", img: "cartas/exploradores-lara-y-andi.jpg" },
  { id: "mamut-valiente", tipo: "principal", nombre: "Mamut valiente", coleccion: "Dinosaurios", img: "cartas/mamut-valiente.jpg" },
  { id: "t-rex-malvado", tipo: "secundario", nombre: "T-Rex malvado", coleccion: "Dinosaurios", img: "cartas/t-rex-malvado.jpg" },
  { id: "selva-prehistorica", tipo: "lugar", nombre: "Selva prehistórica", coleccion: "Dinosaurios", img: "cartas/selva-prehistorica.jpg" },
  { id: "cueva-de-dinosaurios", tipo: "lugar", nombre: "Cueva de dinosaurios", coleccion: "Dinosaurios", img: "cartas/cueva-de-dinosaurios.jpg" },
  { id: "amuleto-de-dinosaurio", tipo: "objeto", nombre: "Amuleto de dinosaurio", coleccion: "Dinosaurios", img: "cartas/amuleto-de-dinosaurio.jpg" },
  { id: "soldado-chechu", tipo: "principal", nombre: "Soldado Chechu", coleccion: "Invasión espacial", img: "cartas/soldado-chechu.jpg" },
  { id: "emperador-alienigena", tipo: "secundario", nombre: "Emperador alienígena", coleccion: "Invasión espacial", img: "cartas/emperador-alienigena.jpg" },
  { id: "robot-invasor", tipo: "secundario", nombre: "Robot invasor", coleccion: "Invasión espacial", img: "cartas/robot-invasor.jpg" },
  { id: "estacion-espacial", tipo: "lugar", nombre: "Estación espacial", coleccion: "Invasión espacial", img: "cartas/estacion-espacial.jpg" },
  { id: "planeta-cristalino", tipo: "lugar", nombre: "Planeta cristalino", coleccion: "Invasión espacial", img: "cartas/planeta-cristalino.jpg" },
  { id: "mochila-propulsora", tipo: "objeto", nombre: "Mochila propulsora", coleccion: "Invasión espacial", img: "cartas/mochila-propulsora.jpg" },
  { id: "problema-se-ha-perdido", tipo: "problema", nombre: "Se ha perdido", coleccion: "Problemas", img: "cartas/problema-se-ha-perdido.jpg" },
  { id: "problema-gran-tormenta", tipo: "problema", nombre: "Una gran tormenta", coleccion: "Problemas", img: "cartas/problema-gran-tormenta.jpg" },
  { id: "problema-alguien-esta-triste", tipo: "problema", nombre: "Alguien está triste", coleccion: "Problemas", img: "cartas/problema-alguien-esta-triste.jpg" },
  { id: "problema-algo-se-ha-roto", tipo: "problema", nombre: "Algo se ha roto", coleccion: "Problemas", img: "cartas/problema-algo-se-ha-roto.jpg" },
  { id: "problema-mucha-hambre", tipo: "problema", nombre: "¡Qué hambre!", coleccion: "Problemas", img: "cartas/problema-mucha-hambre.jpg" },
  { id: "problema-se-hace-de-noche", tipo: "problema", nombre: "Se hace de noche", coleccion: "Problemas", img: "cartas/problema-se-hace-de-noche.jpg" },
  { id: "problema-han-robado-el-tesoro", tipo: "problema", nombre: "Han robado el tesoro", coleccion: "Problemas", img: "cartas/problema-han-robado-el-tesoro.jpg" },
  { id: "problema-atrapado", tipo: "problema", nombre: "Se ha quedado atrapado", coleccion: "Problemas", img: "cartas/problema-atrapado.jpg" },
  { id: "problema-ruido-misterioso", tipo: "problema", nombre: "Un ruido misterioso", coleccion: "Problemas", img: "cartas/problema-ruido-misterioso.jpg" },
  { id: "problema-se-ha-dormido", tipo: "problema", nombre: "Se ha quedado dormido", coleccion: "Problemas", img: "cartas/problema-se-ha-dormido.jpg" },
  { id: "problema-necesita-ayuda", tipo: "problema", nombre: "¡Necesita ayuda!", coleccion: "Problemas", img: "cartas/problema-necesita-ayuda.jpg" },
  { id: "problema-una-pelea", tipo: "problema", nombre: "Se han peleado", coleccion: "Problemas", img: "cartas/problema-una-pelea.jpg" },
];
