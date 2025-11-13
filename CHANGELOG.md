# Changelog

## [1.0.3] - 2024-11-13

### Added
- **Hide Activity Labels**: New toggle to hide "new comment" indicators and recent activity labels (`.styled__RecentActivityLabel-sc-vh0utx-9`)

### Files Modified
- `content/styles.css` - Added activity labels CSS rule
- `content/content.js` - Added hideActivity setting
- `popup/popup.html` - Added Activity Labels toggle
- `popup/popup.js` - Added hideActivity to settings
- `README.md` - Updated documentation

---

## [1.0.2] - 2024-11-13

### Added
- **Hide Filter Chips**: New toggle to hide the filter chips above posts (`.styled__ChipFilterChips-sc-11yq66p-1`)

### Files Modified
- `content/styles.css` - Added filter chips CSS rule
- `content/content.js` - Added hideFilters setting
- `popup/popup.html` - Added Filter Chips toggle
- `popup/popup.js` - Added hideFilters to settings
- `README.md` - Updated documentation

---

## [1.0.1] - 2024-11-13

### Changed
- **Post Hiding**: Updated to hide entire post list wrapper (`.styled__PostListWrapper-sc-pcfnkc-18`) instead of individual post cards for more comprehensive hiding

### Added
- **Hide Messages Button**: New toggle to hide the chat/messages button (`.styled__ChatNotificationsIconButton-sc-14ipnak-0`)

### Files Modified
- `content/styles.css` - Updated CSS selectors
- `content/content.js` - Added hideMessages setting and updated post selector
- `popup/popup.html` - Added Messages Button toggle
- `popup/popup.js` - Added hideMessages to settings
- `README.md` - Updated documentation with new features

---

## [1.0.0] - 2024-11-13

### Initial Release
- Hide Like Counts
- Hide Comment Counts
- Hide Notification Badge
- Hide Community Posts
- Hide Pagination
- Chrome Manifest V3 support
- Persistent settings with sync storage
- Clean popup UI with toggles
