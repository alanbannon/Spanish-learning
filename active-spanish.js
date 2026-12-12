// Active Spanish v1.2 — curated translation and sentence prompts.
// The checker is intentionally limited to model answers and listed variants.
const activeSentences = [
  [
    "I go to the gym every day.",
    [
      "Voy al gimnasio todos los días.",
      "Yo voy al gimnasio todos los días.",
      "Todos los días voy al gimnasio."
    ],
    "Ir is irregular: yo voy. Use al (a + el) before gimnasio."
  ],
  [
    "I do gentle exercise.",
    [
      "Hago ejercicio suave.",
      "Yo hago ejercicio suave."
    ],
    "Hacer becomes hago with yo. The adjective suave follows ejercicio."
  ],
  [
    "Is this machine free?",
    [
      "¿Está libre esta máquina?",
      "¿Esta máquina está libre?"
    ],
    "Use estar for availability. Máquina and esta are feminine."
  ],
  [
    "I need to rest.",
    [
      "Necesito descansar.",
      "Yo necesito descansar."
    ],
    "After necesitar, use the infinitive descansar."
  ],
  [
    "I have one set left.",
    [
      "Me queda una serie.",
      "Me queda una serie más."
    ],
    "Use me queda for one thing remaining; me quedan for several."
  ],
  [
    "Today I am doing a little cardio.",
    [
      "Hoy hago un poco de cardio.",
      "Hoy estoy haciendo un poco de cardio.",
      "Hago un poco de cardio hoy."
    ],
    "Un poco de means a little of. Estoy haciendo is also possible for an action in progress."
  ],
  [
    "I am learning Spanish.",
    [
      "Estoy aprendiendo español.",
      "Yo estoy aprendiendo español."
    ],
    "Use estar + aprendiendo for an action in progress."
  ],
  [
    "I speak a little Spanish.",
    [
      "Hablo un poco de español.",
      "Yo hablo un poco de español."
    ],
    "Hablo is the yo form of hablar; un poco de means a little."
  ],
  [
    "Can you speak more slowly? (informal)",
    [
      "¿Puedes hablar más despacio?",
      "¿Puedes hablar más lentamente?"
    ],
    "Poder changes to puedes with tú. Use the infinitive hablar afterwards."
  ],
  [
    "I do not understand the question.",
    [
      "No entiendo la pregunta.",
      "Yo no entiendo la pregunta."
    ],
    "Put no before the verb. Entender changes e to ie: entiendo."
  ],
  [
    "Can you repeat, please? (informal)",
    [
      "¿Puedes repetir, por favor?",
      "¿Puedes repetir por favor?",
      "¿Me lo puedes repetir, por favor?"
    ],
    "After puedes, use the infinitive repetir."
  ],
  [
    "Where do you live? (informal)",
    [
      "¿Dónde vives?",
      "¿Dónde vives tú?"
    ],
    "Vivir ends in -es with tú: vives. Dónde has an accent in questions."
  ],
  [
    "I live near the sea.",
    [
      "Vivo cerca del mar.",
      "Yo vivo cerca del mar."
    ],
    "Cerca de means near; de + el becomes del."
  ],
  [
    "I have time today.",
    [
      "Tengo tiempo hoy.",
      "Hoy tengo tiempo.",
      "Yo tengo tiempo hoy."
    ],
    "Tener is irregular: yo tengo."
  ],
  [
    "I am a beginner.",
    [
      "Soy principiante.",
      "Yo soy principiante.",
      "Soy un principiante.",
      "Soy una principiante."
    ],
    "Use ser for identity or status. Soy is the yo form."
  ],
  [
    "I want a coffee.",
    [
      "Quiero un café.",
      "Yo quiero un café."
    ],
    "Querer changes e to ie: quiero."
  ],
  [
    "A coffee with milk, please.",
    [
      "Un café con leche, por favor."
    ],
    "Con means with. Café has an accent on the final e."
  ],
  [
    "Can I pay by card?",
    [
      "¿Puedo pagar con tarjeta?",
      "¿Puedo pagar con una tarjeta?"
    ],
    "Puedo is the yo form of poder. Use pagar in the infinitive."
  ],
  [
    "How much does it cost?",
    [
      "¿Cuánto cuesta?",
      "¿Cuánto vale?"
    ],
    "Cuánto has an accent in questions. Costar changes o to ue."
  ],
  [
    "The bill, please.",
    [
      "La cuenta, por favor."
    ],
    "Cuenta is feminine, so use la."
  ],
  [
    "Nothing else, thank you.",
    [
      "Nada más, gracias."
    ],
    "Más means more; it takes an accent."
  ],
  [
    "I eat at home.",
    [
      "Como en casa.",
      "Yo como en casa."
    ],
    "Como is the yo form of comer. En casa means at home."
  ],
  [
    "We buy bread.",
    [
      "Compramos pan.",
      "Nosotros compramos pan.",
      "Nosotras compramos pan."
    ],
    "Regular -ar verbs take -amos with nosotros/nosotras."
  ],
  [
    "They drink water.",
    [
      "Beben agua.",
      "Ellos beben agua.",
      "Ellas beben agua."
    ],
    "Regular -er verbs take -en with ellos/ellas."
  ],
  [
    "We live in Spain.",
    [
      "Vivimos en España.",
      "Nosotros vivimos en España.",
      "Nosotras vivimos en España."
    ],
    "Regular -ir verbs take -imos with nosotros/nosotras."
  ],
  [
    "Where is the pharmacy?",
    [
      "¿Dónde está la farmacia?",
      "¿Dónde queda la farmacia?"
    ],
    "Use estar for location; dónde has an accent."
  ],
  [
    "It is next to the supermarket.",
    [
      "Está al lado del supermercado.",
      "Está junto al supermercado."
    ],
    "Al lado de means next to; de + el becomes del."
  ],
  [
    "Is there a bus?",
    [
      "¿Hay un autobús?"
    ],
    "Hay means there is / there are. Autobús has an accent."
  ],
  [
    "I need help.",
    [
      "Necesito ayuda.",
      "Yo necesito ayuda."
    ],
    "Necesitar is regular: yo necesito."
  ],
  [
    "I am coming tomorrow.",
    [
      "Vengo mañana.",
      "Yo vengo mañana.",
      "Mañana vengo.",
      "Voy a venir mañana."
    ],
    "Venir is irregular in the yo form: vengo. The present can express a planned future."
  ],
  [
    "It is sunny.",
    [
      "Hace sol.",
      "Hay sol."
    ],
    "For weather, Spanish commonly uses hacer: hace sol."
  ],
  [
    "It is raining.",
    [
      "Está lloviendo.",
      "Llueve."
    ],
    "Both the present and estar + gerund work here."
  ],
  [
    "Shall we go for a walk?",
    [
      "¿Vamos a dar un paseo?",
      "¿Damos un paseo?",
      "¿Vamos a pasear?"
    ],
    "Ir + a + infinitive expresses a proposed action."
  ],
  [
    "I am a little tired. (masculine)",
    [
      "Estoy un poco cansado.",
      "Yo estoy un poco cansado."
    ],
    "Use estar for a temporary state. Cansado agrees with a masculine subject."
  ],
  [
    "The shop is closed.",
    [
      "La tienda está cerrada.",
      "Está cerrada la tienda."
    ],
    "Use estar for the current state. Cerrada agrees with la tienda."
  ],
  [
    "The house is small.",
    [
      "La casa es pequeña.",
      "Es pequeña la casa."
    ],
    "Use ser for a characteristic. Pequeña agrees with la casa."
  ],
  [
    "The cars are new.",
    [
      "Los coches son nuevos.",
      "Son nuevos los coches."
    ],
    "Use los and nuevos for masculine plural; son is the plural form of ser."
  ],
  [
    "We want to learn Spanish.",
    [
      "Queremos aprender español.",
      "Nosotros queremos aprender español.",
      "Nosotras queremos aprender español."
    ],
    "Querer does not stem-change with nosotros. The second verb is an infinitive."
  ],
  [
    "You have a question. (informal singular)",
    [
      "Tienes una pregunta.",
      "Tú tienes una pregunta."
    ],
    "Tener changes e to ie in the tú form: tienes."
  ],
  [
    "I leave at nine.",
    [
      "Salgo a las nueve.",
      "Yo salgo a las nueve."
    ],
    "Salir becomes salgo with yo. Use a las for clock times."
  ]
];
function activeNormalize(value, loose=false){
  let s=String(value).normalize('NFC').toLocaleLowerCase('es').replace(/[¿?¡!.,;:]/g,' ').trim().replace(/\s+/g,' ');
  // Preserve ñ: it is a separate letter, not an optional accent.
  if(loose)s=s.replace(/[áéíóúü]/g,c=>({'á':'a','é':'e','í':'i','ó':'o','ú':'u','ü':'u'})[c]);
  return s;
}
function activeGrade(value, answers){
  if(answers.some(a=>activeNormalize(a)===activeNormalize(value)))return 'correct';
  if(answers.some(a=>activeNormalize(a,true)===activeNormalize(value,true)))return 'accent';
  return 'review';
}
function activeDistance(a,b){
  a=Array.from(activeNormalize(a,true));b=Array.from(activeNormalize(b,true));
  let prev=Array.from({length:b.length+1},(_,i)=>i);
  for(let i=1;i<=a.length;i++){const row=[i];for(let j=1;j<=b.length;j++)row[j]=Math.min(row[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));prev=row;}
  return prev[b.length];
}
