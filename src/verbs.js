'use strict';
// Verb Gym data: the four English verb forms Spanish speakers trip on.
// Regular forms are built from spelling rules; irregular past / participle forms are listed.
(() => {
  const FORMS = {
    s3: { label: 'Presente con he / she / it (+s)', short: 'he/she/it', frame: 'She ___ every day.' },
    past: { label: 'Pasado simple', short: 'pasado', frame: 'Yesterday I ___.' },
    pp: { label: 'Participio (I have ___)', short: 'participio', frame: 'I have ___.' },
    ing: { label: 'Forma -ing (I am ___)', short: '-ing', frame: 'I am ___ right now.' },
  };
  const RULES = [
    'He / she / it: agrega -s (works). Después de s, sh, ch, x, z u o agrega -es (watches, goes). Consonante + y → -ies (studies). have → has.',
    'Pasado regular: agrega -ed (worked). Si termina en e, solo -d (lived). Consonante + y → -ied (studied). Verbo corto que termina en consonante-vocal-consonante: dobla la última letra (stopped).',
    'Los verbos irregulares no siguen la regla: go → went → gone. Hay que aprenderlos de memoria — para eso es el gimnasio.',
    'El participio va después de have / has / had: I have eaten. En los verbos regulares es igual al pasado (worked → worked).',
    '-ing: agrega -ing (working). Si termina en e, quítala (making). ie → ying (lying). Verbo corto CVC: dobla (running).',
  ];
  const vowel = (c) => 'aeiou'.includes(c);
  const regS3 = (b) => (b === 'have' ? 'has' : /(s|sh|ch|x|z|o)$/.test(b) ? b + 'es' : /[^aeiou]y$/.test(b) ? b.slice(0, -1) + 'ies' : b + 's');
  const regEd = (b, dbl) => (b.endsWith('e') ? b + 'd' : /[^aeiou]y$/.test(b) ? b.slice(0, -1) + 'ied' : dbl ? b + b.slice(-1) + 'ed' : b + 'ed');
  const regIng = (b, dbl) => (b.endsWith('ie') ? b.slice(0, -2) + 'ying' : b.endsWith('e') && !/(ee|ye|oe)$/.test(b) && b !== 'be' ? b.slice(0, -1) + 'ing' : dbl ? b + b.slice(-1) + 'ing' : b + 'ing');

  // [base, Spanish, past, participle, flags]. past/participle omitted = regular. Flag 'd' = double the last letter.
  const LIST = [
    ['be', 'ser / estar', 'was', 'been'], ['have', 'tener', 'had', 'had'], ['do', 'hacer', 'did', 'done'], ['go', 'ir', 'went', 'gone'],
    ['say', 'decir', 'said', 'said'], ['get', 'conseguir / obtener', 'got', 'gotten', 'd'], ['make', 'hacer / fabricar', 'made', 'made'],
    ['know', 'saber / conocer', 'knew', 'known'], ['think', 'pensar', 'thought', 'thought'], ['take', 'tomar / llevar', 'took', 'taken'],
    ['see', 'ver', 'saw', 'seen'], ['come', 'venir', 'came', 'come'], ['give', 'dar', 'gave', 'given'], ['find', 'encontrar', 'found', 'found'],
    ['tell', 'contar / decir', 'told', 'told'], ['feel', 'sentir', 'felt', 'felt'], ['leave', 'irse / dejar', 'left', 'left'],
    ['put', 'poner', 'put', 'put', 'd'], ['bring', 'traer', 'brought', 'brought'], ['begin', 'empezar', 'began', 'begun', 'd'],
    ['keep', 'guardar / mantener', 'kept', 'kept'], ['write', 'escribir', 'wrote', 'written'], ['sit', 'sentarse', 'sat', 'sat', 'd'],
    ['stand', 'estar de pie', 'stood', 'stood'], ['lose', 'perder', 'lost', 'lost'], ['pay', 'pagar', 'paid', 'paid'],
    ['meet', 'conocer / reunirse', 'met', 'met'], ['run', 'correr', 'ran', 'run', 'd'], ['speak', 'hablar', 'spoke', 'spoken'],
    ['read', 'leer', 'read', 'read'], ['spend', 'gastar / pasar (tiempo)', 'spent', 'spent'], ['grow', 'crecer / cultivar', 'grew', 'grown'],
    ['buy', 'comprar', 'bought', 'bought'], ['send', 'enviar', 'sent', 'sent'], ['build', 'construir', 'built', 'built'],
    ['fall', 'caer', 'fell', 'fallen'], ['sell', 'vender', 'sold', 'sold'], ['eat', 'comer', 'ate', 'eaten'], ['drink', 'beber', 'drank', 'drunk'],
    ['drive', 'manejar', 'drove', 'driven'], ['sleep', 'dormir', 'slept', 'slept'], ['wear', 'llevar puesto', 'wore', 'worn'],
    ['choose', 'escoger', 'chose', 'chosen'], ['forget', 'olvidar', 'forgot', 'forgotten', 'd'], ['understand', 'entender', 'understood', 'understood'],
    ['teach', 'enseñar', 'taught', 'taught'], ['catch', 'atrapar', 'caught', 'caught'], ['fly', 'volar', 'flew', 'flown'],
    ['swim', 'nadar', 'swam', 'swum', 'd'], ['sing', 'cantar', 'sang', 'sung'], ['break', 'romper', 'broke', 'broken'],
    ['hear', 'oír', 'heard', 'heard'], ['win', 'ganar', 'won', 'won', 'd'], ['cut', 'cortar', 'cut', 'cut', 'd'], ['lie', 'acostarse', 'lay', 'lain'],
    // Regular verbs (spelling rules still apply)
    ['work', 'trabajar'], ['live', 'vivir'], ['study', 'estudiar'], ['stop', 'parar', null, null, 'd'], ['play', 'jugar / tocar'],
    ['watch', 'mirar'], ['want', 'querer'], ['need', 'necesitar'], ['help', 'ayudar'], ['cook', 'cocinar'], ['clean', 'limpiar'],
    ['try', 'intentar'], ['carry', 'cargar'], ['plan', 'planear', null, null, 'd'], ['like', 'gustar'], ['love', 'amar / encantar'],
    ['dance', 'bailar'], ['wash', 'lavar'], ['fix', 'arreglar'], ['travel', 'viajar'], ['listen', 'escuchar'], ['open', 'abrir'],
    ['close', 'cerrar'], ['ask', 'preguntar'], ['call', 'llamar'], ['walk', 'caminar'], ['finish', 'terminar'], ['visit', 'visitar'],
  ];
  const verbs = LIST.map(([base, es, past, pp, flags = '']) => {
    const dbl = flags.includes('d');
    const irregular = !!past;
    const forms = {
      s3: base === 'be' ? 'is' : base === 'do' ? 'does' : regS3(base),
      past: past || regEd(base, dbl),
      pp: pp || regEd(base, dbl),
      ing: regIng(base, dbl),
    };
    return { base, es, irregular, forms };
  });
  // Believable wrong answers: the "regular" guess, a missed spelling rule, or the plain base form.
  function wrongGuesses(v, fk) {
    const b = v.base;
    if (fk === 's3') return [b + 's', b + 'es', b, b + 'ing'].filter((x) => x !== v.forms.s3);
    if (fk === 'ing') return [b + 'ing', b + b.slice(-1) + 'ing', b.replace(/e$/, '') + 'ing', b + 'ed'].filter((x) => x !== v.forms.ing);
    return [b + 'ed', b.replace(/e$/, '') + 'ed', b, v.forms.past, v.forms.pp].filter((x) => x !== v.forms[fk]);
  }
  window.LETSGO_VERBS = { FORMS, RULES, verbs, wrongGuesses, _vowel: vowel };
})();
