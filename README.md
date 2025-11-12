# 🤖 Automatisk Søkerobot - Chrome Extension

En Chrome extension som automatisk utfører søk på valgte temaer i bakgrunnen mens du ikke bruker browseren aktivt.

## ✨ Funksjoner

- **Automatiske søk i bakgrunnen**: Roboten kjører kontinuerlig og utfører søk basert på dine valgte temaer
- **Konfigurerbare temaer**: Velg hvilke emner roboten skal søke på
- **Justerbart intervall**: Bestem hvor ofte søk skal utføres (1-60 minutter)
- **Statistikk**: Se hvor mange søk som er utført og på hvilke temaer
- **Manuelt søk**: Kjør et søk når som helst med ett klikk
- **Elegant UI**: Moderne og brukervennlig grensesnitt

## 📦 Installasjon

### Steg 1: Forbered ikoner (Valgfritt men anbefalt)

Du trenger 3 ikoner i forskjellige størrelser. Se [icons/README.md](icons/README.md) for detaljerte instruksjoner.

**Rask løsning**: Bruk online verktøy til å konvertere `icons/icon.svg` til PNG:
1. Gå til https://cloudconvert.com/svg-to-png
2. Last opp `icons/icon.svg`
3. Konverter til 16x16, 48x48 og 128x128 piksler
4. Lagre som `icon16.png`, `icon48.png`, og `icon128.png` i `icons/` mappen

### Steg 2: Last inn extension i Chrome

1. Åpne Chrome og gå til `chrome://extensions/`
2. Aktiver "Utviklermodus" (Developer mode) i øvre høyre hjørne
3. Klikk på "Last inn upakket" (Load unpacked)
4. Velg mappen `pluggin4` (denne mappen)
5. Extension skal nå vises i Chrome med navnet "Automatisk Søkerobot"

### Steg 3: Fest extension til verktøylinjen

1. Klikk på puzzle-ikonet i Chrome-verktøylinjen
2. Finn "Automatisk Søkerobot"
3. Klikk på pin-ikonet for å feste den til verktøylinjen

## 🚀 Bruk

### Grunnleggende bruk

1. **Klikk på extension-ikonet** i verktøylinjen
2. **Konfigurer temaer**:
   - Klikk på "+ Legg til tema"
   - Skriv inn et temanavn (f.eks. "Teknologi")
   - Legg til søkeord, ett per linje
   - Klikk "Lagre"
3. **Aktiver temaer**: Bruk toggle-bryterne for å aktivere/deaktivere temaer
4. **Start roboten**: Klikk på "Start Robot"-knappen
5. **Juster intervall**: Endre hvor ofte søk skal utføres (standard: 5 minutter)

### Avansert

- **Manuelt søk**: Klikk "Kjør Søk Nå" for å utføre et søk umiddelbart
- **Slett temaer**: Klikk søppelbøtte-ikonet ved siden av et tema
- **Se statistikk**: Scroll ned for å se antall søk og fordeling per tema

## 📁 Prosjektstruktur

```
pluggin4/
├── manifest.json          # Chrome extension konfigurasjon
├── background.js          # Bakgrunns-script som håndterer automatiske søk
├── popup.html            # UI for extension popup
├── popup.css             # Styling for popup
├── popup.js              # Logikk for popup-interaksjon
├── icons/                # Ikoner for extension
│   ├── icon.svg         # SVG-mal for ikoner
│   ├── icon16.png       # 16x16 ikon
│   ├── icon48.png       # 48x48 ikon
│   └── icon128.png      # 128x128 ikon
└── README.md            # Denne filen
```

## 🔧 Teknisk oversikt

### Komponenter

1. **Service Worker (background.js)**
   - Håndterer tidsbaserte alarmer for periodiske søk
   - Utfører faktiske søk ved å åpne tabs i bakgrunnen
   - Lagrer statistikk og preferanser i Chrome Storage

2. **Popup UI (popup.html/js/css)**
   - Brukergrensesnitt for konfigurasjon
   - Sanntidsoppdatering av status og statistikk
   - Administrasjon av temaer og innstillinger

3. **Chrome Storage API**
   - Lagrer brukerens temaer og preferanser
   - Synkroniserer data mellom popup og background script

### Permissions

Extension krever følgende tillatelser:
- `storage`: For å lagre brukerpreferanser
- `alarms`: For å kjøre periodiske søk
- `tabs`: For å åpne søk-tabs i bakgrunnen
- `host_permissions`: Tilgang til Google.com for å utføre søk

## ⚙️ Konfigurasjon

### Standard temaer

Extension kommer med 3 forhåndsdefinerte temaer:
- **Teknologi**: nye teknologier, tech news, programming trends
- **Vitenskap**: vitenskapelige oppdagelser, science news
- **Nyheter**: dagens nyheter, breaking news norway

Du kan aktivere, deaktivere, redigere eller slette disse etter behov.

### Søkeintervall

- **Minimum**: 1 minutt
- **Maksimum**: 60 minutter
- **Standard**: 5 minutter

### Søkemotor

Extension bruker Google som standard søkemotor. Dette kan endres i [background.js:4](background.js#L4):

```javascript
const SEARCH_ENGINE_URL = "https://www.google.com/search?q=";
```

## 🐛 Feilsøking

### Extension laster ikke

1. Sjekk at alle filer er på plass
2. Verifiser at `manifest.json` er gyldig JSON
3. Se Chrome extension-logg for feilmeldinger

### Søk utføres ikke

1. Sjekk at roboten er aktivert (grønn indikator)
2. Verifiser at minst ett tema er aktivert
3. Sjekk konsollen for feilmeldinger: Høyreklikk på extension-ikon → "Inspiser popup"

### Tabs lukker ikke automatisk

Dette er normalt oppførsel - tabs lukkes etter 5 sekunder. Du kan justere dette i [background.js:40](background.js#L40):

```javascript
setTimeout(() => {
  chrome.tabs.remove(tab.id).catch(err => {
    console.log('Tab allerede lukket:', err);
  });
}, 5000); // Endre til ønsket tid i millisekunder
```

## 🔒 Personvern

- Extension lagrer kun data lokalt i Chrome Storage
- Ingen data sendes til eksterne servere
- All konfigurasjon og statistikk forblir på din enhet
- Søk utføres gjennom Google som normalt

## 📝 Lisens

Dette prosjektet er laget som et eksempel og kan brukes fritt.

## 🤝 Bidrag

Dette er et grunnleggende rammeverk som kan utvides med:
- Flere søkemotorer (Bing, DuckDuckGo, etc.)
- Eksport av statistikk til CSV/JSON
- Planlagte søk på spesifikke tidspunkter
- Avanserte søkemønstre og filtre
- Integrasjon med andre tjenester

## 📞 Support

Hvis du opplever problemer:
1. Sjekk denne README-filen
2. Se på konsoll-logger i Chrome DevTools
3. Verifiser at alle permissions er gitt

---

**Versjon**: 1.0.0
**Laget med**: Vanilla JavaScript, Chrome Extensions Manifest V3