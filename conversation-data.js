// Curated conversation practice: 10 four-turn scenarios.
const conversationScenes = [
  [
    "At the gym",
    "Ask to share equipment and explain your routine.",
    [
      [
        "¡Hola! ¿Qué tal?",
        "Say you are well, thanks.",
        [
          "Muy bien, gracias.",
          "Bien, gracias.",
          "Estoy bien, gracias."
        ],
        "Hasta mañana.",
        "No tengo dinero.",
        "Muy bien = very well."
      ],
      [
        "¿Qué vas a entrenar hoy?",
        "Say you are going to do some cardio.",
        [
          "Voy a hacer un poco de cardio.",
          "Voy a hacer cardio."
        ],
        "Voy a comprar pan.",
        "Estoy en casa.",
        "Voy a + infinitive expresses a plan."
      ],
      [
        "Estoy usando esta máquina.",
        "Ask how many sets are left (informal).",
        [
          "¿Cuántas series te quedan?",
          "¿Cuántas series te quedan todavía?"
        ],
        "¿Cuánto cuesta?",
        "¿Dónde vives?",
        "Me queda / te quedan expresses what remains."
      ],
      [
        "Me queda una serie.",
        "Say there is no rush.",
        [
          "No hay prisa.",
          "Perfecto, no hay prisa."
        ],
        "No hay autobús.",
        "No entiendo la pregunta.",
        "No hay prisa is a natural response."
      ]
    ]
  ],
  [
    "At a café",
    "Order a drink, add food and pay.",
    [
      [
        "Buenos días. ¿Qué le pongo?",
        "Order a coffee with milk.",
        [
          "Un café con leche, por favor.",
          "Quisiera un café con leche.",
          "Me pone un café con leche, por favor."
        ],
        "Una cita, por favor.",
        "Un billete, por favor.",
        "Use por favor or quisiera for politeness."
      ],
      [
        "¿Algo para comer?",
        "Ask for toast too.",
        [
          "Una tostada también, por favor.",
          "También una tostada, por favor.",
          "Una tostada, por favor."
        ],
        "Una maleta, por favor.",
        "No tengo tiempo.",
        "También means also."
      ],
      [
        "¿Algo más?",
        "Say nothing else, thank you.",
        [
          "Nada más, gracias.",
          "No, gracias."
        ],
        "Hasta mañana.",
        "Mucho gusto.",
        "Nada más = nothing else."
      ],
      [
        "¿Todo bien?",
        "Ask if you can pay by card.",
        [
          "¿Puedo pagar con tarjeta?",
          "¿Puedo pagar con una tarjeta?"
        ],
        "¿Puedo dormir aquí?",
        "¿Dónde está el aeropuerto?",
        "Puedo + infinitive means can I."
      ]
    ]
  ],
  [
    "At the market",
    "Buy some fruit and check the price.",
    [
      [
        "¡Buenos días! ¿Qué quiere?",
        "Ask how much the oranges cost.",
        [
          "¿Cuánto cuestan las naranjas?",
          "¿A cuánto están las naranjas?"
        ],
        "¿Dónde están las llaves?",
        "¿Cuántos años tienes?",
        "Cuestan agrees with plural naranjas."
      ],
      [
        "Dos euros el kilo.",
        "Ask for one kilo.",
        [
          "Un kilo, por favor.",
          "Quiero un kilo, por favor.",
          "Me pone un kilo, por favor."
        ],
        "Una hora, por favor.",
        "Un café con leche.",
        "Un kilo = one kilogram."
      ],
      [
        "¿Quiere una bolsa?",
        "Say yes, please.",
        [
          "Sí, por favor.",
          "Sí, gracias."
        ],
        "No sé dónde está.",
        "Hasta luego.",
        "Sí (yes) has an accent."
      ],
      [
        "Son dos euros.",
        "Ask if you can pay in cash.",
        [
          "¿Puedo pagar en efectivo?",
          "¿Se puede pagar en efectivo?"
        ],
        "¿Puedo abrir la ventana?",
        "¿Cuánto tiempo queda?",
        "En efectivo = in cash."
      ]
    ]
  ],
  [
    "Meeting a neighbour",
    "Introduce yourself and keep the conversation going.",
    [
      [
        "¡Hola! ¿Cómo te llamas?",
        "Say your name is Pablo (for this exercise).",
        [
          "Me llamo Pablo.",
          "Soy Pablo."
        ],
        "Tengo pan.",
        "Estoy cansado.",
        "Me llamo is the standard introduction."
      ],
      [
        "Encantada. ¿De dónde eres?",
        "Say you are from England.",
        [
          "Soy de Inglaterra.",
          "Yo soy de Inglaterra."
        ],
        "Estoy de Inglaterra.",
        "Vivo mañana.",
        "Use ser de for origin."
      ],
      [
        "¿Dónde vives ahora?",
        "Say you live near the sea.",
        [
          "Vivo cerca del mar.",
          "Yo vivo cerca del mar."
        ],
        "Tengo cerca del mar.",
        "Vivo lejos de aquí.",
        "De + el becomes del."
      ],
      [
        "¿Hablas español?",
        "Say you are learning Spanish.",
        [
          "Estoy aprendiendo español.",
          "Aprendo español.",
          "Yo estoy aprendiendo español."
        ],
        "Estoy comprando pan.",
        "No hay prisa.",
        "Estar + gerund describes an ongoing action."
      ]
    ]
  ],
  [
    "Asking for directions",
    "Find a pharmacy and understand directions.",
    [
      [
        "Buenos días. ¿En qué puedo ayudarle?",
        "Ask where the pharmacy is.",
        [
          "¿Dónde está la farmacia?",
          "¿Dónde queda la farmacia?"
        ],
        "¿Cuánto cuesta el pan?",
        "¿Cómo te llamas?",
        "Dónde está asks for location."
      ],
      [
        "Siga recto y gire a la derecha.",
        "Ask if it is far.",
        [
          "¿Está lejos?",
          "¿Queda lejos?"
        ],
        "¿Está cansado?",
        "¿Es caro?",
        "Lejos means far."
      ],
      [
        "No, está a cinco minutos.",
        "Ask them to repeat (formal).",
        [
          "¿Puede repetir, por favor?",
          "¿Podría repetir, por favor?",
          "¿Me lo puede repetir, por favor?"
        ],
        "¿Quieres un café?",
        "¿Puedo pagar?",
        "Puede is the usted form of poder."
      ],
      [
        "Está al lado del supermercado.",
        "Thank them.",
        [
          "Muchas gracias.",
          "Gracias.",
          "Muchísimas gracias."
        ],
        "Nada más.",
        "No tengo hambre.",
        "Muchas gracias is a friendly polite response."
      ]
    ]
  ],
  [
    "At the airport",
    "Ask about transport and departure.",
    [
      [
        "Hola. ¿Necesita ayuda?",
        "Ask where the exit is.",
        [
          "¿Dónde está la salida?",
          "¿Dónde queda la salida?"
        ],
        "¿Dónde está mi casa?",
        "¿Qué tal?",
        "Salida = exit."
      ],
      [
        "Al final del pasillo.",
        "Ask if there is a bus to the centre.",
        [
          "¿Hay un autobús al centro?",
          "¿Hay algún autobús al centro?"
        ],
        "¿Hay un perro en casa?",
        "¿Está libre esta máquina?",
        "Hay = there is / are."
      ],
      [
        "Sí, la parada está fuera.",
        "Ask what time the bus leaves.",
        [
          "¿A qué hora sale el autobús?",
          "¿A qué hora sale?"
        ],
        "¿Qué día es hoy?",
        "¿Cuánto cuesta la leche?",
        "A qué hora asks at what time."
      ],
      [
        "Sale a las diez.",
        "Say perfect, thank you.",
        [
          "Perfecto, gracias.",
          "Perfecto, muchas gracias."
        ],
        "No hay agua.",
        "Estoy enfermo.",
        "Perfecto is useful acknowledgement."
      ]
    ]
  ],
  [
    "A walk by the Mar Menor",
    "Talk about the weather and make a plan.",
    [
      [
        "¡Qué buen día hace!",
        "Say it is sunny.",
        [
          "Hace sol.",
          "Sí, hace sol."
        ],
        "Está nevando.",
        "Hace frío.",
        "Use hacer for many weather expressions."
      ],
      [
        "¿Quieres dar un paseo?",
        "Say yes, of course.",
        [
          "Sí, claro.",
          "Sí, por supuesto."
        ],
        "No tengo una cita.",
        "Hasta mañana.",
        "Claro = of course."
      ],
      [
        "¿Vamos por el paseo marítimo?",
        "Say that is a good idea.",
        [
          "Es una buena idea.",
          "Buena idea.",
          "¡Qué buena idea!"
        ],
        "Es una mala idea.",
        "¿Dónde está el médico?",
        "Buena agrees with idea."
      ],
      [
        "¿Qué hacemos después?",
        "Suggest having a coffee.",
        [
          "Tomamos un café.",
          "Vamos a tomar un café.",
          "¿Tomamos un café?",
          "Podemos tomar un café."
        ],
        "Compramos un coche.",
        "Dormimos aquí.",
        "Tomar un café is natural Spanish."
      ]
    ]
  ],
  [
    "Making an appointment",
    "Ask for an appointment and confirm a time.",
    [
      [
        "Buenos días, ¿en qué puedo ayudarle?",
        "Say you would like to make an appointment.",
        [
          "Quisiera pedir una cita.",
          "Quisiera una cita.",
          "Me gustaría pedir una cita."
        ],
        "Quiero una tostada.",
        "¿Dónde está la playa?",
        "Quisiera is a polite request."
      ],
      [
        "¿Le viene bien mañana?",
        "Say tomorrow is fine.",
        [
          "Mañana me viene bien.",
          "Sí, mañana me viene bien.",
          "Mañana está bien."
        ],
        "Ayer fui al mercado.",
        "Hoy hace sol.",
        "Me viene bien means it suits me."
      ],
      [
        "Tenemos una cita a las once.",
        "Ask if you need to bring anything.",
        [
          "¿Tengo que llevar algo?",
          "¿Necesito llevar algo?"
        ],
        "¿Cuántos hijos tienes?",
        "¿Puedo tomar un café?",
        "Tener que + infinitive expresses obligation."
      ],
      [
        "Solo su documento de identidad.",
        "Confirm you will come tomorrow.",
        [
          "De acuerdo, vengo mañana.",
          "Vengo mañana.",
          "Hasta mañana.",
          "De acuerdo, vendré mañana."
        ],
        "No tengo una bicicleta.",
        "Vivo cerca del mar.",
        "Present tense can express a planned future."
      ]
    ]
  ],
  [
    "At the restaurant",
    "Request a table and order a meal.",
    [
      [
        "Buenas tardes. ¿Tiene reserva?",
        "Ask for a table for two.",
        [
          "Una mesa para dos, por favor.",
          "¿Tiene una mesa para dos?",
          "Quisiera una mesa para dos."
        ],
        "Un billete para dos.",
        "Dos kilos de pan.",
        "Para dos means for two."
      ],
      [
        "Por aquí, por favor. ¿Qué van a beber?",
        "Ask for water without ice.",
        [
          "Agua sin hielo, por favor.",
          "Un vaso de agua sin hielo, por favor."
        ],
        "Café con leche, por favor.",
        "Pan con queso.",
        "Sin = without."
      ],
      [
        "¿Qué desean comer?",
        "Say you would like the fish.",
        [
          "Quisiera el pescado.",
          "Me gustaría el pescado.",
          "Quiero el pescado."
        ],
        "Quisiera el recibo.",
        "Estoy aprendiendo.",
        "Quisiera is a polite way to order."
      ],
      [
        "¿Les traigo algo más?",
        "Ask for the bill.",
        [
          "La cuenta, por favor.",
          "¿Nos trae la cuenta, por favor?",
          "¿Me trae la cuenta, por favor?"
        ],
        "La entrada, por favor.",
        "Una cita, por favor.",
        "La cuenta = the bill."
      ]
    ]
  ],
  [
    "Talking about your day",
    "Practise simple past, present and plans.",
    [
      [
        "¿Qué hiciste ayer?",
        "Say yesterday you went to the market.",
        [
          "Ayer fui al mercado.",
          "Fui al mercado ayer."
        ],
        "Mañana voy al mercado.",
        "Hoy estoy en casa.",
        "Fui is the past form of ir for yo."
      ],
      [
        "¿Y qué haces hoy?",
        "Say today you are at home.",
        [
          "Hoy estoy en casa.",
          "Estoy en casa hoy."
        ],
        "Ayer fui a casa.",
        "Soy en casa.",
        "Estar expresses location."
      ],
      [
        "¿Qué vas a hacer mañana?",
        "Say you are going to walk.",
        [
          "Mañana voy a caminar.",
          "Voy a caminar.",
          "Voy a dar un paseo.",
          "Mañana voy a dar un paseo."
        ],
        "Ayer caminé.",
        "Tengo una pregunta.",
        "Voy a + infinitive expresses a future plan."
      ],
      [
        "¡Muy bien! ¡Que tengas un buen día!",
        "Say thank you, see you later.",
        [
          "Gracias, hasta luego.",
          "Muchas gracias, hasta luego.",
          "Gracias, nos vemos."
        ],
        "No entiendo.",
        "¿Dónde está la cuenta?",
        "Hasta luego = see you later."
      ]
    ]
  ]
];
