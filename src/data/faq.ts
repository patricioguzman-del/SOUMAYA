import type {Language} from '../lib/routes';import type {Section} from './guide';
/* Questions about working with Soumaya (11 December 2026): its own page, linked from the footer and How I work.
   Only facts she has confirmed (CLAUDE.md) and lines already approved elsewhere on the site. No fees. */
export interface FaqCopy{nav:string;eyebrow:string;heading:string;lead:string;howLink:string;sections:Section[];letterHeading:string}

export const faq:Record<Language,FaqCopy>={
 "en": {
  "nav": "Questions",
  "eyebrow": "QUESTIONS",
  "heading": "Questions about working with me.",
  "lead": "What people usually ask me before we start. If yours isn’t here, just write: I reply within two hours.",
  "howLink": "Questions about working with me",
  "sections": [
   {
    "id": "working",
    "heading": "Working with me.",
    "intro": "",
    "items": [
     [
      "How quickly will you reply?",
      "Within two hours, by WhatsApp, email or phone, whichever suits you. And it will be me, not an assistant or an automatic email."
     ],
     [
      "Will I always deal with you?",
      "Yes. Solera is me. I stay your one point of contact, from the first message to the keys."
     ],
     [
      "How many clients do you take on?",
      "Only a handful of searches at a time. It’s the only way I know to do this well."
     ],
     [
      "Which languages do you speak?",
      "French, English, Spanish and Arabic. You’ll understand everything, and so will your family."
     ],
     [
      "Why do you ask for my ID?",
      "Spanish law against money laundering obliges me to know my clients, so it is the first thing I ask for, before anything is signed. It stays confidential. My buying guide explains what else the law asks for."
     ],
     [
      "Will you keep my search private?",
      "Yes. I handle every conversation, search and sale in confidence, and share nothing without your agreement."
     ]
    ]
   },
   {
    "id": "buying",
    "heading": "Buying.",
    "intro": "",
    "items": [
     [
      "How does a search start?",
      "With a conversation, in Ibiza or by phone or video call, wherever you are. Then we go over every detail together until it is exactly right. Only then do I start looking."
     ],
     [
      "Do you only show the homes on your website?",
      "No. Some owners sell quietly, and because people know me, I hear about them: some are ready to sell, others are only thinking about it. Tell me what you’re looking for, even if you don’t see it here."
     ],
     [
      "Will you come to the viewings?",
      "Yes. I take you to every viewing, and I tell you what I would tell a friend, including when a house is not right for you."
     ],
     [
      "Are you a lawyer?",
      "I studied law, but I’m not your lawyer. I always recommend having your own, who acts only for you. I read every document with you, so you never sign anything you don’t understand."
     ],
     [
      "Will you help once I have the keys?",
      "Yes, I don’t disappear. Builders, gardeners, plumbers: I’ll introduce you to people I trust."
     ]
    ]
   },
   {
    "id": "selling-renting",
    "heading": "Selling, and holiday rentals.",
    "intro": "",
    "items": [
     [
      "Can I sell without my home appearing online?",
      "Yes. Your home can be shown only to buyers I select, without appearing on this website or anywhere else."
     ],
     [
      "How will I know how the sale is going?",
      "I keep you informed at every step, from the first visit to the notary."
     ],
     [
      "Do you have villas to rent?",
      "Not a list of my own. I find the villa for you: tell me your dates and what matters to you, and I’ll come back with three or four, each checked in person and with a tourist licence."
     ],
     [
      "And if something goes wrong during my stay?",
      "Call me. If something breaks, I help you sort it out."
     ],
     [
      "I’m coming on holiday. Could I buy later?",
      "Many of my buyers first came for a holiday, and many of my rental clients fall in love with the island. Whenever you’re ready, we simply start talking."
     ]
    ]
   }
  ],
  "letterHeading": "Another question?"
 },
 "es": {
  "nav": "Preguntas",
  "eyebrow": "PREGUNTAS",
  "heading": "Preguntas sobre cómo trabajo.",
  "lead": "Lo que suelen preguntarme antes de empezar. Si tu pregunta no está aquí, escríbeme: te respondo en menos de dos horas.",
  "howLink": "Preguntas sobre cómo trabajo",
  "sections": [
   {
    "id": "working",
    "heading": "Trabajar conmigo.",
    "intro": "",
    "items": [
     [
      "¿Cuánto tardas en responder?",
      "Menos de dos horas, por WhatsApp, correo o teléfono, como prefieras. Y te respondo yo, sin asistentes ni correos automáticos."
     ],
     [
      "¿Trataré siempre contigo?",
      "Sí. Solera soy yo. Soy tu única interlocutora, del primer mensaje a las llaves."
     ],
     [
      "¿Con cuántos clientes trabajas?",
      "Solo acepto unas pocas búsquedas a la vez. Es la única forma que conozco de hacerlo bien."
     ],
     [
      "¿Qué idiomas hablas?",
      "Francés, inglés, español y árabe. Lo entenderás todo, y tu familia también."
     ],
     [
      "¿Por qué me pides el documento de identidad?",
      "La ley española contra el blanqueo de capitales me obliga a conocer a mis clientes, así que es lo primero que te pido, antes de firmar nada. Es confidencial. En mi guía de compra explico qué más pide la ley."
     ],
     [
      "¿Será discreta mi búsqueda?",
      "Sí. Gestiono cada conversación, búsqueda y venta con confidencialidad, y no comparto nada sin tu consentimiento."
     ]
    ]
   },
   {
    "id": "buying",
    "heading": "Comprar.",
    "intro": "",
    "items": [
     [
      "¿Cómo empieza una búsqueda?",
      "Con una conversación, en Ibiza o por teléfono o videollamada, estés donde estés. Después repasamos juntos cada detalle hasta que esté exactamente como lo quieres. Solo entonces empiezo a buscar."
     ],
     [
      "¿Solo enseñas las casas de tu web?",
      "No. Algunos propietarios venden con discreción y, como la gente me conoce, me entero: unos ya quieren vender y otros solo se lo están pensando. Cuéntame lo que buscas, aunque no lo veas aquí."
     ],
     [
      "¿Vienes a las visitas?",
      "Sí. Te acompaño a cada visita y te digo lo que le diría a un amigo, también cuando una casa no es para ti."
     ],
     [
      "¿Eres abogada?",
      "Estudié Derecho, pero no soy tu abogada. Siempre te recomiendo tener tu propio abogado, que trabaje solo para ti. Leo contigo cada documento, para que nunca firmes nada que no entiendas."
     ],
     [
      "¿Me ayudas cuando ya tengo las llaves?",
      "Sí, no desaparezco. Constructores, jardineros, fontaneros: te presento a personas de mi confianza."
     ]
    ]
   },
   {
    "id": "selling-renting",
    "heading": "Vender, y alquiler vacacional.",
    "intro": "",
    "items": [
     [
      "¿Puedo vender sin que mi casa aparezca en internet?",
      "Sí. Tu casa puede enseñarse solo a compradores que yo seleccione, sin aparecer en esta web ni en ningún otro sitio."
     ],
     [
      "¿Cómo sabré cómo va la venta?",
      "Te mantengo al tanto en cada paso, de la primera visita al notario."
     ],
     [
      "¿Tienes villas en alquiler?",
      "No tengo una lista propia. Busco la villa para ti: dime tus fechas y lo que te importa, y te propongo tres o cuatro, cada una revisada en persona y con licencia turística."
     ],
     [
      "¿Y si algo falla durante mi estancia?",
      "Llámame. Si algo se estropea, te ayudo a resolverlo."
     ],
     [
      "Vengo de vacaciones. ¿Podría comprar más adelante?",
      "Muchos de mis compradores vinieron primero de vacaciones, y muchos de mis clientes de alquiler se enamoran de la isla. Cuando quieras, empezamos a hablar."
     ]
    ]
   }
  ],
  "letterHeading": "¿Otra pregunta?"
 },
 "fr": {
  "nav": "Questions",
  "eyebrow": "QUESTIONS",
  "heading": "Vos questions sur ma façon de travailler.",
  "lead": "Ce qu’on me demande le plus souvent avant de commencer. Si votre question n’y est pas, écrivez-moi : je réponds en moins de deux heures.",
  "howLink": "Vos questions sur ma façon de travailler",
  "sections": [
   {
    "id": "working",
    "heading": "Travailler avec moi.",
    "intro": "",
    "items": [
     [
      "En combien de temps répondez-vous ?",
      "En moins de deux heures, par WhatsApp, e-mail ou téléphone, comme vous le préférez. Et c’est moi qui réponds : ni assistant, ni e-mail automatique."
     ],
     [
      "Aurai-je toujours affaire à vous ?",
      "Oui. Solera, c’est moi. Je reste votre seule interlocutrice, du premier message à la remise des clés."
     ],
     [
      "Avec combien de clients travaillez-vous ?",
      "Je ne mène que quelques recherches à la fois. C’est la seule façon que je connaisse de bien faire ce métier."
     ],
     [
      "Quelles langues parlez-vous ?",
      "Le français, l’anglais, l’espagnol et l’arabe. Vous comprendrez tout, et votre famille aussi."
     ],
     [
      "Pourquoi me demandez-vous une pièce d’identité ?",
      "La loi espagnole contre le blanchiment d’argent m’oblige à connaître mes clients ; c’est donc la première chose que je vous demande, avant toute signature. Elle reste confidentielle. Mon guide d’achat explique ce que la loi demande d’autre."
     ],
     [
      "Ma recherche restera-t-elle discrète ?",
      "Oui. Je traite chaque conversation, recherche et vente en toute confidentialité, et je ne partage rien sans votre accord."
     ]
    ]
   },
   {
    "id": "buying",
    "heading": "Acheter.",
    "intro": "",
    "items": [
     [
      "Comment commence une recherche ?",
      "Par une conversation, à Ibiza ou par téléphone ou en visio, où que vous soyez. Ensuite, nous passons chaque détail en revue ensemble, jusqu’à ce que tout soit juste. Alors seulement, je commence à chercher."
     ],
     [
      "Montrez-vous seulement les maisons de votre site ?",
      "Non. Certains propriétaires vendent discrètement et, comme on me connaît, j’en entends parler : certains sont prêts à vendre, d’autres y réfléchissent seulement. Dites-moi ce que vous cherchez, même si vous ne le voyez pas ici."
     ],
     [
      "Venez-vous aux visites ?",
      "Oui. Je vous accompagne à chaque visite, et je vous dis ce que je dirais à un ami, y compris quand une maison n’est pas faite pour vous."
     ],
     [
      "Êtes-vous avocate ?",
      "J’ai fait des études de droit, mais je ne suis pas votre avocate. Je vous recommande toujours d’avoir votre propre avocat, qui ne travaille que pour vous. Je lis chaque document avec vous, pour que vous ne signiez jamais rien que vous ne compreniez pas."
     ],
     [
      "M’aidez-vous une fois les clés en main ?",
      "Oui, je ne disparais pas. Maçons, jardiniers, plombiers : je vous présente des personnes de confiance."
     ]
    ]
   },
   {
    "id": "selling-renting",
    "heading": "Vendre, et louer pour les vacances.",
    "intro": "",
    "items": [
     [
      "Puis-je vendre sans que ma maison apparaisse en ligne ?",
      "Oui. Votre maison peut être montrée uniquement à des acheteurs que je choisis, sans apparaître sur ce site ni ailleurs."
     ],
     [
      "Comment saurai-je où en est la vente ?",
      "Je vous tiens au courant à chaque étape, de la première visite jusqu’au notaire."
     ],
     [
      "Avez-vous des villas à louer ?",
      "Pas de liste à moi. Je trouve la villa pour vous : donnez-moi vos dates et ce qui compte pour vous, et je vous en propose trois ou quatre, chacune vérifiée en personne et avec licence touristique."
     ],
     [
      "Et si quelque chose ne va pas pendant mon séjour ?",
      "Appelez-moi. Si quelque chose ne marche pas, je vous aide à régler le problème."
     ],
     [
      "Je viens en vacances. Pourrais-je acheter plus tard ?",
      "Beaucoup de mes acheteurs sont d’abord venus en vacances, et beaucoup de mes clients en location tombent amoureux de l’île. Le moment venu, nous commencerons simplement à en parler."
     ]
    ]
   }
  ],
  "letterHeading": "Une autre question ?"
 }
};
