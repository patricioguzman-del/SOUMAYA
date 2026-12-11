import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync,readdirSync} from 'node:fs';
import {englishHash} from '../src/lib/hash.ts';
import {enquiryText,emailLink,whatsappLink,validateEnquiry} from '../src/lib/enquiry.ts';
import {route,resolvePage,languages} from '../src/lib/routes.ts';
import {brand} from '../src/data/brand.ts';
import {languageHome} from '../src/lib/language-home.mjs';
const read=path=>readFileSync(new URL(path,import.meta.url),'utf8');
const synced=existsSync(new URL('../src/data/auba/listings.json',import.meta.url));
const base={name:'Ana López',phone:'+34 600 111 222',email:'',message:'',intent:'buy',floorPlans:false};

test('the letter is addressed to Soumaya in each language',()=>{
 assert.match(enquiryText(base,'en'),/^Dear Soumaya,/);
 assert.match(enquiryText(base,'es'),/^Hola, Soumaya:/);
 assert.match(enquiryText({...base,intent:'rent'},'fr'),/^Bonjour Soumaya,\n\nJ’aimerais louer une villa à Ibiza\./);
});
test('the letter never mentions AUBA',()=>{
 for(const lang of languages)for(const intent of ['buy','sell','rent']){
  const text=enquiryText({...base,intent,property:'Ses Calas (SM-002)',floorPlans:true,writingFor:'client',language:'fr'},lang);
  assert.doesNotMatch(text+emailLink(text,'Ses Calas',lang)+whatsappLink(lang,'Ses Calas'),/auba/i);
 }
});
test('email and WhatsApp go to Soumaya',()=>{
 assert.ok(emailLink('x',undefined,'en').startsWith(`mailto:${brand.email}?`));
 assert.ok(whatsappLink('es').startsWith(`https://wa.me/${brand.whatsapp}?`));
});
test('a name and one way to reply are required',()=>{
 assert.deepEqual(validateEnquiry({...base,phone:''}),{contact:true});
 assert.deepEqual(validateEnquiry(base),{});
});
test('every page has an address in all three languages, and back again',()=>{
 for(const page of ['home','properties','how','rentals','about','contact','guide','faq','legal','privacy','cookies'])for(const lang of languages){
  const path=route(lang,page);const slug=path.slice(lang.length+2).replace(/\/$/,'');
  assert.equal(resolvePage(lang,slug),page,`${lang} ${page}`);
 }
});
test('buying and selling are the two parts of How I work',()=>{
 for(const lang of languages){assert.equal(route(lang,'buy'),route(lang,'how')+'#buying',lang);assert.equal(route(lang,'sell'),route(lang,'how')+'#selling',lang);}
});
test('the bare address follows the browser language',()=>{
 assert.equal(languageHome('fr-FR,fr;q=0.9,en;q=0.8'),'/fr/');
 assert.equal(languageHome('es-ES'),'/es/');
 assert.equal(languageHome('de-DE'),'/en/');
});
test('interface wording has the same keys in all three languages',()=>{
 const src=read('../src/data/ui.ts');const ui=JSON.parse(src.slice(src.indexOf('{'),src.lastIndexOf('}')+1));
 const keys=Object.keys(ui.en).sort();
 for(const lang of ['es','fr'])assert.deepEqual(Object.keys(ui[lang]).sort(),keys,lang);
});
test('synced listings: public only, no AUBA mentions, photographs present',{skip:!synced&&'run npm run sync first'},()=>{
 const listings=JSON.parse(read('../src/data/auba/listings.json'));const images=JSON.parse(read('../src/data/auba/images.json'));
 assert.ok(listings.length>0);
 for(const listing of listings){
  assert.notEqual(listing.status,'off-market');
  assert.doesNotMatch(JSON.stringify(listing),/\bauba(?![a-z])|aubaibiza/i,listing.reference);
  assert.equal(listing.advisor,undefined);
  for(const key of [listing.heroImage,listing.cardImage]){assert.ok(images[key],key);assert.ok(existsSync(new URL(`../public/images/${key}-1600.webp`,import.meta.url))||images[key].width<1600,key);}
 }
});

