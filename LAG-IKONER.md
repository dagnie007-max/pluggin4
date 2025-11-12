# 🎨 Slik legger du til ikoner (Valgfritt)

Extension fungerer **helt fint uten ikoner** - Chrome bruker et standard-ikon.

Men hvis du vil ha et eget ikon, her er enkleste måte:

## 🚀 Metode 1: Bruk Flaticon (3 minutter)

1. **Gå til**: https://www.flaticon.com/free-icons/robot
2. **Velg et gratis robot-ikon** du liker
3. **Last ned** i PNG-format
4. **Endre størrelse** til 128x128 piksler med:
   - https://resizeimage.net (online)
   - Eller Photoshop/GIMP/Paint.NET

5. **Lag 3 kopier** av ikonet i disse størrelsene:
   - `icon16.png` (16x16 piksler)
   - `icon48.png` (48x48 piksler)
   - `icon128.png` (128x128 piksler)

6. **Plasser filene** i `icons/` mappen

7. **Oppdater manifest.json** - legg til dette etter `"action"`:

```json
"action": {
  "default_popup": "popup.html",
  "default_icon": {
    "16": "icons/icon16.png",
    "48": "icons/icon48.png",
    "128": "icons/icon128.png"
  }
},
"icons": {
  "16": "icons/icon16.png",
  "48": "icons/icon48.png",
  "128": "icons/icon128.png"
}
```

8. **Last inn extension på nytt** i Chrome

## 📝 Metode 2: Konverter SVG-filen (ligger allerede i prosjektet)

1. Åpne `icons/icon.svg`
2. Gå til https://cloudconvert.com/svg-to-png
3. Last opp SVG-filen
4. Konverter til PNG i størrelsene 16x16, 48x48 og 128x128
5. Last ned og legg filene i `icons/` mappen
6. Oppdater manifest.json som over

## ⚡ Metode 3: Bruk Favicon Generator

1. Gå til https://favicon.io
2. Velg "Text" eller "Image"
3. Last ned ZIP-filen
4. Plukk ut icon-16x16.png, icon-48x48.png, icon-192x192.png
5. Rename til icon16.png, icon48.png, icon128.png
6. Legg i `icons/` mappen

---

**VIKTIG**: Extension fungerer perfekt uten ikoner! Dette er kun kosmetisk.
Du kan legge til ikoner når som helst senere.
