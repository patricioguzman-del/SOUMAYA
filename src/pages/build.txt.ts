// Which commit the live site was built from (added 8 Dec 2026). The IndexNow workflow waits for this
// to match before telling Bing which pages changed, so Bing never reads a page before it is live.
import type {APIRoute} from 'astro';
export const GET:APIRoute=()=>new Response(`${(globalThis as {process?:{env:Record<string,string|undefined>}}).process?.env.VERCEL_GIT_COMMIT_SHA??'local'}\n`,{headers:{'Content-Type':'text/plain; charset=utf-8'}});
