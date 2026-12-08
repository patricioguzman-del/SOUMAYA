import test from 'node:test';
import assert from 'node:assert/strict';
import {legal,company,placeholdersRemain,hiddenFromSearch} from '../src/data/legal.ts';

test('the legal pages have the same sections in English, Spanish and French',()=>{
 for(const id of ['legal','privacy','cookies']){
  for(const lang of ['es','fr'])assert.equal(legal.en[id].sections.length,legal[lang][id].sections.length,`${id} ${lang}: section counts differ`);
  for(const lang of ['en','es','fr'])assert.ok(legal[lang][id].title&&legal[lang][id].intro,`${lang} ${id}: missing title or introduction`);
 }
});

// Not a failure while the owner's details are pending, but reported on every run until they are filled in:
// the legal pages must not go live with a [placeholder] in them.
test('the company details are filled in',{todo:placeholdersRemain()?'company details pending from the owner':false},()=>{
 assert.equal(placeholdersRemain(),false,`still a placeholder: ${Object.entries(company).filter(([,v])=>typeof v==='string'&&/^\[.*\]$/.test(v)).map(([k])=>k).join(', ')}`);
});

// 8 Dec 2026: a legal page with a [placeholder] in it stays out of search results and the sitemap, and comes back by itself.
test('legal pages with placeholders and the cookies page are kept out of search, and only those',()=>{
 for(const page of ['legal','privacy'])assert.equal(hiddenFromSearch(page),placeholdersRemain(),`${page}: should be hidden exactly while placeholders remain`);
 assert.equal(hiddenFromSearch('cookies'),true,'cookies stays out of search');
 for(const page of ['home','properties','how','rentals','about','contact','property'])assert.equal(hiddenFromSearch(page),false,`${page} must stay in search`);
});
