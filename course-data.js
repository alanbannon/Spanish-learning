// Course v1.3: 77 guided lessons and 13 review days, assembled into 90 sessions.
const courseUnits = [
  {
    "title": "Introductions & everyday greetings",
    "goal": "Refresh the foundations of friendly conversation.",
    "lessons": [
      {
        "name": "Saying hello",
        "grammar": "Use tú with friends and usted for formal situations.",
        "words": [
          [
            "Hola",
            "Hello"
          ],
          [
            "Buenos días",
            "Good morning"
          ],
          [
            "¿Qué tal?",
            "How are things?"
          ]
        ],
        "example": [
          "Hola, ¿qué tal?",
          "Hello, how are things?"
        ],
        "quiz": {
          "prompt": "Which greeting is appropriate in the morning?",
          "options": [
            "Buenos días",
            "Buenas noches",
            "Hasta luego"
          ]
        },
        "speak": "Greet a neighbour and ask how they are."
      },
      {
        "name": "Introducing yourself",
        "grammar": "Me llamo means my name is. Spanish often omits the subject pronoun.",
        "words": [
          [
            "Me llamo",
            "My name is"
          ],
          [
            "Mucho gusto",
            "Pleased to meet you"
          ],
          [
            "Soy",
            "I am"
          ]
        ],
        "example": [
          "Me llamo Pablo. Mucho gusto.",
          "My name is Pablo. Pleased to meet you."
        ],
        "quiz": {
          "prompt": "Complete: Me ___ Pablo.",
          "options": [
            "llamo",
            "llamas",
            "llaman"
          ]
        },
        "speak": "Introduce yourself using your own name."
      },
      {
        "name": "Where you are from",
        "grammar": "Use ser for origin and nationality: soy de + place.",
        "words": [
          [
            "¿De dónde eres?",
            "Where are you from?"
          ],
          [
            "Soy de",
            "I am from"
          ],
          [
            "Inglaterra",
            "England"
          ]
        ],
        "example": [
          "Soy de Inglaterra.",
          "I am from England."
        ],
        "quiz": {
          "prompt": "Complete: Yo ___ de Inglaterra.",
          "options": [
            "soy",
            "estoy",
            "tengo"
          ]
        },
        "speak": "Say where you are from and ask someone their origin."
      },
      {
        "name": "Where you live",
        "grammar": "Vivir is an -ir verb: vivo, vives, vive.",
        "words": [
          [
            "Vivir",
            "To live"
          ],
          [
            "Cerca de",
            "Near"
          ],
          [
            "El mar",
            "The sea"
          ]
        ],
        "example": [
          "Vivo cerca del mar.",
          "I live near the sea."
        ],
        "quiz": {
          "prompt": "Complete: Tú ___ en España.",
          "options": [
            "vives",
            "vivo",
            "vivimos"
          ]
        },
        "speak": "Say where you live."
      },
      {
        "name": "How you are feeling",
        "grammar": "Use estar for temporary feelings: estoy, estás, está.",
        "words": [
          [
            "Bien",
            "Well"
          ],
          [
            "Cansado",
            "Tired (masculine)"
          ],
          [
            "¿Cómo estás?",
            "How are you?"
          ]
        ],
        "example": [
          "Estoy bien, gracias.",
          "I am well, thanks."
        ],
        "quiz": {
          "prompt": "Complete: Yo ___ un poco cansado.",
          "options": [
            "estoy",
            "soy",
            "estás"
          ]
        },
        "speak": "Describe how you feel today."
      },
      {
        "name": "A friendly goodbye",
        "grammar": "Use hasta to say until, or see you at a later time.",
        "words": [
          [
            "Hasta luego",
            "See you later"
          ],
          [
            "Hasta mañana",
            "See you tomorrow"
          ],
          [
            "Que tengas un buen día",
            "Have a good day"
          ]
        ],
        "example": [
          "Muchas gracias. ¡Hasta mañana!",
          "Thank you very much. See you tomorrow!"
        ],
        "quiz": {
          "prompt": "Which phrase means see you tomorrow?",
          "options": [
            "Hasta mañana",
            "Hasta luego",
            "Buenos días"
          ]
        },
        "speak": "Say hello, introduce yourself and say goodbye aloud."
      }
    ]
  },
  {
    "title": "Family, home & descriptions",
    "goal": "Describe your household and familiar things.",
    "lessons": [
      {
        "name": "Family members",
        "grammar": "Use mi for one possessed noun and mis for plural nouns.",
        "words": [
          [
            "Mi familia",
            "My family"
          ],
          [
            "Mi hijo",
            "My son"
          ],
          [
            "Mis nietos",
            "My grandchildren"
          ]
        ],
        "example": [
          "Tengo dos nietos.",
          "I have two grandsons or grandchildren."
        ],
        "quiz": {
          "prompt": "Choose the correct phrase for my grandchildren.",
          "options": [
            "mis nietos",
            "mi nietos",
            "mis nieto"
          ]
        },
        "speak": "Describe two people in your family (real or invented)."
      },
      {
        "name": "Rooms in the home",
        "grammar": "Learn nouns with el or la to remember their gender.",
        "words": [
          [
            "La cocina",
            "The kitchen"
          ],
          [
            "El dormitorio",
            "The bedroom"
          ],
          [
            "El salón",
            "The living room"
          ]
        ],
        "example": [
          "La cocina está aquí.",
          "The kitchen is here."
        ],
        "quiz": {
          "prompt": "Which article goes with cocina?",
          "options": [
            "la",
            "el",
            "los"
          ]
        },
        "speak": "Name three rooms in your home."
      },
      {
        "name": "Describing a home",
        "grammar": "Adjectives normally agree in gender: pequeño, pequeña.",
        "words": [
          [
            "La casa",
            "The house"
          ],
          [
            "Pequeña",
            "Small (feminine)"
          ],
          [
            "Grande",
            "Big"
          ]
        ],
        "example": [
          "La casa es pequeña.",
          "The house is small."
        ],
        "quiz": {
          "prompt": "Complete: La casa es ___.",
          "options": [
            "pequeña",
            "pequeño",
            "pequeños"
          ]
        },
        "speak": "Describe your house or flat with two adjectives."
      },
      {
        "name": "Plural descriptions",
        "grammar": "For regular adjectives, add -s after a vowel to agree with plural nouns.",
        "words": [
          [
            "Los coches",
            "The cars"
          ],
          [
            "Nuevos",
            "New (masculine plural)"
          ],
          [
            "Las ventanas",
            "The windows"
          ]
        ],
        "example": [
          "Los coches son nuevos.",
          "The cars are new."
        ],
        "quiz": {
          "prompt": "Complete: Las ventanas son ___.",
          "options": [
            "nuevas",
            "nuevo",
            "nueva"
          ]
        },
        "speak": "Describe two or more objects."
      },
      {
        "name": "What you have",
        "grammar": "Tener is irregular: tengo, tienes, tiene, tenemos.",
        "words": [
          [
            "Tengo",
            "I have"
          ],
          [
            "Tienes",
            "You have (informal)"
          ],
          [
            "La terraza",
            "The terrace"
          ]
        ],
        "example": [
          "Tenemos una terraza.",
          "We have a terrace."
        ],
        "quiz": {
          "prompt": "Complete: Nosotros ___ una terraza.",
          "options": [
            "tenemos",
            "tengo",
            "tienen"
          ]
        },
        "speak": "Say three things you have at home."
      },
      {
        "name": "There is or there are",
        "grammar": "Hay is the same for singular and plural. Use estar for a specific object's location.",
        "words": [
          [
            "Hay",
            "There is / there are"
          ],
          [
            "La silla",
            "The chair"
          ],
          [
            "La mesa",
            "The table"
          ]
        ],
        "example": [
          "Hay dos sillas en el salón.",
          "There are two chairs in the living room."
        ],
        "quiz": {
          "prompt": "Complete: ___ dos sillas en el salón.",
          "options": [
            "Hay",
            "Está",
            "Es"
          ]
        },
        "speak": "Describe what there is in one room."
      }
    ]
  },
  {
    "title": "Numbers, time & routine",
    "goal": "Talk about times and daily habits.",
    "lessons": [
      {
        "name": "Numbers one to ten",
        "grammar": "Use un before a masculine noun and una before a feminine noun.",
        "words": [
          [
            "Uno",
            "One"
          ],
          [
            "Dos",
            "Two"
          ],
          [
            "Diez",
            "Ten"
          ]
        ],
        "example": [
          "Tengo un coche y dos bicicletas.",
          "I have one car and two bicycles."
        ],
        "quiz": {
          "prompt": "Complete: Tengo ___ bicicleta.",
          "options": [
            "una",
            "un",
            "uno"
          ]
        },
        "speak": "Count from one to ten aloud."
      },
      {
        "name": "Numbers eleven to thirty",
        "grammar": "Numbers 16–19 and 21–29 are normally written as one word.",
        "words": [
          [
            "Once",
            "Eleven"
          ],
          [
            "Dieciséis",
            "Sixteen"
          ],
          [
            "Veintidós",
            "Twenty-two"
          ]
        ],
        "example": [
          "Tengo veintidós euros.",
          "I have twenty-two euros."
        ],
        "quiz": {
          "prompt": "Which means twenty-two?",
          "options": [
            "veintidós",
            "doce",
            "treinta"
          ]
        },
        "speak": "Count from eleven to thirty with any numbers you know."
      },
      {
        "name": "Telling the time",
        "grammar": "Use es la una but son las for other hours.",
        "words": [
          [
            "La hora",
            "The hour"
          ],
          [
            "Las nueve",
            "Nine o'clock"
          ],
          [
            "Y media",
            "Half past"
          ]
        ],
        "example": [
          "Son las nueve y media.",
          "It is half past nine."
        ],
        "quiz": {
          "prompt": "Complete: ___ las nueve.",
          "options": [
            "Son",
            "Es",
            "Está"
          ]
        },
        "speak": "Say the current time in Spanish."
      },
      {
        "name": "Days of the week",
        "grammar": "Days are masculine and normally lowercase. El lunes can mean on Monday.",
        "words": [
          [
            "El lunes",
            "Monday"
          ],
          [
            "El miércoles",
            "Wednesday"
          ],
          [
            "El viernes",
            "Friday"
          ]
        ],
        "example": [
          "Voy al gimnasio el lunes.",
          "I go to the gym on Monday."
        ],
        "quiz": {
          "prompt": "Which day is Wednesday?",
          "options": [
            "miércoles",
            "martes",
            "viernes"
          ]
        },
        "speak": "Say which days you usually exercise or go out."
      },
      {
        "name": "Everyday habits",
        "grammar": "Regular -ar verbs end in -o for yo and -as for tú.",
        "words": [
          [
            "Caminar",
            "To walk"
          ],
          [
            "Desayunar",
            "To have breakfast"
          ],
          [
            "Trabajar",
            "To work"
          ]
        ],
        "example": [
          "Camino por la mañana.",
          "I walk in the morning."
        ],
        "quiz": {
          "prompt": "Complete: Tú ___ por la mañana (caminar).",
          "options": [
            "caminas",
            "camino",
            "caminan"
          ]
        },
        "speak": "Describe two things you do in the morning."
      },
      {
        "name": "How often?",
        "grammar": "Frequency words can go before or after the verb, depending on emphasis.",
        "words": [
          [
            "Siempre",
            "Always"
          ],
          [
            "A veces",
            "Sometimes"
          ],
          [
            "Nunca",
            "Never"
          ]
        ],
        "example": [
          "A veces voy al gimnasio.",
          "Sometimes I go to the gym."
        ],
        "quiz": {
          "prompt": "Which means never?",
          "options": [
            "nunca",
            "siempre",
            "a veces"
          ]
        },
        "speak": "Say one thing you always do and one you sometimes do."
      }
    ]
  },
  {
    "title": "Cafés & eating out",
    "goal": "Order politely, ask prices and pay.",
    "lessons": [
      {
        "name": "Ordering a drink",
        "grammar": "Use quiero for I want; quisiera or por favor makes a request more polite.",
        "words": [
          [
            "El café",
            "The coffee"
          ],
          [
            "Con leche",
            "With milk"
          ],
          [
            "Por favor",
            "Please"
          ]
        ],
        "example": [
          "Un café con leche, por favor.",
          "A coffee with milk, please."
        ],
        "quiz": {
          "prompt": "Which phrase means with milk?",
          "options": [
            "con leche",
            "sin leche",
            "con hielo"
          ]
        },
        "speak": "Order your usual drink politely."
      },
      {
        "name": "Ordering food",
        "grammar": "Use un or una for a single item, matching noun gender.",
        "words": [
          [
            "La tostada",
            "The toast"
          ],
          [
            "El bocadillo",
            "The sandwich"
          ],
          [
            "La ensalada",
            "The salad"
          ]
        ],
        "example": [
          "Una tostada y un café, por favor.",
          "A toast and a coffee, please."
        ],
        "quiz": {
          "prompt": "Complete: ___ bocadillo, por favor.",
          "options": [
            "Un",
            "Una",
            "La"
          ]
        },
        "speak": "Order a drink and something to eat."
      },
      {
        "name": "Likes and preferences",
        "grammar": "Me gusta is for a singular thing or infinitive; me gustan for plural things.",
        "words": [
          [
            "Me gusta",
            "I like (singular or activity)"
          ],
          [
            "Me gustan",
            "I like (plural)"
          ],
          [
            "El pescado",
            "The fish (food)"
          ]
        ],
        "example": [
          "Me gusta el pescado.",
          "I like fish."
        ],
        "quiz": {
          "prompt": "Complete: Me ___ las patatas.",
          "options": [
            "gustan",
            "gusta",
            "gusto"
          ]
        },
        "speak": "Say two foods you like and one you do not like."
      },
      {
        "name": "Asking the price",
        "grammar": "Cuánto cuesta is singular; cuánto cuestan is plural.",
        "words": [
          [
            "¿Cuánto cuesta?",
            "How much does it cost?"
          ],
          [
            "El precio",
            "The price"
          ],
          [
            "El euro",
            "The euro"
          ]
        ],
        "example": [
          "¿Cuánto cuestan las tostadas?",
          "How much does the toast cost?"
        ],
        "quiz": {
          "prompt": "Complete: ¿Cuánto ___ los cafés?",
          "options": [
            "cuestan",
            "cuesta",
            "costar"
          ]
        },
        "speak": "Ask the price of two items."
      },
      {
        "name": "Paying the bill",
        "grammar": "Puedo + infinitive means I can; the word puedo also begins a polite question.",
        "words": [
          [
            "La cuenta",
            "The bill"
          ],
          [
            "La tarjeta",
            "The card"
          ],
          [
            "En efectivo",
            "In cash"
          ]
        ],
        "example": [
          "¿Puedo pagar con tarjeta?",
          "Can I pay by card?"
        ],
        "quiz": {
          "prompt": "Complete: ¿Puedo ___ con tarjeta?",
          "options": [
            "pagar",
            "pago",
            "pagas"
          ]
        },
        "speak": "Ask for the bill and offer to pay by card."
      },
      {
        "name": "At the café: putting it together",
        "grammar": "Nada más means nothing else. Algo más means anything else in a question.",
        "words": [
          [
            "¿Algo más?",
            "Anything else?"
          ],
          [
            "Nada más",
            "Nothing else"
          ],
          [
            "De nada",
            "You're welcome"
          ]
        ],
        "example": [
          "Nada más, gracias.",
          "Nothing else, thank you."
        ],
        "quiz": {
          "prompt": "What is a natural reply to ¿Algo más? when you want nothing else?",
          "options": [
            "Nada más, gracias.",
            "Buenos días.",
            "¿Dónde vives?"
          ]
        },
        "speak": "Role-play a short café visit from greeting to paying."
      }
    ]
  },
  {
    "title": "Gym & exercise",
    "goal": "Use present-tense Spanish during a workout.",
    "lessons": [
      {
        "name": "Gym equipment",
        "grammar": "Use esta with feminine nouns and este with masculine nouns.",
        "words": [
          [
            "La cinta de correr",
            "The treadmill"
          ],
          [
            "La máquina",
            "The machine"
          ],
          [
            "Las pesas",
            "The weights"
          ]
        ],
        "example": [
          "¿Está libre esta máquina?",
          "Is this machine free?"
        ],
        "quiz": {
          "prompt": "Complete: ¿Está libre ___ máquina?",
          "options": [
            "esta",
            "este",
            "estos"
          ]
        },
        "speak": "Ask whether a machine is free."
      },
      {
        "name": "Your workout",
        "grammar": "Hacer is irregular in the yo form: hago.",
        "words": [
          [
            "Hacer ejercicio",
            "To exercise"
          ],
          [
            "Suave",
            "Gentle"
          ],
          [
            "El entrenamiento",
            "The workout"
          ]
        ],
        "example": [
          "Hago ejercicio suave.",
          "I do gentle exercise."
        ],
        "quiz": {
          "prompt": "Complete: Yo ___ ejercicio.",
          "options": [
            "hago",
            "hace",
            "haces"
          ]
        },
        "speak": "Say what kind of exercise you do."
      },
      {
        "name": "Sets and repetitions",
        "grammar": "Me queda refers to one thing left; me quedan to several.",
        "words": [
          [
            "Una serie",
            "A set"
          ],
          [
            "Una repetición",
            "A repetition"
          ],
          [
            "Me queda",
            "I have one left"
          ]
        ],
        "example": [
          "Me quedan dos series.",
          "I have two sets left."
        ],
        "quiz": {
          "prompt": "Complete: Me ___ dos series.",
          "options": [
            "quedan",
            "queda",
            "quedo"
          ]
        },
        "speak": "Ask someone how many sets they have left."
      },
      {
        "name": "Warming up and resting",
        "grammar": "After necesitar, querer or poder, use another verb in the infinitive.",
        "words": [
          [
            "Calentar",
            "To warm up"
          ],
          [
            "Estirar",
            "To stretch"
          ],
          [
            "Descansar",
            "To rest"
          ]
        ],
        "example": [
          "Necesito descansar un poco.",
          "I need to rest a little."
        ],
        "quiz": {
          "prompt": "Complete: Necesito ___.",
          "options": [
            "descansar",
            "descanso",
            "descansas"
          ]
        },
        "speak": "Explain what you need to do before or after exercise."
      },
      {
        "name": "What are you doing now?",
        "grammar": "Estar + gerund describes an action in progress: usando, haciendo.",
        "words": [
          [
            "Todavía",
            "Still / yet"
          ],
          [
            "Ahora",
            "Now"
          ],
          [
            "Usando",
            "Using"
          ]
        ],
        "example": [
          "Todavía estoy usando la máquina.",
          "I am still using the machine."
        ],
        "quiz": {
          "prompt": "Complete: Estoy ___ la máquina.",
          "options": [
            "usando",
            "usar",
            "uso"
          ]
        },
        "speak": "Explain that you are still using a piece of equipment."
      },
      {
        "name": "Gym conversation",
        "grammar": "Use vienes with tú; venir has the irregular yo form vengo.",
        "words": [
          [
            "¿Vienes todos los días?",
            "Do you come every day?"
          ],
          [
            "No hay prisa",
            "There is no rush"
          ],
          [
            "Adelante",
            "Go ahead"
          ]
        ],
        "example": [
          "Vengo tres veces por semana.",
          "I come three times a week."
        ],
        "quiz": {
          "prompt": "Complete: Yo ___ tres veces por semana.",
          "options": [
            "vengo",
            "vienes",
            "vienen"
          ]
        },
        "speak": "Role-play asking for a machine and discussing your routine."
      }
    ]
  },
  {
    "title": "Shopping & the market",
    "goal": "Buy groceries and describe what you need.",
    "lessons": [
      {
        "name": "At the market",
        "grammar": "Use necesito + noun to express something you need.",
        "words": [
          [
            "El mercado",
            "The market"
          ],
          [
            "La fruta",
            "The fruit"
          ],
          [
            "La verdura",
            "The vegetables (collective)"
          ]
        ],
        "example": [
          "Necesito fruta y verdura.",
          "I need fruit and vegetables."
        ],
        "quiz": {
          "prompt": "Complete: Yo ___ fruta.",
          "options": [
            "necesito",
            "necesitas",
            "necesitan"
          ]
        },
        "speak": "Say three things you need to buy."
      },
      {
        "name": "Weights and quantities",
        "grammar": "Use de after a measure: un kilo de, una botella de.",
        "words": [
          [
            "Un kilo de",
            "A kilo of"
          ],
          [
            "Medio kilo de",
            "Half a kilo of"
          ],
          [
            "Una botella de",
            "A bottle of"
          ]
        ],
        "example": [
          "Un kilo de naranjas, por favor.",
          "A kilo of oranges, please."
        ],
        "quiz": {
          "prompt": "Complete: Un kilo ___ manzanas.",
          "options": [
            "de",
            "en",
            "con"
          ]
        },
        "speak": "Order a kilo of something and half a kilo of something else."
      },
      {
        "name": "Comparing prices",
        "grammar": "Más + adjective + que means more ... than; menos means less.",
        "words": [
          [
            "Caro",
            "Expensive"
          ],
          [
            "Barato",
            "Cheap"
          ],
          [
            "Más barato",
            "Cheaper"
          ]
        ],
        "example": [
          "Este queso es más barato.",
          "This cheese is cheaper."
        ],
        "quiz": {
          "prompt": "Complete: Es más barato ___ el otro.",
          "options": [
            "que",
            "de",
            "con"
          ]
        },
        "speak": "Compare two imaginary prices."
      },
      {
        "name": "Colours and clothes",
        "grammar": "Many colour adjectives agree with the noun in gender and number.",
        "words": [
          [
            "La camisa",
            "The shirt"
          ],
          [
            "Azul",
            "Blue"
          ],
          [
            "Roja",
            "Red (feminine)"
          ]
        ],
        "example": [
          "Quiero una camisa roja.",
          "I want a red shirt."
        ],
        "quiz": {
          "prompt": "Complete: Una camisa ___.",
          "options": [
            "roja",
            "rojo",
            "rojos"
          ]
        },
        "speak": "Describe the colour of your clothes."
      },
      {
        "name": "Demonstratives",
        "grammar": "Este/esta refer to this; ese/esa refer to that.",
        "words": [
          [
            "Este",
            "This (masculine)"
          ],
          [
            "Esa",
            "That (feminine)"
          ],
          [
            "Estos",
            "These (masculine)"
          ]
        ],
        "example": [
          "Quiero esa camisa.",
          "I want that shirt."
        ],
        "quiz": {
          "prompt": "Complete: ___ tomates son baratos (these).",
          "options": [
            "Estos",
            "Este",
            "Esta"
          ]
        },
        "speak": "Point at objects and describe which one you want."
      },
      {
        "name": "Shopping conversation",
        "grammar": "Use ¿tiene...? with usted in a shop, or ¿tienes...? informally.",
        "words": [
          [
            "La bolsa",
            "The bag"
          ],
          [
            "El recibo",
            "The receipt"
          ],
          [
            "El cambio",
            "The change (money)"
          ]
        ],
        "example": [
          "¿Tiene una bolsa, por favor?",
          "Do you have a bag, please?"
        ],
        "quiz": {
          "prompt": "Which is the formal question?",
          "options": [
            "¿Tiene una bolsa?",
            "¿Tienes una bolsa?",
            "Tengo una bolsa."
          ]
        },
        "speak": "Role-play buying fruit, checking the price and asking for a bag."
      }
    ]
  },
  {
    "title": "Directions & transport",
    "goal": "Find your way around town.",
    "lessons": [
      {
        "name": "Where is it?",
        "grammar": "Estar locates a specific place or object.",
        "words": [
          [
            "¿Dónde está?",
            "Where is it?"
          ],
          [
            "La farmacia",
            "The pharmacy"
          ],
          [
            "El banco",
            "The bank"
          ]
        ],
        "example": [
          "¿Dónde está la farmacia?",
          "Where is the pharmacy?"
        ],
        "quiz": {
          "prompt": "Complete: ¿Dónde ___ el banco?",
          "options": [
            "está",
            "es",
            "hay"
          ]
        },
        "speak": "Ask where a local shop or bank is."
      },
      {
        "name": "Giving directions",
        "grammar": "A la derecha and a la izquierda are fixed expressions.",
        "words": [
          [
            "Todo recto",
            "Straight ahead"
          ],
          [
            "A la derecha",
            "To the right"
          ],
          [
            "A la izquierda",
            "To the left"
          ]
        ],
        "example": [
          "Siga todo recto.",
          "Go straight ahead. (formal)"
        ],
        "quiz": {
          "prompt": "Which means to the left?",
          "options": [
            "a la izquierda",
            "a la derecha",
            "todo recto"
          ]
        },
        "speak": "Give a simple direction to a nearby place."
      },
      {
        "name": "Describing locations",
        "grammar": "De + el contracts to del; a + el contracts to al.",
        "words": [
          [
            "Al lado de",
            "Next to"
          ],
          [
            "Delante de",
            "In front of"
          ],
          [
            "Detrás de",
            "Behind"
          ]
        ],
        "example": [
          "Está al lado del supermercado.",
          "It is next to the supermarket."
        ],
        "quiz": {
          "prompt": "Complete: al lado ___ supermercado.",
          "options": [
            "del",
            "de el",
            "al"
          ]
        },
        "speak": "Describe where a building is relative to another."
      },
      {
        "name": "Public transport",
        "grammar": "Use hay to ask if a service exists. Use dónde está for a specific stop.",
        "words": [
          [
            "El autobús",
            "The bus"
          ],
          [
            "La parada",
            "The stop"
          ],
          [
            "El billete",
            "The ticket"
          ]
        ],
        "example": [
          "¿Hay un autobús al centro?",
          "Is there a bus to the centre?"
        ],
        "quiz": {
          "prompt": "Complete: ¿___ un autobús al centro?",
          "options": [
            "Hay",
            "Está",
            "Es"
          ]
        },
        "speak": "Ask about a bus and the location of its stop."
      },
      {
        "name": "Driving and parking",
        "grammar": "Ir a + place expresses movement towards a destination.",
        "words": [
          [
            "El aparcamiento",
            "The car park"
          ],
          [
            "La rotonda",
            "The roundabout"
          ],
          [
            "La gasolinera",
            "The petrol station"
          ]
        ],
        "example": [
          "Voy a la gasolinera.",
          "I am going to the petrol station."
        ],
        "quiz": {
          "prompt": "Complete: Voy ___ aparcamiento.",
          "options": [
            "al",
            "a la",
            "del"
          ]
        },
        "speak": "Say where you are going by car."
      },
      {
        "name": "At the airport",
        "grammar": "¿A qué hora...? asks at what time something happens.",
        "words": [
          [
            "El aeropuerto",
            "The airport"
          ],
          [
            "La salida",
            "The exit / departure"
          ],
          [
            "El equipaje",
            "The luggage"
          ]
        ],
        "example": [
          "¿A qué hora sale el avión?",
          "What time does the plane leave?"
        ],
        "quiz": {
          "prompt": "Complete: ¿A qué hora ___ el avión?",
          "options": [
            "sale",
            "salgo",
            "salen"
          ]
        },
        "speak": "Role-play asking for the exit and the departure time."
      }
    ]
  },
  {
    "title": "Weather, coast & social plans",
    "goal": "Talk about the outdoors and arrange a meeting.",
    "lessons": [
      {
        "name": "Talking about the weather",
        "grammar": "Use hacer for many weather expressions.",
        "words": [
          [
            "Hace sol",
            "It is sunny"
          ],
          [
            "Hace viento",
            "It is windy"
          ],
          [
            "Hace calor",
            "It is hot"
          ]
        ],
        "example": [
          "Hoy hace sol.",
          "It is sunny today."
        ],
        "quiz": {
          "prompt": "Complete: Hoy ___ calor.",
          "options": [
            "hace",
            "tiene",
            "hacen"
          ]
        },
        "speak": "Describe today's weather."
      },
      {
        "name": "Weather right now",
        "grammar": "Use estar + gerund for an action happening now, or the simple present: llueve.",
        "words": [
          [
            "Llueve",
            "It rains / is raining"
          ],
          [
            "Está lloviendo",
            "It is raining"
          ],
          [
            "La nube",
            "The cloud"
          ]
        ],
        "example": [
          "Está lloviendo ahora.",
          "It is raining now."
        ],
        "quiz": {
          "prompt": "Complete: Está ___.",
          "options": [
            "lloviendo",
            "llover",
            "llueve"
          ]
        },
        "speak": "Describe the weather you can see or imagine."
      },
      {
        "name": "The coast",
        "grammar": "Ir is irregular: voy, vas, va, vamos, vais, van.",
        "words": [
          [
            "La playa",
            "The beach"
          ],
          [
            "El paseo marítimo",
            "The seafront promenade"
          ],
          [
            "El puerto",
            "The harbour"
          ]
        ],
        "example": [
          "Vamos a la playa.",
          "We are going to the beach."
        ],
        "quiz": {
          "prompt": "Complete: Nosotros ___ a la playa.",
          "options": [
            "vamos",
            "van",
            "vais"
          ]
        },
        "speak": "Say where you like to walk."
      },
      {
        "name": "Invitations",
        "grammar": "¿Vamos a + infinitive? is a natural way to suggest doing something together.",
        "words": [
          [
            "Dar un paseo",
            "To go for a walk"
          ],
          [
            "¿Te apetece?",
            "Do you fancy it?"
          ],
          [
            "Claro",
            "Of course"
          ]
        ],
        "example": [
          "¿Vamos a dar un paseo?",
          "Shall we go for a walk?"
        ],
        "quiz": {
          "prompt": "Complete: ¿Vamos a ___ un paseo?",
          "options": [
            "dar",
            "damos",
            "das"
          ]
        },
        "speak": "Invite someone for a walk or coffee."
      },
      {
        "name": "Making arrangements",
        "grammar": "Ir a + infinitive expresses a planned future action.",
        "words": [
          [
            "Mañana",
            "Tomorrow"
          ],
          [
            "Esta tarde",
            "This afternoon"
          ],
          [
            "El fin de semana",
            "The weekend"
          ]
        ],
        "example": [
          "Mañana voy a caminar.",
          "Tomorrow I am going to walk."
        ],
        "quiz": {
          "prompt": "Complete: Voy a ___ mañana.",
          "options": [
            "caminar",
            "camino",
            "caminas"
          ]
        },
        "speak": "Say two things you plan to do tomorrow."
      },
      {
        "name": "Agreeing a time",
        "grammar": "Quedar can mean to arrange to meet. ¿Quedamos...? suggests meeting.",
        "words": [
          [
            "¿Quedamos?",
            "Shall we meet?"
          ],
          [
            "A las cinco",
            "At five o'clock"
          ],
          [
            "Perfecto",
            "Perfect"
          ]
        ],
        "example": [
          "¿Quedamos a las cinco?",
          "Shall we meet at five?"
        ],
        "quiz": {
          "prompt": "Complete: Quedamos ___ las cinco.",
          "options": [
            "a",
            "en",
            "de"
          ]
        },
        "speak": "Arrange a time and place for a coffee with a friend."
      }
    ]
  },
  {
    "title": "Health & practical help",
    "goal": "Express everyday needs and ask for help clearly.",
    "lessons": [
      {
        "name": "Parts of the body",
        "grammar": "Use definite articles with body parts in expressions such as me duele la pierna.",
        "words": [
          [
            "La cabeza",
            "The head"
          ],
          [
            "La espalda",
            "The back"
          ],
          [
            "La pierna",
            "The leg"
          ]
        ],
        "example": [
          "Me duele la espalda.",
          "My back hurts."
        ],
        "quiz": {
          "prompt": "Complete: Me duele ___ espalda.",
          "options": [
            "la",
            "el",
            "los"
          ]
        },
        "speak": "Practise naming three body parts."
      },
      {
        "name": "Describing discomfort",
        "grammar": "Me duele is singular; me duelen is plural.",
        "words": [
          [
            "Me duele",
            "It hurts me (singular)"
          ],
          [
            "Me duelen",
            "They hurt me (plural)"
          ],
          [
            "Los pies",
            "The feet"
          ]
        ],
        "example": [
          "Me duelen los pies.",
          "My feet hurt."
        ],
        "quiz": {
          "prompt": "Complete: Me ___ los pies.",
          "options": [
            "duelen",
            "duele",
            "doler"
          ]
        },
        "speak": "Describe an imaginary symptom using me duele."
      },
      {
        "name": "How you feel",
        "grammar": "Estar and encontrarse can express how you feel at the moment.",
        "words": [
          [
            "Me encuentro bien",
            "I feel well"
          ],
          [
            "Estoy cansado",
            "I am tired (masculine)"
          ],
          [
            "Necesito ayuda",
            "I need help"
          ]
        ],
        "example": [
          "Hoy me encuentro bien.",
          "I feel well today."
        ],
        "quiz": {
          "prompt": "Complete: Hoy me ___ bien.",
          "options": [
            "encuentro",
            "encuentras",
            "encuentran"
          ]
        },
        "speak": "Say how you feel today in a simple sentence."
      },
      {
        "name": "Arranging an appointment",
        "grammar": "Quisiera is a polite fixed expression meaning I would like.",
        "words": [
          [
            "La cita",
            "The appointment"
          ],
          [
            "El médico",
            "The doctor"
          ],
          [
            "El centro de salud",
            "The health centre"
          ]
        ],
        "example": [
          "Quisiera pedir una cita.",
          "I would like to make an appointment."
        ],
        "quiz": {
          "prompt": "Complete: Quisiera ___ una cita.",
          "options": [
            "pedir",
            "pido",
            "pides"
          ]
        },
        "speak": "Practise asking for an appointment."
      },
      {
        "name": "At the pharmacy",
        "grammar": "Necesitar and tener que are useful for communicating needs.",
        "words": [
          [
            "La receta",
            "The prescription"
          ],
          [
            "La pastilla",
            "The tablet"
          ],
          [
            "La venda",
            "The bandage"
          ]
        ],
        "example": [
          "Necesito una venda.",
          "I need a bandage."
        ],
        "quiz": {
          "prompt": "Complete: Tengo que ___ a la farmacia.",
          "options": [
            "ir",
            "voy",
            "vas"
          ]
        },
        "speak": "Ask for an ordinary item at a pharmacy."
      },
      {
        "name": "Clarifying and asking for help",
        "grammar": "Use puede with usted and puedes with tú.",
        "words": [
          [
            "¿Me puede ayudar?",
            "Can you help me? (formal)"
          ],
          [
            "No entiendo",
            "I do not understand"
          ],
          [
            "Más despacio",
            "More slowly"
          ]
        ],
        "example": [
          "¿Puede repetir más despacio, por favor?",
          "Could you repeat more slowly, please?"
        ],
        "quiz": {
          "prompt": "Choose the formal form: ¿___ repetir?",
          "options": [
            "Puede",
            "Puedes",
            "Puedo"
          ]
        },
        "speak": "Role-play asking someone to repeat and explain a message."
      }
    ]
  },
  {
    "title": "Past, present & future",
    "goal": "Begin using a few useful time frames beyond the present.",
    "lessons": [
      {
        "name": "Yesterday and today",
        "grammar": "Ayer refers to a finished past day. Hoy refers to today.",
        "words": [
          [
            "Ayer",
            "Yesterday"
          ],
          [
            "Hoy",
            "Today"
          ],
          [
            "Mañana",
            "Tomorrow"
          ]
        ],
        "example": [
          "Hoy trabajo, mañana descanso.",
          "Today I work, tomorrow I rest."
        ],
        "quiz": {
          "prompt": "Which word means yesterday?",
          "options": [
            "ayer",
            "hoy",
            "mañana"
          ]
        },
        "speak": "Describe something you do today and plan for tomorrow."
      },
      {
        "name": "The recent past",
        "grammar": "In much of Spain, haber + past participle is common for events within an unfinished time period, such as today.",
        "words": [
          [
            "He",
            "I have (auxiliary)"
          ],
          [
            "Comido",
            "Eaten"
          ],
          [
            "Hoy",
            "Today"
          ]
        ],
        "example": [
          "Hoy he comido en casa.",
          "Today I have eaten at home."
        ],
        "quiz": {
          "prompt": "Complete: Hoy he ___ en casa (comer).",
          "options": [
            "comido",
            "como",
            "comer"
          ]
        },
        "speak": "Say something you have done today."
      },
      {
        "name": "Regular past participles",
        "grammar": "Regular -ar verbs use -ado; -er and -ir verbs use -ido.",
        "words": [
          [
            "Hablado",
            "Spoken"
          ],
          [
            "Bebido",
            "Drunk"
          ],
          [
            "Vivido",
            "Lived"
          ]
        ],
        "example": [
          "Hemos hablado con un amigo.",
          "We have spoken with a friend."
        ],
        "quiz": {
          "prompt": "Complete: Hemos ___ con un amigo.",
          "options": [
            "hablado",
            "hablamos",
            "hablar"
          ]
        },
        "speak": "Make a sentence beginning Hoy he hablado or Hoy he bebido."
      },
      {
        "name": "Completed past events",
        "grammar": "Ayer often goes with the simple past. Regular yo endings are -é for -ar and -í for -er/-ir.",
        "words": [
          [
            "Compré",
            "I bought"
          ],
          [
            "Comí",
            "I ate"
          ],
          [
            "Ayer",
            "Yesterday"
          ]
        ],
        "example": [
          "Ayer compré pan.",
          "Yesterday I bought bread."
        ],
        "quiz": {
          "prompt": "Complete: Ayer ___ pan (comprar, yo).",
          "options": [
            "compré",
            "compro",
            "compras"
          ]
        },
        "speak": "Say what you bought or ate yesterday."
      },
      {
        "name": "A useful irregular past",
        "grammar": "Fui is the yo preterite of both ir and ser; context tells you which.",
        "words": [
          [
            "Fui",
            "I went / I was"
          ],
          [
            "Vi",
            "I saw"
          ],
          [
            "Ayer por la mañana",
            "Yesterday morning"
          ]
        ],
        "example": [
          "Ayer fui al mercado.",
          "Yesterday I went to the market."
        ],
        "quiz": {
          "prompt": "Complete: Ayer ___ al mercado (ir, yo).",
          "options": [
            "fui",
            "voy",
            "iba"
          ]
        },
        "speak": "Say where you went yesterday."
      },
      {
        "name": "Combining time frames",
        "grammar": "Use ir a + infinitive for plans; simple present for habits; a past form for yesterday.",
        "words": [
          [
            "Normalmente",
            "Normally"
          ],
          [
            "Esta semana",
            "This week"
          ],
          [
            "La próxima semana",
            "Next week"
          ]
        ],
        "example": [
          "Ayer fui al mercado y mañana voy a caminar.",
          "Yesterday I went to the market and tomorrow I am going to walk."
        ],
        "quiz": {
          "prompt": "Complete: Mañana voy a ___ (walk).",
          "options": [
            "caminar",
            "camino",
            "caminé"
          ]
        },
        "speak": "Say one thing about yesterday, today and tomorrow."
      }
    ]
  },
  {
    "title": "Connecting ideas & longer sentences",
    "goal": "Build longer, more natural conversational answers.",
    "lessons": [
      {
        "name": "Adding information",
        "grammar": "Y links ideas; también means also; o means or.",
        "words": [
          [
            "Y",
            "And"
          ],
          [
            "También",
            "Also"
          ],
          [
            "O",
            "Or"
          ]
        ],
        "example": [
          "Hablo inglés y también un poco de español.",
          "I speak English and also a little Spanish."
        ],
        "quiz": {
          "prompt": "Complete: Hablo inglés ___ español.",
          "options": [
            "y",
            "pero",
            "porque"
          ]
        },
        "speak": "Say two things you do using y or también."
      },
      {
        "name": "Giving reasons",
        "grammar": "Porque gives a reason; por qué asks why.",
        "words": [
          [
            "Porque",
            "Because"
          ],
          [
            "¿Por qué?",
            "Why?"
          ],
          [
            "La razón",
            "The reason"
          ]
        ],
        "example": [
          "Aprendo español porque vivo en España.",
          "I learn Spanish because I live in Spain."
        ],
        "quiz": {
          "prompt": "Complete: Aprendo español ___ vivo en España.",
          "options": [
            "porque",
            "por qué",
            "aunque"
          ]
        },
        "speak": "Explain why you are learning Spanish."
      },
      {
        "name": "Contrasting ideas",
        "grammar": "Pero means but; aunque means although or even if.",
        "words": [
          [
            "Pero",
            "But"
          ],
          [
            "Aunque",
            "Although"
          ],
          [
            "Sin embargo",
            "However"
          ]
        ],
        "example": [
          "Hablo un poco de español, pero no entiendo todo.",
          "I speak a little Spanish, but I do not understand everything."
        ],
        "quiz": {
          "prompt": "Complete: Hablo español, ___ no entiendo todo.",
          "options": [
            "pero",
            "porque",
            "y también"
          ]
        },
        "speak": "Say something you can do but find difficult."
      },
      {
        "name": "Sequencing your day",
        "grammar": "Primero, después and finalmente connect a series of events.",
        "words": [
          [
            "Primero",
            "First"
          ],
          [
            "Después",
            "Afterwards"
          ],
          [
            "Finalmente",
            "Finally"
          ]
        ],
        "example": [
          "Primero desayuno y después camino.",
          "First I have breakfast and then I walk."
        ],
        "quiz": {
          "prompt": "Which word means afterwards?",
          "options": [
            "después",
            "primero",
            "antes"
          ]
        },
        "speak": "Describe three activities in order."
      },
      {
        "name": "Talking about opinions",
        "grammar": "Creo que means I think that; me parece que means it seems to me that.",
        "words": [
          [
            "Creo que",
            "I think that"
          ],
          [
            "Me parece que",
            "It seems to me that"
          ],
          [
            "Estoy de acuerdo",
            "I agree"
          ]
        ],
        "example": [
          "Creo que es una buena idea.",
          "I think it is a good idea."
        ],
        "quiz": {
          "prompt": "Complete: Creo ___ es una buena idea.",
          "options": [
            "que",
            "de",
            "a"
          ]
        },
        "speak": "Give your opinion about a familiar topic."
      },
      {
        "name": "A longer social conversation",
        "grammar": "Use así que to express a result. Por eso means that is why.",
        "words": [
          [
            "Así que",
            "So"
          ],
          [
            "Por eso",
            "That is why"
          ],
          [
            "Todavía",
            "Still / yet"
          ]
        ],
        "example": [
          "Todavía estoy aprendiendo, así que practico todos los días.",
          "I am still learning, so I practise every day."
        ],
        "quiz": {
          "prompt": "Complete: Estoy aprendiendo, ___ practico.",
          "options": [
            "así que",
            "aunque",
            "por qué"
          ]
        },
        "speak": "Speak for 30 seconds about learning Spanish, joining your ideas."
      }
    ]
  },
  {
    "title": "Confidence in everyday conversations",
    "goal": "Handle common situations when you do not know every word.",
    "lessons": [
      {
        "name": "Keeping a conversation going",
        "grammar": "¿Y tú? returns a question informally; ¿y usted? is formal.",
        "words": [
          [
            "¿Y tú?",
            "And you? (informal)"
          ],
          [
            "¿Y usted?",
            "And you? (formal)"
          ],
          [
            "¿Cómo te va?",
            "How is it going?"
          ]
        ],
        "example": [
          "Muy bien, gracias. ¿Y tú?",
          "Very well, thanks. And you?"
        ],
        "quiz": {
          "prompt": "Which phrase is formal?",
          "options": [
            "¿Y usted?",
            "¿Y tú?",
            "¿Qué tal, amigo?"
          ]
        },
        "speak": "Ask someone how they are and return the question."
      },
      {
        "name": "Asking what something means",
        "grammar": "Use qué with an accent in direct questions.",
        "words": [
          [
            "¿Qué significa?",
            "What does it mean?"
          ],
          [
            "La palabra",
            "The word"
          ],
          [
            "La frase",
            "The sentence / phrase"
          ]
        ],
        "example": [
          "¿Qué significa esta palabra?",
          "What does this word mean?"
        ],
        "quiz": {
          "prompt": "Complete: ¿___ significa esta palabra?",
          "options": [
            "Qué",
            "Que",
            "Quién"
          ]
        },
        "speak": "Choose a Spanish word and ask what it means."
      },
      {
        "name": "Finding the right word",
        "grammar": "¿Cómo se dice...? is a useful impersonal question.",
        "words": [
          [
            "¿Cómo se dice...?",
            "How do you say...?"
          ],
          [
            "En español",
            "In Spanish"
          ],
          [
            "En inglés",
            "In English"
          ]
        ],
        "example": [
          "¿Cómo se dice esto en español?",
          "How do you say this in Spanish?"
        ],
        "quiz": {
          "prompt": "Complete: ¿Cómo se ___ esto en español?",
          "options": [
            "dice",
            "digo",
            "dices"
          ]
        },
        "speak": "Point to three objects and ask how to say them in Spanish."
      },
      {
        "name": "Checking understanding",
        "grammar": "Use entiendo or no entiendo. ¿Quieres decir...? checks meaning informally.",
        "words": [
          [
            "Entiendo",
            "I understand"
          ],
          [
            "No estoy seguro",
            "I am not sure (masculine)"
          ],
          [
            "¿Quieres decir...?",
            "Do you mean...?"
          ]
        ],
        "example": [
          "No estoy seguro. ¿Puedes repetir?",
          "I am not sure. Can you repeat?"
        ],
        "quiz": {
          "prompt": "Complete: No ___ seguro (estar, yo).",
          "options": [
            "estoy",
            "soy",
            "está"
          ]
        },
        "speak": "Practise politely admitting when you have not understood."
      },
      {
        "name": "Friendly expressions from Spain",
        "grammar": "Vale and venga are common colloquial expressions in Spain; meaning depends on context.",
        "words": [
          [
            "Vale",
            "OK"
          ],
          [
            "Venga",
            "Come on / OK (context-dependent)"
          ],
          [
            "Genial",
            "Great"
          ]
        ],
        "example": [
          "Vale, quedamos mañana.",
          "OK, we will meet tomorrow."
        ],
        "quiz": {
          "prompt": "Which common expression means OK?",
          "options": [
            "vale",
            "lejos",
            "nunca"
          ]
        },
        "speak": "Practise accepting a suggestion in a friendly way."
      },
      {
        "name": "Speaking without a script",
        "grammar": "Use familiar words and short sentences; ask for repetition rather than stopping.",
        "words": [
          [
            "Un momento",
            "One moment"
          ],
          [
            "Déjame pensar",
            "Let me think (informal)"
          ],
          [
            "Poco a poco",
            "Little by little"
          ]
        ],
        "example": [
          "Un momento, por favor. Déjame pensar.",
          "One moment, please. Let me think."
        ],
        "quiz": {
          "prompt": "Which phrase means little by little?",
          "options": [
            "poco a poco",
            "todo recto",
            "nada más"
          ]
        },
        "speak": "Speak for one minute about your day, using a clarification phrase if needed."
      }
    ]
  },
  {
    "title": "Final challenge: real-life Spanish",
    "goal": "Combine the course material in practical scenarios.",
    "lessons": [
      {
        "name": "Meet someone new",
        "grammar": "Combine ser for origin, vivir for residence and estar for feelings.",
        "words": [
          [
            "Soy de",
            "I am from"
          ],
          [
            "Vivo en",
            "I live in"
          ],
          [
            "Estoy bien",
            "I am well"
          ]
        ],
        "example": [
          "Soy de Inglaterra y vivo en España.",
          "I am from England and live in Spain."
        ],
        "quiz": {
          "prompt": "Complete: Yo ___ en España (vivir).",
          "options": [
            "vivo",
            "vive",
            "vives"
          ]
        },
        "speak": "Introduce yourself, say where you live and ask the other person two questions."
      },
      {
        "name": "A morning out",
        "grammar": "Use prices, quantities and polite requests together.",
        "words": [
          [
            "Un kilo de",
            "A kilo of"
          ],
          [
            "¿Cuánto cuesta?",
            "How much does it cost?"
          ],
          [
            "Con tarjeta",
            "By card"
          ]
        ],
        "example": [
          "Un kilo de manzanas, por favor. ¿Puedo pagar con tarjeta?",
          "A kilo of apples, please. Can I pay by card?"
        ],
        "quiz": {
          "prompt": "Complete: ¿Puedo ___ con tarjeta?",
          "options": [
            "pagar",
            "pago",
            "pagas"
          ]
        },
        "speak": "Imagine a market visit, then order a coffee."
      },
      {
        "name": "A gym and coastal afternoon",
        "grammar": "Combine present habits, immediate needs and future plans.",
        "words": [
          [
            "Hago ejercicio",
            "I exercise"
          ],
          [
            "Necesito descansar",
            "I need to rest"
          ],
          [
            "Voy a caminar",
            "I am going to walk"
          ]
        ],
        "example": [
          "Hago ejercicio suave y después voy a dar un paseo.",
          "I do gentle exercise and afterwards I am going for a walk."
        ],
        "quiz": {
          "prompt": "Complete: Después voy a ___ un paseo.",
          "options": [
            "dar",
            "doy",
            "das"
          ]
        },
        "speak": "Talk about a gym visit and a plan for the afternoon."
      },
      {
        "name": "A useful telephone conversation",
        "grammar": "Use polite requests and time expressions to arrange a meeting or appointment.",
        "words": [
          [
            "Quisiera pedir una cita",
            "I would like to make an appointment"
          ],
          [
            "¿A qué hora?",
            "At what time?"
          ],
          [
            "¿Puede repetir?",
            "Could you repeat? (formal)"
          ]
        ],
        "example": [
          "Quisiera pedir una cita. ¿A qué hora puedo ir?",
          "I would like to make an appointment. What time can I go?"
        ],
        "quiz": {
          "prompt": "Complete: Quisiera ___ una cita.",
          "options": [
            "pedir",
            "pido",
            "pides"
          ]
        },
        "speak": "Role-play arranging a time and checking that you understood."
      },
      {
        "name": "Tell your own story",
        "grammar": "Combine past, present and planned future using connectors.",
        "words": [
          [
            "Ayer fui",
            "Yesterday I went"
          ],
          [
            "Hoy estoy",
            "Today I am"
          ],
          [
            "Mañana voy a",
            "Tomorrow I am going to"
          ]
        ],
        "example": [
          "Ayer fui al mercado, hoy estoy en casa y mañana voy a caminar.",
          "Yesterday I went to the market, today I am at home and tomorrow I am going to walk."
        ],
        "quiz": {
          "prompt": "Complete: Ayer ___ al mercado.",
          "options": [
            "fui",
            "voy",
            "vas"
          ]
        },
        "speak": "Speak for one minute about yesterday, today and tomorrow."
      }
    ]
  }
];
