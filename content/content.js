// CSS class selectors for Skool.com elements
const SELECTORS = {
  likes: '.styled__LikesCount-sc-e4ns84-3',
  comments: '.styled__CommentsCount-sc-e4ns84-4',
  notifications: '.styled__NotificationsIconButton-sc-kvqul9-0',
  posts: '.styled__PostListWrapper-sc-pcfnkc-18',
  pagination: '.styled__DesktopPaginationWrapper-sc-4zz1jl-0',
  messages: '.styled__ChatNotificationsIconButton-sc-14ipnak-0',
  filters: '.styled__ChipFilterChips-sc-11yq66p-1',
  activity: '.styled__RecentActivityLabel-sc-vh0utx-9'
};

// Map settings keys to body class names
const BODY_CLASSES = {
  hideLikes: 'skool-productivity-hide-likes',
  hideComments: 'skool-productivity-hide-comments',
  hideNotifications: 'skool-productivity-hide-notifications',
  hidePosts: 'skool-productivity-hide-posts',
  hidePagination: 'skool-productivity-hide-pagination',
  hideMessages: 'skool-productivity-hide-messages',
  hideFilters: 'skool-productivity-hide-filters',
  hideActivity: 'skool-productivity-hide-activity'
};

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

// Current settings cache
let currentSettings = { ...DEFAULT_SETTINGS };

// Apply settings to the page
function applySettings(settings) {
  currentSettings = { ...currentSettings, ...settings };

  // Apply body classes based on settings
  Object.keys(BODY_CLASSES).forEach(key => {
    if (currentSettings[key]) {
      document.body.classList.add(BODY_CLASSES[key]);
    } else {
      document.body.classList.remove(BODY_CLASSES[key]);
    }
  });
}

// Initialize the extension
function init() {
  // Load settings from storage
  chrome.storage.sync.get(DEFAULT_SETTINGS, (settings) => {
    applySettings(settings);
  });

  // Set up MutationObserver to handle dynamically loaded content
  const observer = new MutationObserver((mutations) => {
    // Debounce the re-application of settings
    debounce(() => {
      applySettings(currentSettings);
    }, 100)();
  });

  // Start observing the document for changes
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

  // Listen for messages from popup
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === 'updateSettings') {
      applySettings(message.settings);
    }
  });
}

// Debounce helper function
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Also run immediately if document is already loaded
if (document.body) {
  init();
}
