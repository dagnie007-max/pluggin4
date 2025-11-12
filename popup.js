// Popup script for å håndtere brukergrensesnitt og interaksjoner

let isActive = false;
let topics = [];
let statistics = {};

// DOM elementer
const toggleButton = document.getElementById('toggleButton');
const manualSearchButton = document.getElementById('manualSearchButton');
const statusText = document.getElementById('statusText');
const statusLight = document.getElementById('statusLight');
const intervalInput = document.getElementById('intervalInput');
const topicsList = document.getElementById('topicsList');
const addTopicButton = document.getElementById('addTopicButton');
const addTopicModal = document.getElementById('addTopicModal');
const saveTopicButton = document.getElementById('saveTopicButton');
const cancelTopicButton = document.getElementById('cancelTopicButton');
const newTopicName = document.getElementById('newTopicName');
const newTopicQueries = document.getElementById('newTopicQueries');
const totalSearches = document.getElementById('totalSearches');
const lastSearch = document.getElementById('lastSearch');
const topicStats = document.getElementById('topicStats');

// Last inn status ved oppstart
async function loadStatus() {
  const result = await chrome.storage.local.get(['isActive', 'searchInterval', 'topics', 'statistics']);

  isActive = result.isActive || false;
  topics = result.topics || [];
  statistics = result.statistics || { totalSearches: 0, searchesByTopic: {} };

  if (result.searchInterval) {
    intervalInput.value = result.searchInterval;
  }

  updateUI();
  renderTopics();
  updateStatistics();
}

// Oppdater brukergrensesnitt basert på status
function updateUI() {
  if (isActive) {
    statusText.textContent = 'Status: Aktiv';
    statusLight.classList.add('active');
    toggleButton.textContent = 'Stopp Robot';
    toggleButton.classList.remove('btn-primary');
    toggleButton.classList.add('btn-secondary');
  } else {
    statusText.textContent = 'Status: Inaktiv';
    statusLight.classList.remove('active');
    toggleButton.textContent = 'Start Robot';
    toggleButton.classList.add('btn-primary');
    toggleButton.classList.remove('btn-secondary');
  }
}

// Render temaer
function renderTopics() {
  topicsList.innerHTML = '';

  if (topics.length === 0) {
    topicsList.innerHTML = '<p style="color: #999; text-align: center;">Ingen temaer lagt til ennå</p>';
    return;
  }

  topics.forEach((topic, index) => {
    const topicItem = document.createElement('div');
    topicItem.className = 'topic-item';

    const topicInfo = document.createElement('div');
    topicInfo.className = 'topic-info';

    const topicNameDiv = document.createElement('div');
    topicNameDiv.className = 'topic-name';
    topicNameDiv.textContent = topic.name;

    const topicQueriesDiv = document.createElement('div');
    topicQueriesDiv.className = 'topic-queries';
    topicQueriesDiv.textContent = `${topic.queries.length} søkeord`;

    topicInfo.appendChild(topicNameDiv);
    topicInfo.appendChild(topicQueriesDiv);

    const topicControls = document.createElement('div');
    topicControls.className = 'topic-controls';

    // Toggle switch
    const toggleLabel = document.createElement('label');
    toggleLabel.className = 'toggle-switch';

    const toggleInput = document.createElement('input');
    toggleInput.type = 'checkbox';
    toggleInput.checked = topic.enabled;
    toggleInput.addEventListener('change', () => toggleTopic(index));

    const slider = document.createElement('span');
    slider.className = 'slider';

    toggleLabel.appendChild(toggleInput);
    toggleLabel.appendChild(slider);

    // Delete button
    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-topic';
    deleteButton.textContent = '🗑️';
    deleteButton.addEventListener('click', () => deleteTopic(index));

    topicControls.appendChild(toggleLabel);
    topicControls.appendChild(deleteButton);

    topicItem.appendChild(topicInfo);
    topicItem.appendChild(topicControls);

    topicsList.appendChild(topicItem);
  });
}

// Toggle tema on/off
async function toggleTopic(index) {
  topics[index].enabled = !topics[index].enabled;
  await chrome.storage.local.set({ topics });
  renderTopics();
}

