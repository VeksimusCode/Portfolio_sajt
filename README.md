# Veksimus Code

Statički portfolio za Veljka Jovanovića. Sadržaj je u običnom HTML-u i vidljiv je i bez JavaScripta.

## Lokalni pregled

Na Windowsu dvaput kliknite na `Pokreni-pregled.cmd`. Pregledač se otvara čim je sajt spreman. Ostavite prozor pokretača otvoren dok pregledate sajt.

Možete i da pokrenete `node scripts/pregled.mjs` iz ovog foldera i otvorite `http://127.0.0.1:4173/`. Za lokalni pregled je potreban Node.js. Nema instalacije zavisnosti ni koraka za build.

## Izmene sadržaja

- Naslov, usluge, cene, kontakt i podaci za deljenje nalaze se u `public/index.html`. Oznaka u HTML-u između uvoda i usluga pokazuje gde se mogu dodati radovi.
- Ako promenite imejl, izmenite adresu u `mailto:` linku i vidljivu adresu pored dugmeta. Naslov i tekst poruke u linku koriste URL kodiranje.
- Boje, razmaci i raspored nalaze se u `public/sajt.css`. Mobilnim menijem upravlja `public/meni.js`.
- Logotipi, portret, favicon, slika za deljenje i lokalni JetBrains Mono nalaze se u `public/assets/`.

## Vercel

Datoteka `vercel.json` određuje da se sadržaj servira iz `public/`. Kada bude poznata javna adresa, upišite je u `og:url` i kanonski link, i postavite punu javnu adresu slike u `og:image`.
