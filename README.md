# Skool Productivity Chrome Extension

A Chrome extension that helps you stay focused on Skool.com by hiding distracting elements like likes, comments, notifications, and community posts.

## Features

- **Hide Like Counts**: Remove like counts from posts to reduce social validation pressure
- **Hide Comment Counts**: Remove comment counts from posts
- **Hide Notification Badge**: Remove the notification indicator to avoid interruptions
- **Hide Community Posts**: Hide the entire post list wrapper to focus on course content
- **Hide Pagination**: Remove bottom page navigation
- **Hide Messages Button**: Remove the chat/messages button to minimize distractions
- **Hide Filter Chips**: Hide the filter chips above posts for a cleaner view
- **Hide Activity Labels**: Hide "new comment" indicators and recent activity labels

Each feature can be toggled individually through the extension popup.

## Installation

### Load Unpacked Extension (Developer Mode)

1. Open Google Chrome
2. Navigate to `chrome://extensions/`
3. Enable **Developer mode** (toggle in top-right corner)
4. Click **Load unpacked**
5. Select the `skool-productivity-chrome-extension` folder
6. The extension icon should appear in your Chrome toolbar

## Usage

1. Visit any Skool.com community
2. Click the Skool Productivity extension icon in your toolbar
3. Toggle the features you want to hide:
   - ☐ Hide Like Counts
   - ☐ Hide Comment Counts
   - ☐ Hide Notification Badge
   - ☐ Hide Community Posts
   - ☐ Hide Pagination
   - ☐ Hide Messages Button
   - ☐ Hide Filter Chips
   - ☐ Hide Activity Labels
4. Settings are automatically saved and synced across your Chrome browsers

## File Structure

```
skool-productivity-chrome-extension/
├── .gitattributes         # Git configuration
├── .gitignore             # Git ignore rules
├── LICENSE                # MIT License
├── README.md              # Main documentation
├── CHANGELOG.md           # Version history
├── manifest.json          # Extension configuration (Manifest V3)
├── icons/                 # Extension icons
│   ├── icon16.png        # 16x16 toolbar icon
│   ├── icon48.png        # 48x48 management icon
│   └── icon128.png       # 128x128 store icon
├── popup/                 # Extension popup UI
│   ├── popup.html        # Popup structure
│   ├── popup.css         # Popup styling
│   └── popup.js          # Popup logic & settings
└── content/               # Content scripts
    ├── content.js        # Main hiding logic with MutationObserver
    └── styles.css        # CSS injection rules
```

## Technical Details

- **Manifest Version**: V3 (latest Chrome extension standard)
- **Permissions**:
  - `storage` - Save user preferences
  - `activeTab` - Access current Skool.com tab
- **Host Permissions**: `*://*.skool.com/*`
- **Content Script Injection**: Runs at `document_start` to prevent visual flicker
- **Dynamic Content Handling**: Uses MutationObserver for elements loaded after page load

## CSS Classes Targeted

The extension hides elements using these Skool.com CSS classes:

- Like counts: `.styled__LikesCount-sc-e4ns84-3`
- Comment counts: `.styled__CommentsCount-sc-e4ns84-4`
- Notification badge: `.styled__NotificationsIconButton-sc-kvqul9-0`
- Post list wrapper: `.styled__PostListWrapper-sc-pcfnkc-18`
- Pagination: `.styled__DesktopPaginationWrapper-sc-4zz1jl-0`
- Messages button: `.styled__ChatNotificationsIconButton-sc-14ipnak-0`
- Filter chips: `.styled__ChipFilterChips-sc-11yq66p-1`
- Activity labels: `.styled__RecentActivityLabel-sc-vh0utx-9`

## Future Enhancements

Planned features for future versions:

- Hide points/level indicators on user avatars
- Hide Leaderboard tab from navigation
- Keyboard shortcuts for quick toggle (e.g., `Ctrl+Shift+F`)
- "Focus Mode" preset that hides everything at once
- Whitelist specific communities
- Custom CSS injection for advanced users

## Troubleshooting

### Extension not working?

1. Make sure you're on a Skool.com page (extension only works on `*.skool.com`)
2. Try refreshing the page after toggling settings
3. Check if Developer mode is still enabled in `chrome://extensions/`

### Elements not hiding correctly?

Skool.com may have updated their CSS classes. To fix:

1. Right-click the element you want to hide → Inspect
2. Find the CSS class name in DevTools
3. Update the class name in [content/styles.css](content/styles.css)
4. Reload the extension in `chrome://extensions/`

## Privacy

This extension:
- ✅ Does NOT collect any data
- ✅ Does NOT track your browsing
- ✅ Only runs on Skool.com pages
- ✅ Stores settings locally using Chrome's sync storage
- ✅ Does NOT communicate with external servers

## Development

### Making Changes

1. Edit the relevant files
2. Go to `chrome://extensions/`
3. Click the refresh icon on the extension card
4. Refresh any open Skool.com tabs

### Adding New Features

1. Identify the CSS class/element to hide
2. Add the selector to `SELECTORS` in [content/content.js](content/content.js)
3. Add a body class mapping to `BODY_CLASSES`
4. Add the CSS rule in [content/styles.css](content/styles.css)
5. Add a toggle in [popup/popup.html](popup/popup.html)
6. Update default settings in both `popup.js` and `content.js`

## License

Free to use and modify for personal use.

## Support

If you encounter issues or have feature requests, please check:
- The Troubleshooting section above
- Verify your Chrome version supports Manifest V3
- Ensure Skool.com hasn't changed their CSS structure

---

**Built with focus in mind** 🎯
