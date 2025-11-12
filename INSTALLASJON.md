# 📦 Installasjonsveiledning - Automatisk Søkerobot

## Rask-start (5 minutter)

### 1️⃣ Lag ikoner (Valgfritt - kan hoppes over for testing)

**Enkleste måte**: Last opp [icons/icon.svg](icons/icon.svg) til https://cloudconvert.com/svg-to-png

Konverter til 3 størrelser:
- 16x16 piksler → lagre som `icons/icon16.png`
- 48x48 piksler → lagre som `icons/icon48.png`
- 128x128 piksler → lagre som `icons/icon128.png`

**Eller**: Bruk et gratis ikon fra https://www.flaticon.com og endre størrelse.

💡 **Tips**: Du kan teste extension uten ikoner først. Chrome vil bruke et standard-ikon.

### 2️⃣ Installer extension i Chrome

1. **Åpne Chrome** og skriv `chrome://extensions/` i adressefeltet
2. **Aktiver utviklermodus** (toggle oppe til høyre)
3. **Klikk "Last inn upakket"** (Load unpacked)
4. **Velg denne mappen** (`pluggin4`)
5. **Ferdig!** Extension er nå installert

### 3️⃣ Pin extension til verktøylinjen (anbefalt)

1. Klikk puzzle-ikonet 🧩 i Chrome-verktøylinjen
2. Finn "Automatisk Søkerobot"
3. Klikk pin-ikonet 📌 for å feste den

## 🎯 Slik bruker du extension

### Første gangs oppsett

1. **Klikk på extension-ikonet** i verktøylinjen
2. Extension kommer med 3 standard-temaer:
   - ✅ **Teknologi** (aktivert som standard)
   - ⬜ **Vitenskap** (deaktivert)
   - ⬜ **Nyheter** (deaktivert)

3. **Start roboten**:
   - Klikk på den store "Start Robot"-knappen
   - Status-lyset vil bli grønt
   - Første søk kjøres umiddelbart

4. **La den kjøre!**
   - Roboten vil nå utføre søk hvert 5. minutt
   - Du kan fortsette å bruke Chrome som normalt
   - Søk-tabs åpnes og lukkes automatisk i bakgrunnen

### Legg til egne temaer

1. **Klikk "+ Legg til tema"**
2. **Skriv inn et temanavn**, for eksempel:
   - "Programmering"
   - "Helse og Kosthold"
   - "Gaming"
   - "Investering"

3. **Legg til søkeord** (ett per linje), for eksempel:
   ```
   python programming
   javascript tutorials
   web development
   ```

4. **Klikk "Lagre"**
5. **Aktiver temaet** med toggle-bryteren

### Juster innstillinger

**Søkeintervall**:
- Standard: 5 minutter
- Minimum: 1 minutt
- Maksimum: 60 minutter

Endre intervallet i "Innstillinger"-seksjonen.

**Aktiver/deaktiver temaer**:
Bruk toggle-bryterne ved siden av hvert tema.

**Slett uønskede temaer**:
Klikk søppelbøtte-ikonet 🗑️.

## 📊 Forstå statistikken

Extension viser:
- **Totalt antall søk**: Alle søk som er utført
- **Siste søk**: Tidspunkt for siste søk
- **Søk per tema**: Fordeling av søk på temaer

Statistikk oppdateres automatisk hver 5. sekund.

## 🔧 Feilsøking

### Problem: Extension vises ikke

**Løsning**:
1. Gå til `chrome://extensions/`
2. Se om extension er listet opp
3. Sjekk at den er aktivert (toggle på)
4. Hvis ikke, prøv å laste den inn på nytt

### Problem: Roboten kjører ikke

**Sjekkliste**:
- ✅ Er roboten aktivert? (grønt lys = aktiv)
- ✅ Er minst ett tema aktivert? (toggle på)
- ✅ Har du gitt nødvendige tillatelser?

**Debug**:
1. Høyreklikk på extension-ikonet
2. Velg "Inspiser popup"
3. Se på Console-fanen for feilmeldinger

### Problem: For mange tabs åpnes

Extension åpner én tab per søk og lukker den etter 5 sekunder.

**Hvis du vil endre dette**:
Rediger [background.js](background.js) linje 40:
```javascript
}, 5000); // Endre til ønsket tid i millisekunder
```

### Problem: Søk utføres for ofte/sjelden

Juster intervallet i extension-popup under "Innstillinger".

## ⚠️ Viktig informasjon

### Personvern
- All data lagres lokalt i Chrome
- Ingen data sendes til eksterne servere
- Søk utføres gjennom Google som vanlig

### Ressursbruk
- Minimal CPU-bruk når roboten kjører
- Minimal minnebruk (kun metadata lagres)
- Hver søk-tab lukkes automatisk etter 5 sekunder

### Permissions (tillatelser)
Extension ber om:
- **Storage**: For å lagre dine preferanser
- **Alarms**: For å kjøre periodiske søk
- **Tabs**: For å åpne søk-tabs
- **Host permissions**: Tilgang til Google.com

## 🚀 Tips for best opplevelse

1. **Start med få temaer**: Test med 1-2 temaer først
2. **Juster intervallet**: 5-10 minutter er et godt utgangspunkt
3. **Bruk spesifikke søkeord**: Jo mer spesifikke, jo bedre resultater
4. **Sjekk statistikk**: Se hvilke temaer som blir mest brukt
5. **Test manuelt**: Bruk "Kjør Søk Nå" for å teste før aktivering

## 📚 Eksempler på gode temaer

### Teknologi
```
artificial intelligence news
latest tech gadgets
programming best practices
cloud computing trends
```

### Helse
```
healthy recipes
workout routines
mental health tips
nutrition advice
```

### Nyheter
```
dagens nyheter norge
breaking news
world news today
lokale nyheter
```

### Hobbyer
```
photography tips
cooking recipes
gardening advice
DIY projects
```

## 🎓 Avansert bruk

### Endre søkemotor

Standard: Google
For å endre til en annen søkemotor, rediger [background.js](background.js) linje 4:

```javascript
// Google (standard)
const SEARCH_ENGINE_URL = "https://www.google.com/search?q=";

// DuckDuckGo
// const SEARCH_ENGINE_URL = "https://duckduckgo.com/?q=";

// Bing
// const SEARCH_ENGINE_URL = "https://www.bing.com/search?q=";
```

### Eksporter data

Åpne Console i popup (høyreklikk → Inspiser popup):
```javascript
chrome.storage.local.get(['topics', 'statistics'], (data) => {
  console.log(JSON.stringify(data, null, 2));
});
```

Kopier output og lagre som JSON-fil.

## ❓ Vanlige spørsmål

**Q: Påvirker dette min søkehistorikk?**
A: Ja, søkene vises i din Chrome-historikk som vanlige søk.

**Q: Kan jeg stoppe roboten midlertidig?**
A: Ja, klikk "Stopp Robot"-knappen. Den kan startes igjen når som helst.

**Q: Hvor mange temaer kan jeg ha?**
A: Ingen begrensning, men 5-10 temaer anbefales for best ytelse.

**Q: Kan jeg bruke dette på andre browsere?**
A: Nei, kun Chrome og Chromium-baserte browsere støttes.

**Q: Bruker dette mye internett?**
A: Minimal bruk - kun GET-requests til Google.

## 📞 Trenger du hjelp?

1. Les denne guiden nøye
2. Sjekk [README.md](README.md) for tekniske detaljer
3. Sjekk Console-loggen for feilmeldinger
4. Verifiser at alle filer er på plass

---

**God søking! 🔍✨**
