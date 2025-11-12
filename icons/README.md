# Ikoner for Chrome Extension

## Hvordan lage ikoner

Du trenger 3 forskjellige størrelser av samme ikon:
- **icon16.png** - 16x16 piksler (brukes i verktøylinjen)
- **icon48.png** - 48x48 piksler (brukes i extensions-siden)
- **icon128.png** - 128x128 piksler (brukes i Chrome Web Store)

## Alternativer for å lage ikoner:

### Alternativ 1: Konverter SVG til PNG (Anbefalt)
1. Bruk online verktøy som [CloudConvert](https://cloudconvert.com/svg-to-png)
2. Last opp `icon.svg` filen
3. Konverter til PNG i størrelsene 16x16, 48x48 og 128x128 piksler
4. Lagre filene som `icon16.png`, `icon48.png`, og `icon128.png`

### Alternativ 2: Bruk et design-verktøy
- **Figma** (gratis online): https://www.figma.com
- **Canva** (gratis): https://www.canva.com
- **GIMP** (gratis desktop app): https://www.gimp.org

### Alternativ 3: Bruk et ikon-generatorverktøy
- **Favicon.io**: https://favicon.io
- **RealFaviconGenerator**: https://realfavicongenerator.net

## Design-retningslinjer:
- Bruk klare, enkle former
- Fargene i SVG-filen matcher extensionens fargetema (lilla gradient)
- Sørg for god kontrast mellom forgrunnen og bakgrunnen
- Ikonet bør være gjenkjennelig selv i liten størrelse (16x16)

## Midlertidig løsning:
Hvis du vil teste extension uten egne ikoner først, kan du:
1. Laste ned gratis robot-ikoner fra:
   - https://www.flaticon.com
   - https://icons8.com
   - https://www.iconfinder.com
2. Endre størrelse til 16x16, 48x48 og 128x128 piksler
3. Lagre dem i denne mappen