// Slett tema
async function deleteTopic(index) {
  if (confirm(`Er du sikker på at du vil slette temaet "${topics[index].name}"?`)) {
    topics.splice(index, 1);
    await chrome.storage.local.set({ topics });
    renderTopics();
  }
}

// Vis modal for å legge til tema
function showAddTopicModal() {
  addTopicModal.classList.add('show');
  newTopicName.value = '';
  newTopicQueries.value = '';
  newTopicName.focus();
}

// Skjul modal
function hideAddTopicModal() {
  addTopicModal.classList.remove('show');
}

// Lagre nytt tema
async function saveNewTopic() {
  const name = newTopicName.value.trim();
  const queriesText = newTopicQueries.value.trim();

  if (!name || !queriesText) {
    alert('Vennligst fyll ut både temanavn og søkeord');
    return;
  }

  const queries = queriesText.split('\n')
    .map(q => q.trim())
    .filter(q => q.length > 0);

  if (queries.length === 0) {
    alert('Vennligst legg til minst ett søkeord');
    return;
  }

  const newTopic = {
    name,
    queries,
    enabled: true
  };

  topics.push(newTopic);
  await chrome.storage.local.set({ topics });

  renderTopics();
  hideAddTopicModal();
}

// Oppdater statistikk
function updateStatistics() {
  totalSearches.textContent = statistics.totalSearches || 0;

  if (statistics.lastSearch) {
    const date = new Date(statistics.lastSearch);
    lastSearch.textContent = date.toLocaleString('no-NO');
  } else {
    lastSearch.textContent = 'Aldri';
  }

  topicStats.innerHTML = '';

  if (statistics.searchesByTopic && Object.keys(statistics.searchesByTopic).length > 0) {
    const statsTitle = document.createElement('p');
    statsTitle.innerHTML = '<strong>Søk per tema:</strong>';
    topicStats.appendChild(statsTitle);

    Object.entries(statistics.searchesByTopic).forEach(([topic, count]) => {
      const statDiv = document.createElement('div');
      statDiv.className = 'topic-stat';
      statDiv.innerHTML = `<span>${topic}</span><strong>${count}</strong>`;
      topicStats.appendChild(statDiv);
    });
  }
}

// Event listeners
toggleButton.addEventListener('click', async () => {
  isActive = !isActive;

  chrome.runtime.sendMessage({
    action: 'toggleActive',
    isActive: isActive
  }, (response) => {
    if (response && response.success) {
      console.log(response.message);
      updateUI();
    }
  });
});

manualSearchButton.addEventListener('click', async () => {
  manualSearchButton.disabled = true;
  manualSearchButton.textContent = 'Søker...';

  chrome.runtime.sendMessage({ action: 'performManualSearch' }, (response) => {
    if (response && response.success) {
      setTimeout(() => {
        manualSearchButton.disabled = false;
        manualSearchButton.textContent = 'Kjør Søk Nå';
        // Oppdater statistikk etter søk
        setTimeout(loadStatus, 1000);
      }, 2000);
    }
  });
});

intervalInput.addEventListener('change', async () => {
  const interval = parseInt(intervalInput.value);

  if (interval < 1 || interval > 60) {
    alert('Intervall må være mellom 1 og 60 minutter');
    intervalInput.value = 5;
    return;
  }

  chrome.runtime.sendMessage({
    action: 'updateInterval',
    interval: interval
  }, (response) => {
    if (response && response.success) {
      console.log('Intervall oppdatert til', interval, 'minutter');
    }
  });

  await chrome.storage.local.set({ searchInterval: interval });
});

addTopicButton.addEventListener('click', showAddTopicModal);
cancelTopicButton.addEventListener('click', hideAddTopicModal);
saveTopicButton.addEventListener('click', saveNewTopic);

// Lukk modal ved klikk utenfor
addTopicModal.addEventListener('click', (e) => {
  if (e.target === addTopicModal) {
    hideAddTopicModal();
  }
});

// Last inn status ved oppstart
loadStatus();

// Oppdater statistikk hvert 5. sekund
setInterval(() => {
  chrome.storage.local.get(['statistics'], (result) => {
    if (result.statistics) {
      statistics = result.statistics;
      updateStatistics();
    }
  });
}, 5000);
