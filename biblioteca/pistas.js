const CLUES = {"mi-torso-mis-manos-mis-pies":[3,"¿Qué me permite andar?","Mis pies"],"personas-distintas-todos-importan":[1,"¿Qué dice el libro sobre las personas?","Son distintas"],"la-piel-nota":[1,"¿Qué parte del cuerpo nota lo liso?","La piel"],"los-sentidos":[2,"¿Qué miramos en el libro?","Una planta"],"animales-2-4-6-8-patas":[4,"¿Qué animal tiene seis patas?","La mantis"],"animales-del-mar":[1,"¿Dónde nadan estos animales?","En el mar"],"plantas-del-patio":[1,"¿Dónde tenemos plantas?","En el patio"],"alimentos-para-estar-sano":[3,"¿Qué fruta aparece en el libro?","La pera"],"dormir-para-estar-sano":[2,"¿Para qué dormimos?","Para descansar"],"personas-distintas-mismo-trato":[4,"¿Qué usa una de las personas?","Lentes"],"risa-pena-miedo":[2,"¿Qué nos anima?","La risa"],"nos-damos-la-mano":[3,"¿Qué hace la otra persona para ayudar?","Le da la mano"],"nos-respetamos":[3,"¿Qué espero?","Mi turno"],"mi-turno-tu-turno":[3,"¿Quién participa después de la primera persona?","Otra persona"],"las-normas-del-aula":[2,"¿Cómo entramos?","En orden"],"todos-tenemos-tareas":[2,"¿Qué ordena una de las personas?","La mesa"],"la-paloma":[4,"¿Cuántas patas tiene la paloma?","Dos"],"el-arrorro-de-rita":[2,"¿Qué tararea mamá?","el arrorró"],"la-parranda-del-patio":[1,"¿Qué trae Rita?","El timple"],"serrin-para-un-timple":[1,"¿Qué sierra el artesano?","La madera"],"larri-entierra-un-palo":[1,"¿Por dónde anda Larri?","Por la ladera"],"tematico-que-hay-dentro":[1,"¿Qué mira Leo?","Un reloj"],"tematico-asi-nacio-la-tierra":[1,"¿Qué había al principio?","Polvo y rocas"],"tematico-el-agujero-negro":[2,"¿Cómo era la estrella?","Enorme"],"tematico-un-volcan-despierta":[1,"¿Qué hay bajo el suelo?","Magma"],"tematico-la-tierra-tiembla":[1,"¿Qué partes de la Tierra se mueven?","Las placas"],"tematico-el-ninja-nino":[4,"¿Por dónde pasa junto al tronco?","Por debajo"],"tematico-mi-casa-de-bloques":[1,"¿Qué tiene Luna?","Unos bloques"],"tematico-la-mina-secreta":[2,"¿Qué enciende Luna?","Su lámpara"],"tematico-una-carrera-veloz":[3,"¿Qué ve Tino en el camino?","Un charco"],"tematico-el-reino-de-hielo":[2,"¿Qué oye Nora?","Un ruido"],"tematico-asi-nace-un-diamante":[1,"¿Qué hay muy dentro de la Tierra?","Carbono"],"tematico-diamantes-de-colores":[5,"¿De qué color es el diamante que mira después del azul?","Rosa"],"tematico-de-la-roca-a-la-joya":[1,"¿De dónde sale la roca?","De la mina"],"tematico-como-es-una-mina":[1,"¿Qué se pone la minera?","El casco"],"tematico-donde-estan-las-minas":[1,"¿Qué abre Marta?","Un mapa"],"tematico-minas-diferentes":[1,"¿Qué mira Leo al principio?","Fotos de minas"],"tematico-asi-se-hace-una-casa":[2,"¿Qué se hace antes de levantar las paredes?","Los cimientos"],"tematico-los-materiales-de-una-casa":[2,"¿Qué toca Ana?","Un ladrillo"],"tematico-mi-estuche":[2,"¿De qué es el lápiz?","De madera"],"tematico-un-puente-para-todos":[2,"¿De qué está hecho el río?","De papel"],"tematico-mi-bicicleta":[1,"¿Qué se pone Rita antes de subir a la bicicleta?","El casco"],"tematico-de-la-costa-a-la-cima":[3,"¿Por dónde pasa Ana antes de subir?","Por un pinar"],"tematico-una-vuelta-al-mundo":[1,"¿Qué abre Leo?","Un atlas"],"tematico-de-paseo-por-la-laguna":[1,"¿De dónde sale el grupo?","Del colegio"],"tematico-una-ruta-de-montana":[2,"¿Qué mete Rita en la mochila?","Agua y una merienda"],"tematico-un-dia-en-la-playa":[4,"¿Qué hace Lola con la arena?","Una torre"],"tematico-mis-patines":[2,"¿Qué se pone Rita en la cabeza?","El casco"],"tematico-el-gol-de-rita":[3,"¿Quién le pasa el balón a Rita?","Una amiga"],"tematico-mi-deporte-favorito":[2,"¿En qué deporte mete una canasta?","Baloncesto"],"tematico-las-pequenas-olimpiadas":[1,"¿Adónde sale la clase?","Al patio"],"tematico-en-el-terrero":[1,"¿Cuántos luchadores entran al terrero?","Dos"],"tematico-el-juego-del-palo":[2,"¿Cuántos palos muestra el maestro?","Dos"],"tematico-una-visita-al-medico":[2,"¿A quién le dice Dani que se siente mal?","A su mamá"],"tematico-nuestro-baile-de-k-pop":[1,"¿Qué eligen Luna y sus amigos?","Una canción"],"tematico-un-dia-con-un-leon":[2,"¿Con quién sale el león pequeño?","Con su madre"],"tematico-estoy-alegre":[2,"¿Quién viene a jugar con Rita?","Su amiga"],"tematico-estoy-triste":[1,"¿Qué juguete se le rompe a Lola?","Una muñeca"],"tematico-tengo-miedo":[2,"¿Qué oye Nora en casa?","Un trueno"],"tematico-estoy-enfadado":[1,"¿Qué monta Dani?","Una torre"],"tematico-que-sorpresa":[1,"¿Qué mira Lola al principio?","Una planta"],"tematico-que-asco":[1,"¿Qué abre Dani?","Una caja"],"tematico-me-da-verguenza":[1,"¿Qué va a enseñar Ana a la clase?","Un dibujo"],"tematico-estoy-orgulloso":[1,"¿Qué empieza Leo?","Una tarea"],"tematico-no-me-sale":[1,"¿Qué hace Nora?","Un puzle"],"tematico-como-te-sientes":[2,"¿Quién sonríe?","Leo"]};
const clueWords = text => text.toLocaleLowerCase("es").match(/[\p{L}\p{N}]+/gu) || [];
document.getElementById("find-clue").onclick = () => {
  const [page, question, answer] = CLUES[book.id];
  const sentence = book.alts[page];
  const parts = sentence.match(/\S+/gu);
  const target = clueWords(answer);
  const start = parts.findIndex((_, i) => clueWords(parts.slice(i,i+target.length).join(" ")).join(" ") === target.join(" "));
  const dialog = get("clue-dialog"), feedback = get("clue-feedback"), check = get("clue-check");
  get("clue-question").textContent = question;
  get("clue-page").src = book.pages[page];
  get("clue-page").alt = sentence;
  feedback.textContent = "";
  check.disabled = false;
  const buttons = parts.map(word => {
    const button = element("button","secondary",word);
    button.type = "button";
    button.setAttribute("aria-pressed","false");
    button.onclick = () => {
      button.setAttribute("aria-pressed",String(button.getAttribute("aria-pressed") === "false"));
      feedback.textContent = "";
    };
    return button;
  });
  get("clue-words").replaceChildren(...buttons);
  check.onclick = () => {
    const correct = buttons.every((button,i) => (button.getAttribute("aria-pressed") === "true") === (i >= start && i < start + target.length));
    showReaction(correct, correct ? "¡Encontraste la pista!" : "Vuelve a leer y busca la pista.");
    feedback.textContent = correct ? "¡Encontraste la pista! Ahora responde en voz alta con una oración completa." : "Vuelve a leer y marca solo las palabras que demuestran tu respuesta.";
    if (correct) {
      check.disabled = true;
      buttons.forEach(button => { button.disabled = true; });
    }
  };
  dialog.showModal();
};
