// IndexNow (added 8 Dec 2026): tells Bing (and other IndexNow search engines) which pages changed, right after
// a change goes live. Run by .github/workflows/indexnow.yml after each push to main and once a day (the daily run
// catches listing changes that arrive from the listings repository).
// It reads every page in the live sitemap, compares each page's title, description and main text with the last
// run (kept in .indexnow/hashes.json by the workflow's cache), and sends only the pages that changed or disappeared.
// The key below is public by design: Bing checks it at https://solera-ibiza.com/<key>.txt.
import {createHash} from 'node:crypto';
import {mkdirSync,readFileSync,writeFileSync,existsSync} from 'node:fs';

const site=process.env.SITE??'https://solera-ibiza.com';
const key='8c83aa9ed5588e8c9a9c9230f190cc82';
const store='.indexnow/hashes.json';
const dryRun=process.env.DRY_RUN==='1';
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));

// After a push, wait (up to 20 minutes) until the live site is built from that commit.
const sha=process.env.WAIT_FOR_SHA;
if(sha){
 for(let i=0;i<40;i++){
  const live=await fetch(`${site}/build.txt`,{cache:'no-store'}).then(r=>r.ok?r.text():'').catch(()=>'');
  if(live.trim()===sha)break;
  if(i===39){console.log('The new version is not live after 20 minutes; checking the live pages anyway.');break;}
  await sleep(30_000);
 }
}

const sitemap=await (await fetch(`${site}/sitemap.xml`)).text();
const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>match[1]);
if(!urls.length)throw new Error('The sitemap lists no pages.');

const fingerprint=html=>{
 const pick=pattern=>(html.match(pattern)??[''])[0];
 const text=pick(/<title>[\s\S]*?<\/title>/)+pick(/<meta name="description"[^>]*>/)+pick(/<main[\s\S]*<\/main>/);
 return createHash('sha256').update(text.replace(/\/_astro\/[^"' )]+/g,'')).digest('hex');
};

const before=existsSync(store)?JSON.parse(readFileSync(store,'utf8')):{};
const after={};
for(const url of urls){
 const response=await fetch(url.replace(new URL(url).origin,site)); // same address on the live site; lets a local copy be tested
 if(response.ok)after[url]=fingerprint(await response.text());
 await sleep(200);
}
const changed=Object.keys(after).filter(url=>before[url]!==after[url]);
const gone=Object.keys(before).filter(url=>!(url in after));
const send=[...changed,...gone];
console.log(`${urls.length} pages checked: ${changed.length} new or changed, ${gone.length} removed.`);

if(send.length&&!dryRun){
 const host=new URL(site).host;
 const response=await fetch('https://api.indexnow.org/indexnow',{method:'POST',headers:{'Content-Type':'application/json; charset=utf-8'},
  body:JSON.stringify({host,key,keyLocation:`${site}/${key}.txt`,urlList:send.slice(0,10000)})});
 console.log(`IndexNow answered ${response.status} for ${send.length} pages.`);
 if(!response.ok&&response.status!==202)process.exit(1);
}else if(send.length)console.log('Dry run, nothing sent:\n'+send.join('\n'));

mkdirSync('.indexnow',{recursive:true});
writeFileSync(store,JSON.stringify(after,null,1));
