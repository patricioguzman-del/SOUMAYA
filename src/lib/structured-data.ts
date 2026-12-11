// Structured data (JSON-LD) for search engines, added 17 November 2026: who Soumaya is on every page,
// each public home as a listing with its price, and the page's place in the site as breadcrumbs.
import {route,type Language,type Page,type AreaId} from './routes';
import type {Listing} from './listings';
import {brand} from '../data/brand';import {answerText,type QA} from '../data/guide';

const site=brand.domain;
const url=(path:string)=>new URL(path,site).href;
const agentId=`${site}/#agent`;
const websiteId=`${site}/#website`;

export function agent(lang:Language){
 return {'@type':'RealEstateAgent','@id':agentId,name:brand.agency,alternateName:`${brand.agency} Ibiza`,
  logo:url('/logo/solera-ibiza-square-720.png'),
  employee:{'@type':'Person',name:brand.fullName,givenName:'Soumaya',familyName:'Fedan Mani',jobTitle:brand.role[lang],url:url(route(lang,'about'))},url:url(route(lang,'home')),
  sameAs:[brand.instagram], // her own profiles only: add the Google Business Profile once it exists. No Sotheby's (8 Dec 2026).
  image:url('/media/soumaya-portrait-960.webp'),
  email:brand.email,telephone:brand.phone,
  areaServed:{'@type':'Place',name:'Ibiza, Balearic Islands, Spain'},
  knowsLanguage:['fr','en','es','ar']}; // Arabic added 8 Dec: she speaks it, though the site isn't in it
}

// The site itself (10 Dec 2026), so search engines and assistants tie the name Solera to this address and to Soumaya,
// apart from other businesses called Solera.
export const website=(lang:Language)=>({'@type':'WebSite','@id':websiteId,url:url(route(lang,'home')),name:brand.agency,
 alternateName:`${brand.agency} Ibiza`,inLanguage:lang,publisher:{'@id':agentId}});

// "Near Santa Gertrudis · Ibiza" → "Santa Gertrudis".
const locality=(location:string)=>location.split('·')[0].replace(/^(near|cerca de|près de)\s+/i,'').trim();

export function listingData(listing:Listing,lang:Language,image:string){
 const copy=listing[lang];const page=url(route(lang,'property',listing.reference));
 // A plot is sold with its project; its house is not built yet, so it is described as a place, not a home.
 const plot=listing.reference.startsWith('plot-');
 const place={'@type':plot?'Place':'SingleFamilyResidence',name:copy.name,
  address:{'@type':'PostalAddress',addressLocality:locality(copy.location),addressRegion:'Illes Balears',addressCountry:'ES'},
  ...(plot?{}:{...(listing.bedrooms?{numberOfBedrooms:listing.bedrooms}:{}),...(listing.bathrooms?{numberOfBathroomsTotal:listing.bathrooms}:{}),
   ...(listing.builtArea?{floorSize:{'@type':'QuantitativeValue',value:listing.builtArea,unitCode:'MTK'}}:{})})};
 return {'@type':'RealEstateListing','@id':`${page}#listing`,url:page,name:copy.name,description:copy.summary,image:url(image),inLanguage:lang,
  about:place,
  offers:{'@type':'Offer',...(listing.price>0?{price:listing.price,priceCurrency:'EUR'}:{}),
   availability:listing.status==='for-sale'?'https://schema.org/InStock':'https://schema.org/SoldOut',
   seller:{'@id':agentId}}};
}

export interface Crumb{name:string;path:string}
// Home › section › page. Property pages sit under Properties, area pages under Living in Ibiza.
export function breadcrumbs(lang:Language,page:Page,title:string,labels:{home:string;properties:string;living:string},reference?:string):Crumb[]{
 if(page==='home')return [];
 const home={name:labels.home,path:route(lang,'home')};
 if(page==='property'&&reference)return [home,{name:labels.properties,path:route(lang,'properties')},{name:title,path:route(lang,'property',reference)}];
 if(page==='area'&&reference)return [home,{name:labels.living,path:route(lang,'living')},{name:title,path:route(lang,'area',reference as AreaId)}];
 return [home,{name:title,path:route(lang,page,reference)}];
}
export const breadcrumbData=(crumbs:Crumb[])=>({'@type':'BreadcrumbList',itemListElement:crumbs.map((crumb,i)=>({'@type':'ListItem',position:i+1,name:crumb.name,item:url(crumb.path)}))});

// The guide and the FAQ (11 Dec 2026): their questions as an FAQPage, which AI assistants and search engines read.
export const faqData=(lang:Language,page:'guide'|'faq',items:QA[])=>({'@type':'FAQPage','@id':`${url(route(lang,page))}#questions`,inLanguage:lang,
 mainEntity:items.map(([question,answer])=>({'@type':'Question',name:question,acceptedAnswer:{'@type':'Answer',text:answerText(answer)}}))});

// One <script type="application/ld+json"> per page. "<" is escaped so no text can close the script early.
export const jsonLd=(items:object[])=>JSON.stringify({'@context':'https://schema.org','@graph':items}).replace(/</g,'\\u003c');
