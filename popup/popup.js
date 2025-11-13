// Default settings
const DEFAULT_SETTINGS = {
  hideLikes: false,
  hideComments: false,
  hideNotifications: false,
  hidePosts: false,
  hidePagination: false,
  hideMessages: false,
  hideFilters: false,
  hideActivity: false
};

// Get all toggle elements
const toggles = {
  hideLikes: document.getElementById('hideLikes'),
  hideComments: document.getElementById('hideComments'),
  hideNotifications: document.getElementById('hideNotifications'),
  hidePosts: document.getElementById('hidePosts'),
  hidePagination: document.getElementById('hidePagination'),
  hideMessages: document.getElementById('hideMessages'),
  hideFilters: document.getElementById('hideFilters'),
  hideActivity: document.getElementById('hideActivity')
};

const statusMessage = document.getElementById('statusMessage');

// Load saved settings
function loadSettings() {
  chrome.storage.sync.get(DEFAULT_SETTINGS, (settings) => {
    Object.keys(toggles).forEach(key => {
      if (toggles[key]) {
        toggles[key].checked = settings[key];
      }
    });
  });
}

// Save settings
function saveSettings(key, value) {
  chrome.storage.sync.set({ [key]: value }, () => {
    showStatusMessage('Settings saved!');

    // Notify content script to update
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0] && tabs[0].url && tabs[0].url.includes('skool.com')) {
        chrome.tabs.sendMessage(tabs[0].id, {
          action: 'updateSettings',
          settings: { [key]: value }
        }).catch(() => {
          // Tab might not have content script loaded yet, that's okay
        });
      }
    });
  });
}

// Show status message
function showStatusMessage(message) {
  statusMessage.textContent = message;
  statusMessage.classList.add('show');

  setTimeout(() => {
    statusMessage.classList.remove('show');
    setTimeout(() => {
      statusMessage.textContent = '';
    }, 300);
  }, 2000);
}

// Add event listeners to all toggles
Object.keys(toggles).forEach(key => {
  if (toggles[key]) {
    toggles[key].addEventListener('change', (e) => {
      saveSettings(key, e.target.checked);
    });
  }
});

// Load settings when popup opens
loadSettings();