// Solera's own text for each home (src/data/homes/, 10 Dec 2026): Solera's wording of the facts AUBA holds.
test('Solera’s own home texts fit their homes, French complete and typeset, written from AUBA’s current English',{skip:!synced&&'run npm run sync first'},()=>{
 const listings=JSON.parse(read('../src/data/auba/listings.json'));const dir=new URL('../src/data/homes/',import.meta.url);
 if(!existsSync(dir))return;
 const strings=value=>typeof value==='string'?[value]:Array.isArray(value)?value.flatMap(strings):value&&typeof value==='object'?Object.values(value).flatMap(strings):[];
 for(const file of readdirSync(dir).filter(name=>name.endsWith('.json'))){
  const reference=file.replace(/\.json$/,'');const mine=JSON.parse(read(`../src/data/homes/${file}`));
  const listing=listings.find(item=>item.reference===reference);assert.ok(listing,`${reference}: no such public home on AUBA`);
  assert.equal(mine.sourceHash,englishHash(listing),`${reference}: AUBA changed this home’s English since Solera’s text was written. Compare, update the text, then set sourceHash to ${englishHash(listing)}`);
  for(const lang of ['en','es','fr'])for(const key of Object.keys(mine[lang]??{})){
   assert.ok(key in listing.en,`${reference} ${lang}: ${key} is not a piece of this home’s text`);
   if(key==='captions')assert.deepEqual(Object.keys(mine[lang].captions).sort(),Object.keys(listing.en.captions).sort(),`${reference} ${lang}: captions`);
  }
  assert.ok(mine.fr,`${reference}: French missing`);
  for(const key of Object.keys(listing.en))assert.ok(key in mine.fr,`${reference} fr: ${key} missing`);
  const all=strings(mine).join('\n');
  assert.doesNotMatch(all,/\bauba(?![a-z])|luxur|exclusi|finest|commission/i,`${reference}: a word the site never uses`);
  assert.doesNotMatch(strings(mine.en).join('\n'),/\bpropert/i,`${reference} en: say home, not property`);
  assert.doesNotMatch(strings(mine.es).join('\n'),/\bpropiedad/i,`${reference} es: say casa, not propiedad`);
  for(const text of strings(mine.fr)){
   assert.doesNotMatch(text,/'/,`${reference} fr: curly apostrophe ’ in «${text}»`);
   assert.doesNotMatch(text,/ [:;?!»]|« /,`${reference} fr: non-breaking space needed in «${text}»`);
   assert.doesNotMatch(text,/\S[:;?!»]/u,`${reference} fr: space needed before : ; ? ! » in «${text}»`);
  }
 }
});
test('the buying guide and the questions page: same shape in every language, her rules kept, French typeset',async()=>{
 const {guide}=await import('../src/data/guide.ts');const {faq}=await import('../src/data/faq.ts');
 const shape=copy=>copy.sections.map(section=>`${section.id}:${section.items.length}`).join(',');
 for(const lang of languages){
  assert.equal(shape(guide[lang]),shape(guide.en),`guide ${lang}`);assert.equal(shape(faq[lang]),shape(faq.en),`faq ${lang}`);
  assert.equal(guide[lang].costs.buyer.length,guide.en.costs.buyer.length);assert.equal(guide[lang].costs.seller.length,guide.en.costs.seller.length);
  assert.equal(guide[lang].words.terms.length,guide.en.words.terms.length);
  for(const [name,copy] of [['guide',guide[lang]],['faq',faq[lang]]]){
   const text=JSON.stringify(copy);
   assert.doesNotMatch(text,/auba|luxur|lujo|exclusi|finest|sotheby|\bour\b|nuestr|\bnotre\b|\bnos\b/i,`${name} ${lang}`);
   // The agent's commission, as market information, only in the seller's costs of the guide (Patricio, 11 Dec 2026).
   const rest=name==='guide'?JSON.stringify({...copy,costs:{...copy.costs,seller:copy.costs.seller.slice(1)}}):text;
   assert.doesNotMatch(rest,/commission|comisi[oó]n/i,`${name} ${lang}: commission outside the seller's costs`);
   if(lang==='fr'){
    assert.doesNotMatch(text,/'/,`${name} fr: straight apostrophe`);
    assert.doesNotMatch(text,/[^  "][:;?!»]/,`${name} fr: missing non-breaking space`);
    assert.doesNotMatch(text,/«[^  ]/,`${name} fr: missing non-breaking space after «`);
   }
  }
 }
 assert.match(guide.en.costs.seller[0].value,/3% to 5%/);
 assert.ok(faq.en.sections.flatMap(section=>section.items).some(([question])=>/ID/.test(question)),'the FAQ explains why she asks for ID');
});
