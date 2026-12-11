import type {Language} from '../lib/routes';
/* The short buying guide (11 December 2026): adapted from the AUBA guide (October 2026, itself drawn from the citizens'
   guides of the Consejo General del Notariado) to about a third of its length, in Soumaya's voice, without the worked
   examples, checklists or financing detail. Chosen by Patricio on 11 Dec: the usual agent's commission (3 to 5% plus VAT,
   paid by the seller) may be stated here as market information, never as Solera's own fee; the ID check (KYC) is a
   legal duty of hers. The page credits notariado.org and never mentions AUBA.
   Tax rates (Balearic ITP bands, AJD 1.5%/2%, new-build VAT 10%, gains tax 19–30% and 19% for non-residents with the
   buyer's 3% withholding): checked by AUBA on 20 Oct 2026; the ITP bands rechecked on 11 Dec 2026.
   Re-check them every January and whenever the Balearic or Spanish budget changes them.
   French: non-breaking space before : ; ? ! and between a number and % or €; narrow space in thousands. */
// An answer is a paragraph, or a list with an optional sentence before and after it.
export type Answer=string|{lead?:string;list:string[];after?:string};
export type QA=[question:string,answer:Answer];
export interface Section{id:string;heading:string;intro:string;items:QA[]}
export interface CostRow{label:string;value?:string;bands?:[string,string][];note?:string}
export interface GuideCopy{
 nav:string;eyebrow:string;heading:string;lead:string;contentsLabel:string;howLink:string;
 sections:Section[];
 costs:{id:string;heading:string;intro:string;checked:string;bandLabel:string;rateLabel:string;buyerHeading:string;buyer:CostRow[];sellerHeading:string;seller:CostRow[]};
 words:{id:string;heading:string;intro:string;terms:[string,string][]};
 credit:string;creditLink:string;disclaimer:string;letterHeading:string;
}
// The answer as plain text, for structured data.
export const answerText=(answer:Answer)=>typeof answer==='string'?answer:[answer.lead,answer.list.join('; ')+'.',answer.after].filter(Boolean).join(' ');

