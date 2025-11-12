// Background script som kjører kontinuerlig og utfører automatiske søk

// Konstanter for konfigurasjon
const DEFAULT_SEARCH_INTERVAL = 5; // minutter mellom hvert søk
const SEARCH_ENGINE_URL = "https://www.google.com/search?q=";

// Initialisering når extension installeres
chrome.runtime.onInstalled.addListener(() => {
  console.log('Automatisk Søkerobot installert');

  // Sett opp standard verdier
  chrome.storage.local.get(['isActive', 'searchInterval', 'topics'], (result) => {
    if (result.isActive === undefined) {
      chrome.storage.local.set({ isActive: false });
    }
    if (!result.searchInterval) {
      chrome.storage.local.set({ searchInterval: DEFAULT_SEARCH_INTERVAL });
    }
    if (!result.topics) {
      chrome.storage.local.set({
        topics: [
          { name: 'Teknologi', queries: ['nye teknologier', 'tech news', 'programming trends'], enabled: true },
          { name: 'Vitenskap', queries: ['vitenskapelige oppdagelser', 'science news'], enabled: false },
          { name: 'Nyheter', queries: ['dagens nyheter', 'breaking news norway'], enabled: false }
        ]
      });
    }
  });
});

// Funksjon som utfører et enkelt søk
async function performSearch(query) {
  try {
    const searchUrl = SEARCH_ENGINE_URL + encodeURIComponent(query);

    // Åpne søket i en ny tab i bakgrunnen
    const tab = await chrome.tabs.create({
      url: searchUrl,
      active: false // Ikke fokuser på taben
    });

    console.log(`Søk utført: "${query}" i tab ${tab.id}`);

    // Lukk taben etter noen sekunder
    setTimeout(() => {
      chrome.tabs.remove(tab.id).catch(err => {
        console.log('Tab allerede lukket:', err);
      });
    }, 5000); // Hold taben åpen i 5 sekunder

    return true;
  } catch (error) {
    console.error('Feil ved søk:', error);
    return false;
  }
}

// Funksjon som velger et tilfeldig tema og søk
async function performRandomSearch() {
  const result = await chrome.storage.local.get(['topics', 'isActive']);

  if (!result.isActive) {
    console.log('Søkerobot er deaktivert');
    return;
  }

  if (!result.topics || result.topics.length === 0) {
    console.log('Ingen temaer konfigurert');
    return;
  }

  // Filtrer ut aktiverte temaer
  const enabledTopics = result.topics.filter(topic => topic.enabled);

  if (enabledTopics.length === 0) {
    console.log('Ingen temaer er aktivert');
    return;
  }

  // Velg et tilfeldig tema
  const randomTopic = enabledTopics[Math.floor(Math.random() * enabledTopics.length)];

  // Velg en tilfeldig søkestreng fra temaet
  const randomQuery = randomTopic.queries[Math.floor(Math.random() * randomTopic.queries.length)];

  console.log(`Utfører søk på tema "${randomTopic.name}": ${randomQuery}`);
  await performSearch(randomQuery);

  // Oppdater statistikk
  updateStatistics(randomTopic.name);
}

// Oppdater søkestatistikk
async function updateStatistics(topicName) {
  const result = await chrome.storage.local.get(['statistics']);
  const stats = result.statistics || { totalSearches: 0, searchesByTopic: {} };

  stats.totalSearches++;
  stats.searchesByTopic[topicName] = (stats.searchesByTopic[topicName] || 0) + 1;
  stats.lastSearch = new Date().toISOString();

  await chrome.storage.local.set({ statistics: stats });
}

// Sett opp alarm for periodiske søk
function setupSearchAlarm(intervalMinutes) {
  // Fjern eksisterende alarm
  chrome.alarms.clear('periodicSearch');

  // Opprett ny alarm
  chrome.alarms.create('periodicSearch', {
    delayInMinutes: intervalMinutes,
    periodInMinutes: intervalMinutes
  });

  console.log(`Søkealarm satt opp med intervall: ${intervalMinutes} minutter`);
}

// Lytt til alarm-hendelser
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'periodicSearch') {
    performRandomSearch();
  }
});

// Lytt til meldinger fra popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'toggleActive') {
    chrome.storage.local.set({ isActive: message.isActive }, () => {
      if (message.isActive) {
        // Start søkerobot
        chrome.storage.local.get(['searchInterval'], (result) => {
          setupSearchAlarm(result.searchInterval || DEFAULT_SEARCH_INTERVAL);
          performRandomSearch(); // Utfør første søk umiddelbart
        });
        sendResponse({ success: true, message: 'Søkerobot aktivert' });
      } else {
        // Stopp søkerobot
        chrome.alarms.clear('periodicSearch');
        sendResponse({ success: true, message: 'Søkerobot deaktivert' });
      }
    });
    return true; // Asynkron respons
  }

  if (message.action === 'updateInterval') {
    chrome.storage.local.set({ searchInterval: message.interval }, () => {
      chrome.storage.local.get(['isActive'], (result) => {
        if (result.isActive) {
          setupSearchAlarm(message.interval);
        }
        sendResponse({ success: true });
      });
    });
    return true;
  }

  if (message.action === 'performManualSearch') {
    performRandomSearch().then(() => {
      sendResponse({ success: true });
    });
    return true;
  }
});

// Start alarm hvis roboten er aktiv ved oppstart
chrome.storage.local.get(['isActive', 'searchInterval'], (result) => {
  if (result.isActive) {
    setupSearchAlarm(result.searchInterval || DEFAULT_SEARCH_INTERVAL);
  }
});
