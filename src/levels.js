'use strict';
// Course content, units 1–6. Each item is [English, Spanish].
// English may list accepted alternatives with "/" (the first one is shown).
// Contractions are accepted automatically when typing ("I'm" = "I am"), so they don't need alternatives.
window.LETSGO_UNITS = [
  {
    title: 'Primeros pasos', en: 'First Steps',
    desc: 'Saluda, sé amable, cuenta hasta 20 y nombra los colores.',
    levels: [
      { title: 'Saludos', tip: 'En inglés las preguntas NO llevan signo al principio: solo "How are you?" al final. "Good night" es solo para despedirse o irse a dormir; para saludar en la noche se dice "Good evening".',
        items: [['hello', 'hola'], ['hi', 'hola (informal)'], ['good morning', 'buenos días'], ['good afternoon', 'buenas tardes'], ['good evening', 'buenas noches (al llegar)'], ['good night', 'buenas noches (al irse)'], ['goodbye', 'adiós'], ['see you later', 'hasta luego'], ['How are you?', '¿Cómo estás?'], ['I am fine, thank you', 'Estoy bien, gracias']] },
      { title: 'Ser amable', tip: '"Excuse me" sirve para pedir permiso o llamar la atención; "sorry" es para disculparte. "Please" casi siempre va al final: "Water, please."',
        items: [['please', 'por favor'], ['thank you', 'gracias'], ['thanks a lot', 'muchas gracias'], ['you\'re welcome', 'de nada'], ['I\'m sorry', 'lo siento'], ['excuse me', 'disculpe / con permiso'], ['yes', 'sí'], ['no', 'no'], ['nice to meet you', 'mucho gusto'], ['My name is Ana', 'Me llamo Ana']] },
      { title: 'Números del 1 al 10', tip: 'En inglés los números no cambian con el género: "one boy, one girl". La "th" de "three" se dice con la lengua entre los dientes, no como "t".',
        items: [['one', 'uno'], ['two', 'dos'], ['three', 'tres'], ['four', 'cuatro'], ['five', 'cinco'], ['six', 'seis'], ['seven', 'siete'], ['eight', 'ocho'], ['nine', 'nueve'], ['ten', 'diez'], ['zero', 'cero']] },
      { title: 'Números del 11 al 20', tip: 'Del 13 al 19 terminan en "-teen": thirteen, fourteen... Cuidado: "thirteen" (13) se acentúa al final y "thirty" (30) al principio.',
        items: [['eleven', 'once'], ['twelve', 'doce'], ['thirteen', 'trece'], ['fourteen', 'catorce'], ['fifteen', 'quince'], ['sixteen', 'dieciséis'], ['seventeen', 'diecisiete'], ['eighteen', 'dieciocho'], ['nineteen', 'diecinueve'], ['twenty', 'veinte']] },
      { title: 'Colores', tip: 'En inglés el color va ANTES del sustantivo y nunca cambia: "a red car", "two red cars". Nada de "cars reds".',
        items: [['red', 'rojo'], ['blue', 'azul'], ['green', 'verde'], ['yellow', 'amarillo'], ['black', 'negro'], ['white', 'blanco'], ['gray/grey', 'gris'], ['purple', 'morado'], ['pink', 'rosa'], ['brown', 'café / marrón'], ['orange', 'anaranjado'], ['a red car', 'un carro rojo']] },
    ],
  },
  {
    title: 'La gente', en: 'People',
    desc: 'La familia, el verbo "to be", describir personas, trabajos y el cuerpo.',
    levels: [
      { title: 'La familia', tip: '"Parents" quiere decir papás (padre y madre), no "parientes" — eso es "relatives". "The" sirve para todo: masculino, femenino, singular y plural.',
        items: [['the mother', 'la madre'], ['the father', 'el padre'], ['the brother', 'el hermano'], ['the sister', 'la hermana'], ['the son', 'el hijo'], ['the daughter', 'la hija'], ['the parents', 'los papás'], ['the grandparents', 'los abuelos'], ['the uncle', 'el tío'], ['the aunt', 'la tía'], ['the cousin', 'el primo / la prima'], ['the relatives', 'los parientes']] },
      { title: 'I am, you are', tip: '"To be" es "ser" y "estar" a la vez: "I am tall" (soy alto) y "I am tired" (estoy cansado). En inglés SIEMPRE se dice el sujeto: "I am", nunca solo "am".',
        items: [['I am', 'yo soy / estoy'], ['you are', 'tú eres / estás'], ['he is', 'él es / está'], ['she is', 'ella es / está'], ['it is', 'es / está (cosa)'], ['we are', 'nosotros somos / estamos'], ['they are', 'ellos son / están'], ['I am a student', 'Soy estudiante'], ['She is my sister', 'Ella es mi hermana'], ['We are from Mexico', 'Somos de México']] },
      { title: 'Cómo es', tip: 'Los adjetivos no cambian: "a tall man", "two tall women". Con profesiones se usa "a": "She is a doctor" (en español no se dice "una").',
        items: [['tall', 'alto'], ['short', 'bajo / corto'], ['young', 'joven'], ['old', 'viejo'], ['nice', 'simpático / agradable'], ['funny', 'chistoso'], ['smart', 'inteligente'], ['beautiful', 'hermoso'], ['He is very tall', 'Él es muy alto'], ['My grandmother is old', 'Mi abuela es vieja']] },
      { title: 'Trabajos', tip: 'Siempre lleva "a" o "an": "I am a teacher", "He is an engineer". Se usa "an" cuando la palabra empieza con sonido de vocal.',
        items: [['a teacher', 'un maestro'], ['a doctor', 'un médico'], ['a nurse', 'un enfermero'], ['a lawyer', 'un abogado'], ['a cook', 'un cocinero'], ['a driver', 'un chofer'], ['an engineer', 'un ingeniero'], ['a police officer', 'un policía'], ['What do you do?', '¿A qué te dedicas?'], ['She is a nurse', 'Ella es enfermera']] },
      { title: 'El cuerpo', tip: 'En inglés se usa "my" con las partes del cuerpo: "My head hurts" (me duele la cabeza), no "the head".',
        items: [['the head', 'la cabeza'], ['the hand', 'la mano'], ['the foot', 'el pie'], ['the feet', 'los pies'], ['the eyes', 'los ojos'], ['the mouth', 'la boca'], ['the arm', 'el brazo'], ['the leg', 'la pierna'], ['the back', 'la espalda'], ['My head hurts', 'Me duele la cabeza']] },
    ],
  },
  {
    title: 'La comida', en: 'Food',
    desc: 'Comida y bebidas, lo que te gusta, en el restaurante y en la tienda.',
    levels: [
      { title: 'Comida básica', tip: '"Food" casi nunca lleva "the" cuando hablas en general: "I like rice" (me gusta el arroz). El "the" solo va cuando es algo específico.',
        items: [['bread', 'el pan'], ['rice', 'el arroz'], ['beans', 'los frijoles'], ['chicken', 'el pollo'], ['beef', 'la carne de res'], ['fish', 'el pescado'], ['eggs', 'los huevos'], ['cheese', 'el queso'], ['soup', 'la sopa'], ['salad', 'la ensalada']] },
      { title: 'Bebidas', tip: '"Coffee" y "water" no se cuentan: "some water", no "a water". En el restaurante sí se dice "a coffee" para pedir una taza.',
        items: [['water', 'el agua'], ['milk', 'la leche'], ['coffee', 'el café'], ['tea', 'el té'], ['juice', 'el jugo'], ['beer', 'la cerveza'], ['a glass of water', 'un vaso de agua'], ['a cup of coffee', 'una taza de café'], ['I am thirsty', 'Tengo sed'], ['I am hungry', 'Tengo hambre']] },
      { title: 'Me gusta', tip: 'Al revés que en español: el que gusta es el sujeto. "I like pizza" (me gusta la pizza), "She likes tacos" (a ella le gustan los tacos). Con he/she se agrega -s.',
        items: [['I like pizza', 'Me gusta la pizza'], ['I don\'t like fish', 'No me gusta el pescado'], ['Do you like coffee?', '¿Te gusta el café?'], ['She likes tacos', 'A ella le gustan los tacos'], ['I love chocolate', 'Me encanta el chocolate'], ['I hate onions', 'Odio la cebolla'], ['delicious', 'delicioso'], ['sweet', 'dulce'], ['spicy', 'picante'], ['salty', 'salado']] },
      { title: 'En el restaurante', tip: '"I would like..." (I\'d like) es la forma amable de pedir. "Can I have...?" también es muy común. "The check" es la cuenta.',
        items: [['a table for two', 'una mesa para dos'], ['the menu', 'el menú'], ['I would like a soda', 'Quisiera un refresco'], ['Can I have the chicken?', '¿Me da el pollo?'], ['the check, please', 'la cuenta, por favor'], ['the waiter', 'el mesero'], ['the tip', 'la propina'], ['for here or to go?', '¿para comer aquí o para llevar?'], ['to go, please', 'para llevar, por favor'], ['It was very good', 'Estuvo muy rico']] },
      { title: 'Frutas y verduras', tip: 'El plural casi siempre es -s (apples). Las que terminan en -o a veces llevan -es: tomatoes, potatoes.',
        items: [['an apple', 'una manzana'], ['a banana', 'un plátano'], ['an orange', 'una naranja'], ['grapes', 'las uvas'], ['strawberries', 'las fresas'], ['tomatoes', 'los tomates'], ['potatoes', 'las papas'], ['onions', 'las cebollas'], ['carrots', 'las zanahorias'], ['lettuce', 'la lechuga'], ['corn', 'el maíz']] },
    ],
  },
  {
    title: 'La casa', en: 'Home',
    desc: 'Los cuartos, los muebles, "there is / there are" y dónde están las cosas.',
    levels: [
      { title: 'Los cuartos', tip: '"Room" es cuarto en general; "bedroom" es la recámara. "Home" es tu hogar; "house" es el edificio. Se dice "at home" (en casa), sin "the".',
        items: [['the house', 'la casa'], ['the kitchen', 'la cocina'], ['the bedroom', 'la recámara'], ['the bathroom', 'el baño'], ['the living room', 'la sala'], ['the dining room', 'el comedor'], ['the yard', 'el patio / jardín'], ['the garage', 'la cochera'], ['the stairs', 'las escaleras'], ['I am at home', 'Estoy en casa']] },
      { title: 'Los muebles', tip: '"Furniture" no tiene plural: "a lot of furniture", nunca "furnitures". Para uno se dice "a piece of furniture".',
        items: [['the bed', 'la cama'], ['the table', 'la mesa'], ['the chair', 'la silla'], ['the sofa/couch', 'el sofá'], ['the door', 'la puerta'], ['the window', 'la ventana'], ['the lamp', 'la lámpara'], ['the closet', 'el clóset'], ['the fridge/refrigerator', 'el refrigerador'], ['the furniture', 'los muebles']] },
      { title: 'Hay', tip: '"Hay" se dice de dos formas: "there is" para uno y "there are" para varios. Pregunta: "Is there...?" / "Are there...?".',
        items: [['there is', 'hay (uno)'], ['there are', 'hay (varios)'], ['There is a cat in the kitchen', 'Hay un gato en la cocina'], ['There are two beds', 'Hay dos camas'], ['Is there a bathroom?', '¿Hay un baño?'], ['There is no milk', 'No hay leche'], ['Are there any chairs?', '¿Hay sillas?'], ['How many rooms are there?', '¿Cuántos cuartos hay?'], ['some', 'algunos / un poco de'], ['any', 'ningún / algún (en preguntas)']] },
      { title: '¿Dónde está?', tip: '"In" es dentro, "on" es encima (tocando), "under" es debajo. "Where is...?" para uno, "Where are...?" para varios.',
        items: [['in', 'en / dentro de'], ['on', 'sobre / encima de'], ['under', 'debajo de'], ['next to', 'al lado de'], ['behind', 'detrás de'], ['in front of', 'enfrente de'], ['between', 'entre'], ['Where are my keys?', '¿Dónde están mis llaves?'], ['The keys are on the table', 'Las llaves están en la mesa'], ['The dog is under the bed', 'El perro está debajo de la cama']] },
      { title: 'Cosas de la casa', tip: 'En inglés "the" se dice "da" antes de consonante y "di" antes de vocal: "the book" (da), "the apple" (di).',
        items: [['the keys', 'las llaves'], ['the phone', 'el teléfono'], ['the TV', 'la tele'], ['the towel', 'la toalla'], ['the soap', 'el jabón'], ['the trash', 'la basura'], ['the light', 'la luz'], ['the clock', 'el reloj (de pared)'], ['Turn on the light', 'Prende la luz'], ['Turn off the TV', 'Apaga la tele']] },
    ],
  },
  {
    title: 'El tiempo y la rutina', en: 'Time & Routine',
    desc: 'Los días, los meses, la hora y lo que haces todos los días.',
    levels: [
      { title: 'Días de la semana', tip: 'Los días y los meses SIEMPRE van con mayúscula en inglés. Y se usa "on": "on Monday" (el lunes).',
        items: [['Monday', 'lunes'], ['Tuesday', 'martes'], ['Wednesday', 'miércoles'], ['Thursday', 'jueves'], ['Friday', 'viernes'], ['Saturday', 'sábado'], ['Sunday', 'domingo'], ['today', 'hoy'], ['tomorrow', 'mañana'], ['yesterday', 'ayer'], ['on Monday', 'el lunes']] },
      { title: 'Los meses', tip: 'Con meses se usa "in": "in May" (en mayo). Con fechas, "on": "on May 5th". Las fechas se dicen con números ordinales: "May fifth".',
        items: [['January', 'enero'], ['February', 'febrero'], ['March', 'marzo'], ['April', 'abril'], ['May', 'mayo'], ['June', 'junio'], ['July', 'julio'], ['August', 'agosto'], ['September', 'septiembre'], ['October', 'octubre'], ['November', 'noviembre'], ['December', 'diciembre']] },
      { title: 'La hora', tip: '"It is" para la hora: "It\'s three o\'clock". "Half past" es y media; "a quarter to" es cuarto para. "A.M." es de la mañana, "P.M." de la tarde/noche.',
        items: [['What time is it?', '¿Qué hora es?'], ['It is one o\'clock', 'Es la una'], ['It is half past two', 'Son las dos y media'], ['It is a quarter to six', 'Es cuarto para las seis'], ['at seven', 'a las siete'], ['in the morning', 'en la mañana'], ['in the afternoon', 'en la tarde'], ['at night', 'en la noche'], ['noon', 'mediodía'], ['midnight', 'medianoche']] },
      { title: 'Mi rutina', tip: 'El presente simple es para lo que haces siempre: "I work every day". Con he / she / it se agrega -s: "She works". ¡Es el error más común!',
        items: [['I wake up', 'me despierto'], ['I get up', 'me levanto'], ['I take a shower', 'me baño'], ['I get dressed', 'me visto'], ['I eat breakfast', 'desayuno'], ['I go to work', 'voy al trabajo'], ['I eat lunch', 'como (al mediodía)'], ['I eat dinner', 'ceno'], ['I go to bed', 'me acuesto'], ['She works every day', 'Ella trabaja todos los días']] },
      { title: '¿Qué tan seguido?', tip: 'Estas palabras van ANTES del verbo: "I always eat breakfast". Pero después de "to be": "She is always late".',
        items: [['always', 'siempre'], ['usually', 'normalmente'], ['often', 'seguido'], ['sometimes', 'a veces'], ['never', 'nunca'], ['every day', 'todos los días'], ['once a week', 'una vez a la semana'], ['I always drink coffee', 'Siempre tomo café'], ['He never cooks', 'Él nunca cocina'], ['She is always late', 'Ella siempre llega tarde']] },
    ],
  },
  {
    title: 'La ciudad', en: 'Around Town',
    desc: 'Lugares, direcciones, transporte, ir de compras y hacer preguntas.',
    levels: [
      { title: 'Lugares', tip: '"Go to" + lugar: "I go to the bank". Pero sin "to" con "home": "I go home". Y sin "the" con "school", "church" y "work": "I go to school".',
        items: [['the bank', 'el banco'], ['the store', 'la tienda'], ['the supermarket', 'el supermercado'], ['the hospital', 'el hospital'], ['the school', 'la escuela'], ['the church', 'la iglesia'], ['the park', 'el parque'], ['the post office', 'el correo'], ['the gas station', 'la gasolinera'], ['the pharmacy', 'la farmacia'], ['I go to church on Sunday', 'Voy a la iglesia el domingo']] },
      { title: 'Direcciones', tip: '"Turn left / turn right" (dobla a la izquierda / derecha). "Go straight" es sigue derecho. Cuidado: "right" es derecha, y también "correcto".',
        items: [['left', 'izquierda'], ['right', 'derecha'], ['straight ahead', 'derecho / todo recto'], ['Turn left', 'Dobla a la izquierda'], ['Turn right at the corner', 'Dobla a la derecha en la esquina'], ['the corner', 'la esquina'], ['the street', 'la calle'], ['near', 'cerca'], ['far', 'lejos'], ['Is it far from here?', '¿Está lejos de aquí?']] },
      { title: 'Transporte', tip: 'Se dice "by car", "by bus" (en carro, en camión), sin "the". Pero a pie es "on foot". Y "take the bus" es tomar el camión.',
        items: [['the car', 'el carro'], ['the bus', 'el camión / autobús'], ['the train', 'el tren'], ['the plane', 'el avión'], ['the bike', 'la bicicleta'], ['by bus', 'en camión'], ['on foot', 'a pie'], ['the bus stop', 'la parada del camión'], ['I take the bus', 'Tomo el camión'], ['I drive to work', 'Manejo al trabajo']] },
      { title: 'De compras', tip: '"How much is it?" para una cosa, "How much are they?" para varias. "Cheap" es barato y "expensive" caro.',
        items: [['How much is it?', '¿Cuánto cuesta?'], ['How much are they?', '¿Cuánto cuestan?'], ['cheap', 'barato'], ['expensive', 'caro'], ['the price', 'el precio'], ['cash', 'efectivo'], ['a credit card', 'una tarjeta de crédito'], ['I am just looking', 'Solo estoy viendo'], ['Do you have a smaller size?', '¿Tiene una talla más chica?'], ['I will take it', 'Me lo llevo']] },
      { title: 'Preguntas', tip: 'Las palabras de pregunta empiezan con "wh-" (menos "how"). Después va el verbo: "Where IS the bank?", no "Where the bank is?".',
        items: [['what', 'qué'], ['where', 'dónde'], ['when', 'cuándo'], ['who', 'quién'], ['why', 'por qué'], ['how', 'cómo'], ['which', 'cuál'], ['Where is the bathroom?', '¿Dónde está el baño?'], ['Why are you sad?', '¿Por qué estás triste?'], ['because', 'porque']] },
    ],
  },
];

// Units 13+ are written in a compact text form (levels3.js and up):
//   # Spanish title | English title | Spanish description
//   ## Level title | Spanish tip
//   English = Spanish
window.LETSGO_ADD = (text) => {
  let unit = null, level = null;
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith('## ')) {
      const [title, ...tip] = line.slice(3).split(' | ');
      level = { title: title.trim(), tip: tip.join(' | ').trim(), items: [] };
      unit.levels.push(level);
    } else if (line.startsWith('# ')) {
      const [title, en, ...desc] = line.slice(2).split(' | ');
      unit = { title: title.trim(), en: (en || '').trim(), desc: desc.join(' | ').trim(), levels: [] };
      window.LETSGO_UNITS.push(unit);
    } else {
      const at = line.indexOf(' = ');
      level.items.push(at < 0 ? [line] : [line.slice(0, at).trim(), line.slice(at + 3).trim()]);
    }
  }
};
