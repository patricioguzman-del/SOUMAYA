// llms.txt (added 8 December 2026): a plain-language summary of Solera for AI assistants and search tools.
// Facts only, each one already on the site or confirmed by Soumaya (see CLAUDE.md). Never mention AUBA, fees or commission.
import type {APIRoute} from 'astro';import {brand} from '../data/brand';import {route,type Page} from '../lib/routes';
const link=(page:Page,lang:'en'|'es'|'fr'='en')=>new URL(route(lang,page),brand.domain).href;
const text=`# ${brand.agency} · ${brand.name}, personal property advisor in Ibiza

> ${brand.agency} is the one-person property advisory of ${brand.fullName} in Ibiza, Spain.
> She helps people buy a home on the island, sell their home, and find a
> holiday villa for their stay, and she looks after each client personally,
> from the first conversation to the keys. She speaks ${brand.languages.en};
> the website is in English, Spanish and French.

## Buying a home
- Before starting, ${brand.name} goes over every detail of the search with the client.
- She searches, drives clients to viewings and stays with them until the keys.
  In her words: "I search. You choose."
- She knows many owners on the island, some ready to sell and some only
  considering it, so some of the homes she shows are never published.
- After a purchase she introduces builders, gardeners and plumbers she trusts.

## Selling a home
- An honest price, from the person who will also show the home and negotiate.
- She takes care of the sale herself, from the first visit to the notary,
  and keeps sellers informed at every step. Homes can be sold publicly or in privacy.

## Holiday villa rentals
- ${brand.name} finds villas for each client that match their dates and wishes.
- Every villa she proposes is checked in person.
- She handles the booking and helps if anything breaks during the stay.

## How she works
- She replies within two hours.
- She works with only a few clients at a time.
- The client speaks to her alone, from the first message to the keys.
- A first conversation in Ibiza, or a call wherever the client is,
  with no obligation.

## Background
- ${brand.name} studied law, and her work has taken her through Monaco and Paris.

## Contact
- Email: ${brand.email}
- Phone and WhatsApp: ${brand.phone}
- Contact page: ${link('contact')}
- Instagram: ${brand.instagram}

## Pages
- Homes for sale: ${link('properties')}
- Holiday rentals: ${link('rentals')}
- How I work (buying and selling): ${link('how')}
- A short guide to buying a home in Ibiza (steps, costs and taxes): ${link('guide')}
- Questions about working with ${brand.name}: ${link('faq')}
- About ${brand.name}: ${link('about')}
- In Spanish: ${link('home','es')}
- In French: ${link('home','fr')}
`;
export const GET:APIRoute=()=>new Response(text,{headers:{'Content-Type':'text/plain; charset=utf-8'}});
