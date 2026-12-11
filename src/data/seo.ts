// What Google shows: each page's title (the site adds " | Solera") and its description.
// Written for the words people search for (real estate, villas for sale, inmobiliaria, immobilier),
// in her calm tone. The text visitors read on the pages is in ui.ts and is not changed by this file.
// French: a non-breaking space ( ) before every colon. Chosen 2 Dec 2026.
import type {Language} from '../lib/routes';
import {priceOf,number} from '../lib/format';
import type {Listing} from '../lib/listings';

type Entry={title:string;description:string};
export type SeoPage='home'|'properties'|'how'|'rentals'|'about'|'contact'|'guide'|'faq';

export const seo:Record<Language,Record<SeoPage,Entry>>={
 en:{
  home:{title:'Luxury real estate in Ibiza: villas for sale & rent',description:'Your personal real estate advisor in Ibiza: villas and homes for sale, selling your home and holiday villa rentals, from the first conversation to the keys.'},
  properties:{title:'Luxury villas and homes for sale in Ibiza',description:'Villas, fincas and homes for sale across Ibiza, selected by Soumaya, your personal real estate advisor on the island.'},
  how:{title:'Buying or selling a home in Ibiza: how I work',description:'How I work with buyers and sellers in Ibiza, personally, from the first conversation to the notary.'},
  rentals:{title:'Holiday villa rentals in Ibiza, chosen for you',description:'Holiday villa rentals in Ibiza: tell me your dates and I’ll find the villa, checked in person and with a tourist licence.'},
  about:{title:'Soumaya, real estate advisor in Ibiza',description:'Soumaya, independent real estate advisor in Ibiza: a personal, discreet approach to buying, selling and renting homes on the island.'},
  contact:{title:'Contact Soumaya, real estate advisor in Ibiza',description:'Buying, selling or renting a home in Ibiza? Write, call or send a WhatsApp. I reply within two hours.'},
  guide:{title:'Buying a home in Ibiza: a short guide',description:'How buying a home in Ibiza works: your lawyer, the deposit, the notary, and the taxes and costs each side pays, with current Balearic rates.'},
  faq:{title:'Questions about working with Soumaya in Ibiza',description:'How Soumaya works with buyers, sellers and holiday renters in Ibiza: a reply within two hours, a few clients at a time, every viewing in person.'}
 },
 es:{
  home:{title:'Inmobiliaria de lujo en Ibiza: villas en venta',description:'Tu asesora inmobiliaria personal en Ibiza: villas y casas en venta, la venta de tu casa y villas vacacionales, de la primera conversación a las llaves.'},
  properties:{title:'Villas de lujo y casas en venta en Ibiza',description:'Villas, fincas y casas en venta en toda Ibiza, seleccionadas por Soumaya, tu asesora inmobiliaria personal en la isla.'},
  how:{title:'Comprar o vender casa en Ibiza: cómo trabajo',description:'Cómo trabajo con compradores y vendedores en Ibiza, de forma personal, desde la primera conversación hasta el notario.'},
  rentals:{title:'Alquiler de villas vacacionales en Ibiza',description:'Alquiler de villas vacacionales en Ibiza: dime tus fechas y encontraré la villa, revisada en persona y con licencia turística.'},
  about:{title:'Soumaya, asesora inmobiliaria en Ibiza',description:'Soumaya, asesora inmobiliaria independiente en Ibiza: un enfoque personal y discreto para comprar, vender y alquilar casas en la isla.'},
  contact:{title:'Contacto con Soumaya, asesora inmobiliaria en Ibiza',description:'¿Comprar, vender o alquilar una casa en Ibiza? Escríbeme, llámame o mándame un WhatsApp. Respondo en menos de dos horas.'},
  guide:{title:'Comprar casa en Ibiza: guía breve',description:'Cómo se compra una casa en Ibiza: tu abogado, las arras, la notaría y los impuestos y gastos de cada parte, con los tipos vigentes en Baleares.'},
  faq:{title:'Preguntas sobre cómo trabaja Soumaya en Ibiza',description:'Cómo trabaja Soumaya con compradores, vendedores y quien alquila una villa en Ibiza: respuesta en menos de dos horas y pocos clientes a la vez.'}
 },
 fr:{
  home:{title:'Immobilier de luxe à Ibiza : villas à vendre',description:'Votre conseillère immobilière personnelle à Ibiza : villas et maisons à vendre, vente de votre maison et villas de vacances, jusqu’à la remise des clés.'},
  properties:{title:'Villas de luxe et maisons à vendre à Ibiza',description:'Villas, fincas et maisons à vendre sur toute l’île d’Ibiza, sélectionnées par Soumaya, votre conseillère immobilière personnelle.'},
  how:{title:'Acheter ou vendre une maison à Ibiza : ma méthode',description:'Comment je travaille avec acheteurs et vendeurs à Ibiza, personnellement, de la première conversation jusqu’au notaire.'},
  rentals:{title:'Location de villas de vacances à Ibiza',description:'Location de villas de vacances à Ibiza : donnez-moi vos dates, je trouverai la villa, vérifiée en personne et avec licence touristique.'},
  about:{title:'Soumaya, conseillère immobilière à Ibiza',description:'Soumaya, conseillère immobilière indépendante à Ibiza : une approche personnelle et discrète pour acheter, vendre et louer une maison sur l’île.'},
  contact:{title:'Contacter Soumaya, conseillère immobilière à Ibiza',description:'Acheter, vendre ou louer une maison à Ibiza ? Écrivez-moi, appelez-moi ou envoyez-moi un WhatsApp. Je réponds en moins de deux heures.'},
  guide:{title:'Acheter une maison à Ibiza : petit guide',description:'Comment se passe un achat à Ibiza : votre avocat, les arrhes, le notaire, et les frais et impôts de chacun, avec les taux en vigueur aux Baléares.'},
  faq:{title:'Vos questions sur la façon de travailler de Soumaya',description:'Comment Soumaya accompagne acheteurs, vendeurs et vacanciers à Ibiza : une réponse en moins de deux heures, peu de clients à la fois, chaque visite en personne.'}
 }
};

