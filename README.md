# EiA Rigging — Web Corporativa

Proyecto web desarrollado para **EiA Rigging**, empresa especializada en soluciones técnicas de rigging, elevación y anclaje de cargas para eventos, festivales, giras y espectáculos en vivo.

---

## Fets i dades del negoci

* **Nom del negoci:** EiA Rigging
* **Activitat:** Solucions integrals de rigging, elevació de càrregues, muntatge d'estructures i lloguer d'equipament certificat per a la indústria de l'entreteniment a nivell nacional i internacional.
* **Ubicació:** Carrer Sant Martí de l'Erm, 11, 08970 Sant Joan Despí, Barcelona
* **Telèfon de contacte:** +34 600 000 000
* **Correu electrònic:** info@example.com
* **Horari d'atenció:** Dilluns a divendres de 09:00 a 18:00 h

---

## Enllaços d'interès

* **Perfil a Google Maps:** [Veure ubicació d'EiA Rigging a Google Maps](https://www.google.com/maps/place/EiA+Rigging/@41.3708459,2.0634734,239m)
* **Instagram oficial:** [@eia_rigging](https://www.instagram.com/eia_rigging/)
* **Web desplegada en producció (Netlify):** *(Pendent d'afegir l'enllaç final `.netlify.app`)*

---

## Requisits funcionals implementats

* **RF01 — Presentació del negoci i serveis principals:** L'usuari pot consultar la pàgina d'inici (`index.html`) l'activitat de l'empresa i algunes imatges.
* **RF02 — Galeria multimèdia interactiva:** L'usuari pot visualitzar treballs i muntatges reals mitjançant un carret d'imatges navegable amb botons.
* **RF03 — Informació de contacte directa:** L'usuari pot consultar el telèfon, el correu electrònic i l'adreça física del negoci a la pàgina de contacte (`contacto.html`), amb enllaços directes per trucar, enviar correu o obrir la ruta al mòbil.
* **RF04 — Localització mitjançant mapa interactiu:** L'usuari pot veure com arribar a la oficina i magatzem d'EiA Rigging a través d'un mapa incrustat de Google Maps a la secció de contacte.
* **RF05 — Navegació entre pàgines i xarxes socials:** L'usuari disposa d'un navbar superior per desplaçar-se entre *Inici* i *Contacte* i d'enllaços al peu de pàgina cap a l'Instagram de l'empresa.

---

## Requisits no funcionals

* **R01 — Sense frameworks de CSS:** Tots els estils s'han desenvolupat íntegrament amb **CSS pur** (`src/style.css`), utilitzant Flexbox i variables tipogràfiques de Google Fonts sense cap llibreria externa com Bootstrap o Tailwind.
* **R02 — Disseny Responsive:** La interfície s'adapta a ordinador, tablet i mobil, reorganitzant targetes, carret de fotos, mapa i peu de pàgina segons la mida de la pantalla.
* **R03 — Contingut multimèdia:** Incorpora logotip corporatiu, favicon personalitzat, icones vectorials SVG integrades en codi, fotografies reals de muntatges al carret interactiu i transicions visuals (`hover`).

---

## Estructura del projecte

```text
web_Negoci/
├── public/
│   └── imágenes/          # Logotip i fotografies de muntatges
├── src/
│   ├── main.js            # Lògica en JavaScript vanilla del carret de fotos
│   └── style.css          # Full d'estils complet i media queries responsive
├── index.html             # Pàgina principal (presentació, serveis i carret)
├── contacto.html          # Pàgina de contacte (dades, horari i mapa)
├── vite.config.js         # Configuració multi-pàgina per al build de Vite/Netlify
└── README.md              # Documentació del projecte