export const guide:Record<Language,GuideCopy>={
 "en": {
  "nav": "Buying guide",
  "eyebrow": "A SHORT GUIDE",
  "heading": "Buying a home in Ibiza, step by step.",
  "lead": "What happens between falling for a house and holding its keys: the lawyer, the deposit, the notary, and what it all costs. I’ve kept it short. For anything it doesn’t answer, just ask me.",
  "contentsLabel": "In this guide",
  "howLink": "Read my short buying guide",
  "sections": [
   {
    "id": "before",
    "heading": "Before you start.",
    "intro": "A few things are best settled early, before any money changes hands.",
    "items": [
     [
      "What should I budget beyond the price?",
      "In Ibiza, plan on roughly 12 to 14% of the price for a resale home: the transfer tax, your lawyer, the notary and the Land Registry. Most homes here fall into the upper tax bands, which is why the figure is higher than elsewhere in Spain. The rates are below, under Costs and taxes."
     ],
     [
      "Do I need my own lawyer?",
      "Yes, I always recommend one. The notary is impartial and acts for neither side. Your lawyer acts only for you: they check the house and its papers (the due diligence), prepare or review the deposit contract, come with you to the notary and file the taxes afterwards. In Ibiza, lawyers usually charge around 1% of the price, plus VAT."
     ],
     [
      "Why do you ask for my ID?",
      {
       "lead": "Spanish law against money laundering obliges me to know my clients, buyers and sellers alike. So before anything is signed, I will ask for:",
       "list": [
        "Your ID",
        "Your occupation or business",
        "If you are buying, where the money comes from: savings, the sale of another home, a business or an inheritance, with documents that show it",
        "If a company is buying or selling, its deeds and who ultimately owns it"
       ],
       "after": "It is routine and stays confidential. The law requires the details to be kept for ten years, and the notary and the bank make similar checks of their own."
      }
     ],
     [
      "Do I need a Spanish tax number and bank account?",
      "Yes, both. If you are not Spanish, you need an NIE, the identification number for foreigners, to sign the deed and pay the taxes; you can request it in Spain or at a Spanish consulate. A Spanish bank account is the simplest way to pay the price, the taxes and, later, the bills. Arrange both early."
     ],
     [
      "How do I know the house is free of debts?",
      "Your lawyer asks the Land Registry for a nota simple: a short summary of who owns the house and of any mortgage or other charge on it. On the day of the signing, the notary checks the Registry again. The seller also shows the latest IBI receipt (the yearly property tax) and, where there is a community of owners, a certificate that its fees are paid."
     ],
     [
      "Can I rent the house to holidaymakers?",
      "Only with a tourist rental licence, and new licences are very limited in Ibiza. If you plan to rent the house while you are away, ask early whether it has one; your lawyer checks that it is valid. Long-term rentals need no such licence."
     ],
     [
      "Is it different for a new house?",
      "A little. You pay VAT instead of the transfer tax (see below), and the developer must provide the ten-year insurance against structural defects and the town hall’s licence to live in the house. Your lawyer checks both."
     ]
    ]
   },
   {
    "id": "offer",
    "heading": "The offer and the deposit.",
    "intro": "Once the price is agreed, it is fixed in a private contract with a deposit, called arras in Spain.",
    "items": [
     [
      "How does an offer work?",
      "You make your offer in writing, with the price, how you will pay and when you would like to sign. I take it to the seller and negotiate on your side. Once it is accepted, your lawyer finishes the checks and the deposit contract is prepared."
     ],
     [
      "How does the deposit work?",
      "You usually pay 10% of the price when the contract is signed, and it is deducted from the price at the notary. With the most common kind of contract, arras penitenciales, either side can still walk away at a known cost: if you withdraw, you lose the deposit; if the seller withdraws, they pay it back twice over. Your lawyer will tell you which kind your contract uses."
     ],
     [
      "What does the contract say?",
      {
       "lead": "",
       "list": [
        "Who is buying and who is selling",
        "The house, and how it is identified",
        "The price, and how it will be paid",
        "The deposit",
        "The latest date to sign at the notary",
        "Who pays which costs"
       ]
      }
     ]
    ]
   },
   {
    "id": "notary",
    "heading": "At the notary.",
    "intro": "The sale is completed by signing the deed, the escritura, before a notary. From then on, the house is yours.",
    "items": [
     [
      "What happens on the day?",
      "The notary reads the deed to both sides and explains it, checks the Land Registry once more, and records how the price is paid: by bank transfer or banker’s cheque, with the deposit already deducted. Once everyone has signed, the keys are yours, and the notary sends the deed to the Land Registry the same day. The buyer usually chooses the notary and pays most of the fees."
     ],
     [
      "Can I sign without travelling?",
      "Yes, with a power of attorney for this purchase. You can sign it before a notary in Spain or, from abroad, at a Spanish consulate or before a local notary, with an apostille and a sworn translation. The person you name, often your lawyer, then signs the deed for you."
     ]
    ]
   },
   {
    "id": "after",
    "heading": "After the keys.",
    "intro": "Most of what is left, your lawyer handles. And if you need a builder, a gardener or a plumber, I’ll introduce you to people I trust.",
    "items": [
     [
      "When is the house registered in my name?",
      "Once the transfer tax is paid, which your lawyer does within a month of the signing, the Land Registry records you as the owner, usually within a few weeks."
     ],
     [
      "What moves into my name?",
      "Electricity, water, gas and internet; the IBI and the rubbish charge with the town hall; and the community fees, if there is a community. Direct debits from a Spanish account are simplest."
     ],
     [
      "What does a home here cost each year?",
      "The IBI and the rubbish charge, community fees where there are any, insurance and upkeep. If you live abroad, you also file a yearly non-resident tax return on the house, even when you don’t rent it out. Your tax adviser will tell you whether wealth tax applies to you."
     ]
    ]
   },
   {
    "id": "selling",
    "heading": "If you are selling.",
    "intro": "Selling follows the same steps, from the other side of the table. I check the papers early, so there are no surprises later.",
    "items": [
     [
      "What do I need before the house goes on sale?",
      {
       "lead": "",
       "list": [
        "The title deed",
        "The energy certificate, required to sell",
        "The latest IBI receipt and, if there is a community, proof that its fees are paid",
        "The town hall’s final de obra for the house and for any major works",
        "The cédula de habitabilidad, which buyers’ lawyers very often ask for",
        "The tourist rental licence, if the house has one"
       ]
      }
     ],
     [
      "What will I receive on the day?",
      "The price, less the deposit you received earlier, and less anything held back at the signing: the 3% if you live abroad, any mortgage to be cancelled and, if agreed, the plusvalía. Your lawyer prepares the figures in advance, so there are no surprises."
     ]
    ]
   }
  ],
  "costs": {
   "id": "costs",
   "heading": "Costs and taxes in Ibiza.",
   "intro": "Taxes on a purchase are set by the Balearic government; taxes on a sale by the Spanish state and the town hall.",
   "checked": "Rates as of December 2026.",
   "bandLabel": "Value",
   "rateLabel": "Rate",
   "buyerHeading": "The buyer pays",
   "buyer": [
    {
     "label": "Transfer tax (ITP), resale homes",
     "bands": [
      [
       "Up to €400,000",
       "8%"
      ],
      [
       "€400,000 to €600,000",
       "9%"
      ],
      [
       "€600,000 to €1,000,000",
       "10%"
      ],
      [
       "€1,000,000 to €2,000,000",
       "12%"
      ],
      [
       "Above €2,000,000",
       "13%"
      ]
     ],
     "note": "Each band is taxed at its own rate, on the price or on the Cadastre’s official value if that is higher. Paid within a month of the signing."
    },
    {
     "label": "New homes, bought from the developer",
     "value": "VAT 10% + stamp duty (AJD) 1.5%, or 2% from €1,000,000"
    },
    {
     "label": "Your lawyer",
     "value": "Around 1% of the price, plus VAT"
    },
    {
     "label": "Notary and Land Registry",
     "value": "Official fees, set by the price"
    }
   ],
   "sellerHeading": "The seller pays",
   "seller": [
    {
     "label": "The estate agent’s commission",
     "value": "Usually 3% to 5% of the price, plus VAT"
    },
    {
     "label": "Tax on the gain, if you live in Spain",
     "value": "19% to 30%, rising with the gain",
     "note": "Declared in the following year’s income tax return. Selling your main home after 65, or reinvesting in a new main home, can be exempt, under conditions."
    },
    {
     "label": "Tax on the gain, if you live abroad",
     "value": "19% of the gain",
     "note": "The buyer holds back 3% of the price at the signing and pays it to the tax office; you then settle the difference with form 210, within about four months."
    },
    {
     "label": "Plusvalía municipal",
     "value": "Set by each town hall",
     "note": "A town hall tax on the rise in value of the land, due within 30 working days of the signing. Not due when there has been no gain."
    }
   ]
  },
  "words": {
   "id": "words",
   "heading": "Words you will hear.",
   "intro": "The Spanish terms of a sale, in plain words.",
   "terms": [
    [
     "Arras",
     "The private contract signed before the deed, with the deposit, the price and a date."
    ],
    [
     "Cédula de habitabilidad",
     "The certificate that a home meets the standards to be lived in."
    ],
    [
     "Escritura",
     "The deed of sale, signed before a notary."
    ],
    [
     "Final de obra",
     "The town hall’s record that building work was finished as licensed."
    ],
    [
     "IBI",
     "The yearly property tax, paid to the town hall."
    ],
    [
     "ITP",
     "The transfer tax paid by the buyer of a resale home."
    ],
    [
     "NIE",
     "The identification number for foreigners in Spain."
    ],
    [
     "Nota simple",
     "The Land Registry’s summary of who owns a house and what charges it carries."
    ],
    [
     "Plusvalía municipal",
     "The town hall’s tax on the rise in value of the land, paid by the seller."
    ]
   ]
  },
  "credit": "This guide draws on the citizens’ guides of Spain’s notaries, at",
  "creditLink": "notariado.org",
  "disclaimer": "General information, not legal or tax advice. Every purchase has its own details: your lawyer and tax adviser confirm the figures for yours.",
  "letterHeading": "A question this guide doesn’t answer?"
 },
 "es": {
  "nav": "Guía de compra",
  "eyebrow": "UNA GUÍA BREVE",
  "heading": "Comprar casa en Ibiza, paso a paso.",
  "lead": "Lo que pasa entre enamorarte de una casa y tener sus llaves: el abogado, las arras, la notaría y lo que cuesta todo. La he escrito breve. Para lo que no responda, pregúntame.",
  "contentsLabel": "En esta guía",
  "howLink": "Lee mi guía breve de compra",
  "sections": [
   {
    "id": "before",
    "heading": "Antes de empezar.",
    "intro": "Hay cosas que conviene dejar claras pronto, antes de que se mueva dinero.",
    "items": [
     [
      "¿Cuánto debo prever además del precio?",
      "En Ibiza, calcula entre un 12 y un 14 % del precio en una casa de segunda mano: el impuesto de transmisiones, tu abogado, la notaría y el Registro de la Propiedad. La mayoría de las casas de aquí caen en los tramos altos del impuesto; por eso la cifra es más alta que en otras partes de España. Los tipos están más abajo, en Gastos e impuestos."
     ],
     [
      "¿Necesito mi propio abogado?",
      "Sí, siempre lo recomiendo. El notario es imparcial y no representa a ninguna de las partes. Tu abogado trabaja solo para ti: revisa la casa y sus papeles (la due diligence), prepara o revisa el contrato de arras, te acompaña a la notaría y presenta los impuestos después. En Ibiza, los abogados suelen cobrar alrededor del 1 % del precio, más IVA."
     ],
     [
      "¿Por qué me pides el documento de identidad?",
      {
       "lead": "La ley española contra el blanqueo de capitales me obliga a conocer a mis clientes, compradores y vendedores. Por eso, antes de firmar nada, te pediré:",
       "list": [
        "Tu documento de identidad",
        "Tu profesión o actividad",
        "Si compras, de dónde viene el dinero: ahorros, la venta de otra casa, un negocio o una herencia, con documentos que lo acrediten",
        "Si compra o vende una sociedad, sus escrituras y quién es su titular real"
       ],
       "after": "Es un trámite habitual y confidencial. La ley exige conservar los datos diez años, y la notaría y el banco hacen sus propias comprobaciones."
      }
     ],
     [
      "¿Necesito un NIE y una cuenta en un banco español?",
      "Sí, las dos cosas. Si no tienes nacionalidad española, necesitas un NIE, el número de identidad de extranjero, para firmar la escritura y pagar los impuestos; se pide en España o en un consulado español. Una cuenta en un banco español es lo más sencillo para pagar el precio, los impuestos y, después, los recibos. Conviene tener ambos pronto."
     ],
     [
      "¿Cómo sé que la casa no tiene deudas?",
      "Tu abogado pide al Registro de la Propiedad una nota simple: un breve resumen de quién es el dueño de la casa y de cualquier hipoteca o carga que tenga. El día de la firma, el notario vuelve a consultar el Registro. El vendedor muestra además el último recibo del IBI (el impuesto anual sobre la casa) y, si hay comunidad de propietarios, un certificado de que las cuotas están pagadas."
     ],
     [
      "¿Puedo alquilar la casa a turistas?",
      "Solo con licencia de alquiler turístico, y en Ibiza las nuevas licencias son muy limitadas. Si piensas alquilarla cuando no estés, pregunta pronto si la tiene; tu abogado comprueba que sea válida. El alquiler de larga duración no necesita esa licencia."
     ],
     [
      "¿Y si la casa es de obra nueva?",
      "Cambian algunas cosas. Pagas IVA en lugar del impuesto de transmisiones (más abajo), y el promotor debe entregar el seguro decenal contra defectos de estructura y la licencia de primera ocupación del ayuntamiento. Tu abogado comprueba ambos."
     ]
    ]
   },
   {
    "id": "offer",
    "heading": "La oferta y las arras.",
    "intro": "Cuando se acuerda el precio, se fija en un contrato privado con una señal: las arras.",
    "items": [
     [
      "¿Cómo funciona una oferta?",
      "Haces tu oferta por escrito, con el precio, cómo pagarás y cuándo te gustaría firmar. Yo la llevo al vendedor y negocio de tu lado. Cuando se acepta, tu abogado termina sus comprobaciones y se prepara el contrato de arras."
     ],
     [
      "¿Cómo funcionan las arras?",
      "Normalmente pagas el 10 % del precio al firmar el contrato, y se descuenta del precio en la notaría. Con las más habituales, las arras penitenciales, cualquiera de las partes puede echarse atrás a un coste conocido: si te retiras tú, pierdes la señal; si se retira el vendedor, te la devuelve por duplicado. Tu abogado te dirá qué tipo de arras usa tu contrato."
     ],
     [
      "¿Qué dice el contrato?",
      {
       "lead": "",
       "list": [
        "Quién compra y quién vende",
        "La casa y cómo se identifica",
        "El precio y cómo se pagará",
        "La señal",
        "La fecha límite para firmar en la notaría",
        "Quién paga cada gasto"
       ]
      }
     ]
    ]
   },
   {
    "id": "notary",
    "heading": "En la notaría.",
    "intro": "La compra se cierra firmando la escritura ante notario. A partir de ahí, la casa es tuya.",
    "items": [
     [
      "¿Qué pasa ese día?",
      "El notario lee y explica la escritura a las dos partes, vuelve a consultar el Registro de la Propiedad y deja constancia de cómo se paga el precio: por transferencia o cheque bancario, con la señal ya descontada. Cuando todos han firmado, las llaves son tuyas, y el notario envía la escritura al Registro ese mismo día. Normalmente elige la notaría el comprador, que paga la mayor parte de los honorarios."
     ],
     [
      "¿Puedo firmar sin viajar?",
      "Sí, con un poder notarial para esta compra. Puedes otorgarlo ante notario en España o, desde el extranjero, en un consulado español o ante un notario local, con apostilla y traducción jurada. La persona que nombres, a menudo tu abogado, firma la escritura por ti."
     ]
    ]
   },
   {
    "id": "after",
    "heading": "Después de las llaves.",
    "intro": "Casi todo lo que queda lo lleva tu abogado. Y si necesitas un constructor, un jardinero o un fontanero, te presento a personas de mi confianza.",
    "items": [
     [
      "¿Cuándo queda la casa a mi nombre?",
      "Una vez pagado el impuesto de transmisiones, que tu abogado presenta en el mes siguiente a la firma, el Registro de la Propiedad te inscribe como titular, normalmente en pocas semanas."
     ],
     [
      "¿Qué pasa a mi nombre?",
      "La luz, el agua, el gas e internet; el IBI y la tasa de basuras en el ayuntamiento, y las cuotas de la comunidad, si la hay. Lo más sencillo es domiciliarlo todo en una cuenta española."
     ],
     [
      "¿Cuánto cuesta cada año tener una casa aquí?",
      "El IBI y la tasa de basuras, las cuotas de comunidad si las hay, el seguro y el mantenimiento. Si vives fuera, también presentas cada año la declaración de no residentes por la casa, aunque no la alquiles. Tu asesor fiscal te dirá si te afecta el impuesto sobre el patrimonio."
     ]
    ]
   },
   {
    "id": "selling",
    "heading": "Si vendes.",
    "intro": "La venta sigue los mismos pasos, desde el otro lado de la mesa. Reviso los papeles pronto, para que no haya sorpresas después.",
    "items": [
     [
      "¿Qué necesito antes de poner la casa a la venta?",
      {
       "lead": "",
       "list": [
        "La escritura de propiedad",
        "El certificado energético, obligatorio para vender",
        "El último recibo del IBI y, si hay comunidad, el certificado de cuotas pagadas",
        "El final de obra del ayuntamiento, de la casa y de cualquier reforma importante",
        "La cédula de habitabilidad, que los abogados de los compradores piden muy a menudo",
        "La licencia de alquiler turístico, si la casa la tiene"
       ]
      }
     ],
     [
      "¿Qué recibo el día de la firma?",
      "El precio, menos la señal que ya cobraste y menos lo que se retenga en la firma: el 3 % si vives fuera, la hipoteca que haya que cancelar y, si se acuerda, la plusvalía. Tu abogado prepara las cifras con antelación, para que no haya sorpresas."
     ]
    ]
   }
  ],
  "costs": {
   "id": "costs",
   "heading": "Gastos e impuestos en Ibiza.",
   "intro": "Los impuestos de la compra los fija el Govern balear; los de la venta, el Estado y el ayuntamiento.",
   "checked": "Tipos vigentes en diciembre de 2026.",
   "bandLabel": "Valor",
   "rateLabel": "Tipo",
   "buyerHeading": "Paga el comprador",
   "buyer": [
    {
     "label": "Impuesto de transmisiones (ITP), segunda mano",
     "bands": [
      [
       "Hasta 400.000 €",
       "8 %"
      ],
      [
       "De 400.000 a 600.000 €",
       "9 %"
      ],
      [
       "De 600.000 a 1.000.000 €",
       "10 %"
      ],
      [
       "De 1.000.000 a 2.000.000 €",
       "12 %"
      ],
      [
       "Más de 2.000.000 €",
       "13 %"
      ]
     ],
     "note": "Cada tramo tributa a su tipo, sobre el precio o sobre el valor de referencia del Catastro si es mayor. Se paga en el mes siguiente a la firma."
    },
    {
     "label": "Obra nueva, comprada al promotor",
     "value": "IVA 10 % + AJD 1,5 %, o 2 % desde 1.000.000 €"
    },
    {
     "label": "Tu abogado",
     "value": "Alrededor del 1 % del precio, más IVA"
    },
    {
     "label": "Notaría y Registro",
     "value": "Aranceles oficiales, según el precio"
    }
   ],
   "sellerHeading": "Paga el vendedor",
   "seller": [
    {
     "label": "La comisión de la agencia",
     "value": "Normalmente del 3 al 5 % del precio, más IVA"
    },
    {
     "label": "Impuesto sobre la ganancia, si vives en España",
     "value": "Del 19 al 30 %, según la ganancia",
     "note": "Se declara en la renta del año siguiente. Vender tu vivienda habitual después de los 65 años, o reinvertir en otra vivienda habitual, puede quedar exento, con condiciones."
    },
    {
     "label": "Impuesto sobre la ganancia, si vives fuera",
     "value": "19 % de la ganancia",
     "note": "El comprador retiene el 3 % del precio en la firma y lo ingresa en Hacienda; después liquidas la diferencia con el modelo 210, en unos cuatro meses."
    },
    {
     "label": "Plusvalía municipal",
     "value": "La fija cada ayuntamiento",
     "note": "Un impuesto municipal sobre la subida de valor del suelo, que se paga en los 30 días hábiles siguientes a la firma. No se paga si no ha habido ganancia."
    }
   ]
  },
  "words": {
   "id": "words",
   "heading": "Palabras que oirás.",
   "intro": "Los términos de una compraventa, en palabras sencillas.",
   "terms": [
    [
     "Arras",
     "El contrato privado que se firma antes de la escritura, con la señal, el precio y una fecha."
    ],
    [
     "Cédula de habitabilidad",
     "El certificado de que una casa reúne las condiciones para vivir en ella."
    ],
    [
     "Escritura",
     "El documento de compraventa, firmado ante notario."
    ],
    [
     "Final de obra",
     "El certificado del ayuntamiento de que la obra se terminó según la licencia."
    ],
    [
     "IBI",
     "El impuesto anual sobre la casa, que se paga al ayuntamiento."
    ],
    [
     "ITP",
     "El impuesto de transmisiones que paga quien compra una casa de segunda mano."
    ],
    [
     "NIE",
     "El número de identidad de extranjero en España."
    ],
    [
     "Nota simple",
     "El resumen del Registro de la Propiedad: quién es el dueño de una casa y qué cargas tiene."
    ],
    [
     "Plusvalía municipal",
     "El impuesto municipal sobre la subida de valor del suelo, que paga el vendedor."
    ]
   ]
  },
  "credit": "Esta guía se basa en las guías para ciudadanos de los notarios de España, en",
  "creditLink": "notariado.org",
  "disclaimer": "Información general, no asesoramiento legal ni fiscal. Cada compra tiene sus detalles: tu abogado y tu asesor fiscal confirman las cifras de la tuya.",
  "letterHeading": "¿Una pregunta que esta guía no responde?"
 },
 "fr": {
  "nav": "Guide d’achat",
  "eyebrow": "UN PETIT GUIDE",
  "heading": "Acheter une maison à Ibiza, étape par étape.",
  "lead": "Ce qui se passe entre le coup de cœur pour une maison et la remise des clés : l’avocat, les arrhes, le notaire et ce que tout cela coûte. J’ai voulu ce guide court. Pour tout ce qu’il ne dit pas, demandez-moi.",
  "contentsLabel": "Dans ce guide",
  "howLink": "Lire mon petit guide d’achat",
  "sections": [
   {
    "id": "before",
    "heading": "Avant de commencer.",
    "intro": "Certaines questions se règlent mieux tôt, avant que l’argent ne circule.",
    "items": [
     [
      "Quel budget prévoir en plus du prix ?",
      "À Ibiza, comptez environ 12 à 14 % du prix pour une maison ancienne : l’impôt de mutation, votre avocat, le notaire et le registre foncier. La plupart des maisons ici relèvent des tranches hautes de l’impôt, d’où un chiffre plus élevé qu’ailleurs en Espagne. Les taux figurent plus bas, dans Frais et impôts."
     ],
     [
      "Ai-je besoin de mon propre avocat ?",
      "Oui, je le recommande toujours. En Espagne, le notaire est impartial et ne représente aucune des parties. Votre avocat ne travaille que pour vous : il vérifie la maison et ses papiers (la due diligence), prépare ou relit le contrat d’arrhes, vous accompagne chez le notaire et déclare les impôts ensuite. À Ibiza, les avocats prennent en général environ 1 % du prix, plus la TVA."
     ],
     [
      "Pourquoi me demandez-vous une pièce d’identité ?",
      {
       "lead": "La loi espagnole contre le blanchiment d’argent m’oblige à connaître mes clients, acheteurs comme vendeurs. Avant toute signature, je vous demanderai donc :",
       "list": [
        "Votre pièce d’identité",
        "Votre profession ou activité",
        "Si vous achetez, l’origine des fonds : épargne, vente d’une autre maison, entreprise ou héritage, avec les documents qui le montrent",
        "Si une société achète ou vend, ses statuts et son bénéficiaire effectif"
       ],
       "after": "C’est une démarche habituelle et confidentielle. La loi impose de conserver ces informations dix ans, et le notaire comme la banque font leurs propres vérifications."
      }
     ],
     [
      "Ai-je besoin d’un NIE et d’un compte dans une banque espagnole ?",
      "Oui, des deux. Si vous n’avez pas la nationalité espagnole, il vous faut un NIE, le numéro d’identification des étrangers, pour signer l’acte et payer les impôts ; il se demande en Espagne ou dans un consulat espagnol. Un compte dans une banque espagnole est le plus simple pour payer le prix, les impôts, puis les factures. Mieux vaut s’en occuper tôt."
     ],
     [
      "Comment savoir si la maison n’a pas de dettes ?",
      "Votre avocat demande au registre foncier une nota simple : un court résumé qui indique à qui appartient la maison et toute hypothèque ou charge qui la grève. Le jour de la signature, le notaire consulte à nouveau le registre. Le vendeur présente aussi le dernier avis d’IBI (la taxe foncière annuelle) et, s’il y a une copropriété, une attestation que les charges sont payées."
     ],
     [
      "Puis-je louer la maison aux vacanciers ?",
      "Seulement avec une licence de location touristique, et les nouvelles licences sont très rares à Ibiza. Si vous comptez louer la maison en votre absence, demandez tôt si elle en a une ; votre avocat vérifie qu’elle est valable. La location longue durée n’en demande pas."
     ],
     [
      "Et pour une maison neuve ?",
      "Quelques points changent. Vous payez la TVA au lieu de l’impôt de mutation (voir plus bas), et le promoteur doit fournir l’assurance décennale contre les défauts de structure et le permis d’habiter de la mairie. Votre avocat vérifie les deux."
     ]
    ]
   },
   {
    "id": "offer",
    "heading": "L’offre et les arrhes.",
    "intro": "Une fois le prix convenu, il est fixé dans un contrat privé accompagné d’un versement : les arras.",
    "items": [
     [
      "Comment se passe une offre ?",
      "Vous faites votre offre par écrit, avec le prix, le mode de paiement et la date de signature souhaitée. Je la présente au vendeur et je négocie pour vous. Une fois l’offre acceptée, votre avocat termine ses vérifications et le contrat d’arrhes est préparé."
     ],
     [
      "Comment fonctionnent les arrhes ?",
      "Vous versez en général 10 % du prix à la signature du contrat, déduits du prix chez le notaire. Avec la formule la plus courante, les arras penitenciales, chacun peut encore se retirer à un coût connu : si vous renoncez, vous perdez les arrhes ; si le vendeur renonce, il vous les rend au double. Votre avocat vous dira quelle formule prévoit votre contrat."
     ],
     [
      "Que dit le contrat ?",
      {
       "lead": "",
       "list": [
        "Qui achète et qui vend",
        "La maison, et la façon de l’identifier",
        "Le prix, et son mode de paiement",
        "Les arrhes",
        "La date limite de signature chez le notaire",
        "Qui paie quels frais"
       ]
      }
     ]
    ]
   },
   {
    "id": "notary",
    "heading": "Chez le notaire.",
    "intro": "La vente se conclut par la signature de l’acte, l’escritura, devant notaire. La maison est alors à vous.",
    "items": [
     [
      "Que se passe-t-il ce jour-là ?",
      "Le notaire lit et explique l’acte aux deux parties, consulte une dernière fois le registre foncier et consigne le paiement du prix : par virement ou chèque de banque, arrhes déduites. Une fois que tout le monde a signé, les clés sont à vous, et le notaire transmet l’acte au registre le jour même. C’est en général l’acheteur qui choisit le notaire et qui paie l’essentiel de ses honoraires."
     ],
     [
      "Puis-je signer sans me déplacer ?",
      "Oui, avec une procuration pour cet achat. Vous pouvez la signer devant un notaire en Espagne ou, depuis l’étranger, dans un consulat espagnol ou devant un notaire local, avec apostille et traduction assermentée. La personne que vous désignez, souvent votre avocat, signe ensuite l’acte pour vous."
     ]
    ]
   },
   {
    "id": "after",
    "heading": "Après la remise des clés.",
    "intro": "Votre avocat s’occupe de presque tout ce qui reste. Et s’il vous faut un maçon, un jardinier ou un plombier, je vous présente des personnes de confiance.",
    "items": [
     [
      "Quand la maison est-elle à mon nom ?",
      "Une fois l’impôt de mutation payé, ce que votre avocat fait dans le mois qui suit la signature, le registre foncier vous inscrit comme titulaire, en général en quelques semaines."
     ],
     [
      "Qu’est-ce qui passe à mon nom ?",
      "L’électricité, l’eau, le gaz et internet ; l’IBI et la taxe sur les ordures auprès de la mairie ; et les charges de copropriété, s’il y en a. Le plus simple est de tout régler par prélèvement sur un compte espagnol."
     ],
     [
      "Combien coûte une maison ici chaque année ?",
      "L’IBI et la taxe sur les ordures, les charges de copropriété s’il y en a, l’assurance et l’entretien. Si vous résidez à l’étranger, vous déposez aussi chaque année une déclaration de non-résident pour la maison, même si vous ne la louez pas. Votre conseiller fiscal vous dira si l’impôt sur la fortune vous concerne."
     ]
    ]
   },
   {
    "id": "selling",
    "heading": "Si vous vendez.",
    "intro": "La vente suit les mêmes étapes, de l’autre côté de la table. Je vérifie les papiers tôt, pour éviter les surprises plus tard.",
    "items": [
     [
      "De quoi ai-je besoin avant de mettre la maison en vente ?",
      {
       "lead": "",
       "list": [
        "Le titre de propriété",
        "Le certificat énergétique, obligatoire pour vendre",
        "Le dernier avis d’IBI et, s’il y a une copropriété, l’attestation de charges payées",
        "Le final de obra de la mairie, pour la maison et pour tous gros travaux",
        "La cédula de habitabilidad, que les avocats des acheteurs demandent très souvent",
        "La licence de location touristique, si la maison en a une"
       ]
      }
     ],
     [
      "Que vais-je recevoir le jour de la signature ?",
      "Le prix, moins les arrhes déjà reçues et moins ce qui est retenu à la signature : les 3 % si vous résidez à l’étranger, l’hypothèque à solder et, si c’est convenu, la plusvalía. Votre avocat prépare les chiffres à l’avance, pour éviter toute surprise."
     ]
    ]
   }
  ],
  "costs": {
   "id": "costs",
   "heading": "Frais et impôts à Ibiza.",
   "intro": "Les impôts sur l’achat sont fixés par le gouvernement des Baléares ; ceux sur la vente, par l’État espagnol et la mairie.",
   "checked": "Taux en vigueur en décembre 2026.",
   "bandLabel": "Valeur",
   "rateLabel": "Taux",
   "buyerHeading": "L’acheteur paie",
   "buyer": [
    {
     "label": "Impôt de mutation (ITP), maisons anciennes",
     "bands": [
      [
       "Jusqu’à 400 000 €",
       "8 %"
      ],
      [
       "De 400 000 à 600 000 €",
       "9 %"
      ],
      [
       "De 600 000 à 1 000 000 €",
       "10 %"
      ],
      [
       "De 1 000 000 à 2 000 000 €",
       "12 %"
      ],
      [
       "Au-delà de 2 000 000 €",
       "13 %"
      ]
     ],
     "note": "Chaque tranche est taxée à son propre taux, sur le prix ou sur la valeur de référence du cadastre si elle est plus élevée. À payer dans le mois qui suit la signature."
    },
    {
     "label": "Maisons neuves, achetées au promoteur",
     "value": "TVA 10 % + droit de timbre (AJD) 1,5 %, ou 2 % dès 1 000 000 €"
    },
    {
     "label": "Votre avocat",
     "value": "Environ 1 % du prix, plus la TVA"
    },
    {
     "label": "Notaire et registre foncier",
     "value": "Barèmes officiels, selon le prix"
    }
   ],
   "sellerHeading": "Le vendeur paie",
   "seller": [
    {
     "label": "La commission de l’agence",
     "value": "En général de 3 à 5 % du prix, plus la TVA"
    },
    {
     "label": "Impôt sur la plus-value, si vous résidez en Espagne",
     "value": "De 19 à 30 %, selon la plus-value",
     "note": "Déclarée avec l’impôt sur le revenu de l’année suivante. La vente de sa résidence principale après 65 ans, ou un réinvestissement dans une nouvelle résidence principale, peut en être exonéré, sous conditions."
    },
    {
     "label": "Impôt sur la plus-value, si vous résidez à l’étranger",
     "value": "19 % de la plus-value",
     "note": "L’acheteur retient 3 % du prix à la signature et les verse au fisc ; vous réglez ensuite la différence avec le formulaire 210, dans les quatre mois environ."
    },
    {
     "label": "Plusvalía municipal",
     "value": "Fixée par chaque mairie",
     "note": "Une taxe municipale sur la hausse de valeur du terrain, due dans les 30 jours ouvrables qui suivent la signature. Elle n’est pas due s’il n’y a pas eu de plus-value."
    }
   ]
  },
  "words": {
   "id": "words",
   "heading": "Les mots que vous entendrez.",
   "intro": "Les termes espagnols d’une vente, en mots simples.",
   "terms": [
    [
     "Arras",
     "Le contrat privé signé avant l’acte, avec les arrhes, le prix et une date."
    ],
    [
     "Cédula de habitabilidad",
     "Le certificat attestant qu’une maison peut être habitée."
    ],
    [
     "Escritura",
     "L’acte de vente, signé devant notaire."
    ],
    [
     "Final de obra",
     "L’attestation de la mairie que les travaux ont été achevés conformément au permis."
    ],
    [
     "IBI",
     "La taxe foncière annuelle, payée à la mairie."
    ],
    [
     "ITP",
     "L’impôt de mutation payé par l’acheteur d’une maison ancienne."
    ],
    [
     "NIE",
     "Le numéro d’identification des étrangers en Espagne."
    ],
    [
     "Nota simple",
     "Le résumé du registre foncier : à qui appartient une maison et quelles charges la grèvent."
    ],
    [
     "Plusvalía municipal",
     "La taxe municipale sur la hausse de valeur du terrain, payée par le vendeur."
    ]
   ]
  },
  "credit": "Ce guide s’appuie sur les guides pratiques des notaires d’Espagne, sur",
  "creditLink": "notariado.org",
  "disclaimer": "Informations générales, et non un conseil juridique ou fiscal. Chaque achat a ses particularités : votre avocat et votre conseiller fiscal confirment les chiffres pour le vôtre.",
  "letterHeading": "Une question à laquelle ce guide ne répond pas ?"
 }
};