// A home's place, from its location ("Near Sant Rafel · Ibiza" → near, "Sant Rafel"). English is the source,
// so French works even before a home has its French text.
function placeOf(listing:Listing){
 const raw=listing.en.location.split('·')[0].trim();
 const near=/^near /i.test(raw);
 return {near,place:raw.replace(/^near /i,'')};
}

// Title: "Can Sur · For sale in Santa Eulalia, Ibiza".
// Plots keep their English names on the page, but Spanish and French titles say Parcela / Terrain (8 Dec 2026),
// and a name that already holds the place is not followed by it again.
export function homeTitle(listing:Listing,lang:Language){
 const {near,place}=placeOf(listing);
 const name=lang==='es'?listing.es.name.replace(/^Plot with project in /,'Parcela con proyecto en ').replace(/^Plot /,'Parcela ')
  :lang==='fr'?listing.fr.name.replace(/^Plot with project in /,'Terrain avec projet à ').replace(/^Plot /,'Terrain ')
  :listing.en.name;
 const named=name.endsWith(place);
 const where={
  en:named?'For sale in Ibiza':`For sale ${near?'near':'in'} ${place}, Ibiza`,
  es:named?'En venta en Ibiza':`En venta ${near?'cerca de':'en'} ${place}, Ibiza`,
  fr:named?'À vendre à Ibiza':`À vendre ${near?'près de':'à'} ${place}, Ibiza`
 }[lang];
 // Google cuts titles past about 60 characters, " | Solera" included (10 Dec 2026): a long one first drops ", Ibiza",
 // and if it is still too long it says only that the home is for sale in Ibiza.
 const fits=(title:string)=>title.length+' | Solera'.length<=60;
 const shorter=where.replace(/, Ibiza$/,'');
 const island={en:'For sale in Ibiza',es:'En venta en Ibiza',fr:'À vendre à Ibiza'}[lang];
 return [`${name} · ${where}`,`${name} · ${shorter}`].find(fits)??`${name} · ${island}`;
}

// Description: the facts first, so they show even when Google cuts the text short, then the home's own summary.
// French homes without a French text yet get the facts and one French sentence, never English.
export function homeDescription(listing:Listing,lang:Language){
 const {near,place}=placeOf(listing);
 const beds={en:'bedrooms',es:'dormitorios',fr:'chambres'}[lang];
 const built={en:'built',es:'construidos',fr:'construits'}[lang];
 const facts=[priceOf(listing.price,lang),listing.bedrooms?`${listing.bedrooms} ${beds}`:'',listing.builtArea?`${number(Math.round(listing.builtArea),lang)} m² ${built}`:''].filter(Boolean).join(' · ');
 if(lang==='fr'&&listing.frenchPending){
  return `${facts}. À vendre ${near?'près de':'à'} ${place}. Une maison sélectionnée par Soumaya, conseillère immobilière à Ibiza.`;
 }
 const summary=shortSummary(listing[lang].summary,155-facts.length);
 const where={en:`For sale ${near?'near':'in'} ${place}, Ibiza.`,es:`En venta ${near?'cerca de':'en'} ${place}, Ibiza.`,fr:`À vendre ${near?'près de':'à'} ${place}, Ibiza.`}[lang];
 return `${facts}. ${summary||where}`;
}

// Google shows about 155 characters (8 Dec 2026): the home's first sentence, and if it is too long,
// that sentence up to a comma, so the line always ends on a full stop and never mid-word.
// With no comma that fits, the facts are followed by where the home is.
function shortSummary(summary:string,room:number){
 const first=summary.split(/(?<=[.!?])\s/)[0].replace(/[.!?]$/,'');
 if(first.length+1<=room)return `${first}.`;
 const parts=first.split(', ');
 for(let n=parts.length-1;n>0;n--){
  const kept=parts.slice(0,n).join(', ');
  // Never stop inside a list ("nine bedrooms, a large pool"): the last part kept may not be a list item.
  const listItem=n>1&&/^(an?|un|una|unos|unas|\d|two|three|four|five|six|seven|eight|nine|ten|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez)\b/i.test(parts[n-1]);
  if(kept.length+1<=room&&kept.length>=40&&!listItem)return `${kept}.`;
 }
 return '';
}
