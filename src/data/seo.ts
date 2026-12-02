// What Google shows: each page's title (the site adds " | Solera") and its description.
// Written for the words people search for (real estate, villas for sale, inmobiliaria, immobilier),
// in her calm tone. The text visitors read on the pages is in ui.ts and is not changed by this file.
// French: a non-breaking space ( ) before every colon. Chosen 2 Dec 2026.
import type {Language} from '../lib/routes';
import {priceOf,number} from '../lib/format';
import type {Listing} from '../lib/listings';

type Entry={title:string;description:string};
export type SeoPage='home'|'properties'|'how'|'rentals'|'about'|'contact';

export const seo:Record<Language,Record<SeoPage,Entry>>={
 en:{
  home:{title:'Ibiza real estate advisor: villas for sale & rentals',description:'Your personal real estate advisor in Ibiza: villas and homes for sale, selling your home and holiday villa rentals, from the first conversation to the keys.'},
  properties:{title:'Villas and homes for sale in Ibiza',description:'Villas, fincas and homes for sale across Ibiza, selected by Soumaya, your personal real estate advisor on the island.'},
  how:{title:'Buying or selling a home in Ibiza: how I work',description:'How I work with buyers and sellers in Ibiza, personally, from the first conversation to the notary.'},
  rentals:{title:'Holiday villa rentals in Ibiza, chosen for you',description:'Holiday villa rentals in Ibiza: tell me your dates and I’ll find the villa, checked in person and with a tourist licence.'},
  about:{title:'Soumaya, real estate advisor in Ibiza',description:'Soumaya, independent real estate advisor in Ibiza: a personal, discreet approach to buying, selling and renting homes on the island.'},
  contact:{title:'Contact Soumaya, real estate advisor in Ibiza',description:'Speak with Soumaya about buying, selling or renting a home in Ibiza.'}
 },
 es:{
  home:{title:'Inmobiliaria en Ibiza: villas y casas en venta',description:'Tu asesora inmobiliaria personal en Ibiza: villas y casas en venta, la venta de tu casa y alquiler de villas vacacionales, desde la primera conversación hasta las llaves.'},
  properties:{title:'Villas y casas en venta en Ibiza',description:'Villas, fincas y casas en venta en toda Ibiza, seleccionadas por Soumaya, tu asesora inmobiliaria personal en la isla.'},
  how:{title:'Comprar o vender casa en Ibiza: cómo trabajo',description:'Cómo trabajo con compradores y vendedores en Ibiza, de forma personal, desde la primera conversación hasta el notario.'},
  rentals:{title:'Alquiler de villas vacacionales en Ibiza',description:'Alquiler de villas vacacionales en Ibiza: dime tus fechas y encontraré la villa, revisada en persona y con licencia turística.'},
  about:{title:'Soumaya, asesora inmobiliaria en Ibiza',description:'Soumaya, asesora inmobiliaria independiente en Ibiza: un enfoque personal y discreto para comprar, vender y alquilar casas en la isla.'},
  contact:{title:'Contacto con Soumaya, asesora inmobiliaria en Ibiza',description:'Habla con Soumaya sobre comprar, vender o alquilar una casa en Ibiza.'}
 },
 fr:{
  home:{title:'Immobilier à Ibiza : villas et maisons à vendre',description:'Votre conseillère immobilière personnelle à Ibiza : villas et maisons à vendre, vente de votre maison et location de villas de vacances, de la première conversation à la remise des clés.'},
  properties:{title:'Villas et maisons à vendre à Ibiza',description:'Villas, fincas et maisons à vendre sur toute l’île d’Ibiza, sélectionnées par Soumaya, votre conseillère immobilière personnelle.'},
  how:{title:'Acheter ou vendre une maison à Ibiza : ma méthode',description:'Comment je travaille avec acheteurs et vendeurs à Ibiza, personnellement, de la première conversation jusqu’au notaire.'},
  rentals:{title:'Location de villas de vacances à Ibiza',description:'Location de villas de vacances à Ibiza : donnez-moi vos dates, je trouverai la villa, vérifiée en personne et avec licence touristique.'},
  about:{title:'Soumaya, conseillère immobilière à Ibiza',description:'Soumaya, conseillère immobilière indépendante à Ibiza : une approche personnelle et discrète pour acheter, vendre et louer une maison sur l’île.'},
  contact:{title:'Contacter Soumaya, conseillère immobilière à Ibiza',description:'Parlez avec Soumaya de l’achat, de la vente ou de la location d’une maison à Ibiza.'}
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
export function homeTitle(listing:Listing,lang:Language){
 const {near,place}=placeOf(listing);
 const where={
  en:`For sale ${near?'near':'in'} ${place}, Ibiza`,
  es:`En venta ${near?'cerca de':'en'} ${place}, Ibiza`,
  fr:`À vendre ${near?'près de':'à'} ${place}, Ibiza`
 }[lang];
 return `${listing[lang].name} · ${where}`;
}

// Description: the facts first, so they show even when Google cuts the text short, then the home's own summary.
// French homes without a French text yet get the facts and one French sentence, never English.
export function homeDescription(listing:Listing,lang:Language){
 const {near,place}=placeOf(listing);
 const beds={en:'bedrooms',es:'dormitorios',fr:'chambres'}[lang];
 const built={en:'built',es:'construidos',fr:'construits'}[lang];
 const facts=[priceOf(listing.price,lang),listing.bedrooms?`${listing.bedrooms} ${beds}`:'',listing.builtArea?`${number(Math.round(listing.builtArea),lang)} m² ${built}`:''].filter(Boolean).join(' · ');
 if(lang==='fr'&&listing.frenchPending){
  return `${facts}. À vendre ${near?'près de':'à'} ${place}, Ibiza. Une maison sélectionnée par Soumaya, votre conseillère immobilière personnelle à Ibiza.`;
 }
 return `${facts}. ${listing[lang].summary}`;
}
