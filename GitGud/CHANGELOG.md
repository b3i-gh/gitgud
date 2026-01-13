# Changelog

All notable changes to GitGud will be documented in this file.

## [1.3.2] - 2026-01-13

### Added

- Added "Last Session Date" to skill cards in home screen

## [1.3.1] - 2026-01-10

### Changed

- **Monthly Recap Auto-Scroll**: Monthly recap now automatically scrolls to show recent days (today and last week) on app open
- **Improved User Experience**: No more manual scrolling needed to see current activity

### Technical Details

- Added useRef and useEffect to MonthlyRecap component for automatic scroll positioning
- ScrollView now scrolls to end on mount with smooth timing
- Scroll position calculated after component render for accurate positioning

## [1.3.0] - 2026-01-05

### Added

- **Monthly Activity Recap**: Visual calendar showing session activity for the last 30 days
- **Session History Tracking**: Complete history of all completed sessions with timestamps
- **Activity Visualization**: GitHub-style activity grid with colored squares for each session
- **Category-based Icons**: Each session square shows the skill's category icon and color
- **Sample Data File**: Added sample-skills-data.json for testing import functionality

### Changed

- **Compact Skill Cards**: Reduced vertical padding and margins for more efficient space usage
- **Improved Card Layout**: Session count and progress bar now displayed on the same line
- **Removed Redundant Text**: Removed "Completed" text badge from skill cards
- **Sport Icon Updated**: Changed from football to dumbbell (fitness-center) icon
- **Enhanced Data Model**: Skills now store complete session history array with dates and timestamps

### Technical Details

- Created MonthlyRecap component with horizontal scrolling for 30-day view
- Session history stored as array of objects: `{ date: ISO string, timestamp: number }`
- Backward compatible with existing skill data (sessionHistory defaults to empty array)
- Optimized column width and font sizes for 30-day display
- Export format updated to version 1.3

## [1.2.2] - 2025-12-30

### Added

- **Session Notes Feature**: Add textual notes during practice sessions
- **Note Input in Timer**: Text field to write notes while session is in progress
- **Session Completion Note Prompt**: Alert with note input after session ends
- **Notes History Display**: View all session notes with timestamps in skill detail screen
- **Notes Storage**: Notes saved with session datetime as key in skill data structure
- **Notes in Data Schema**: Updated skill schema to include notes object

### Changed

- Timer component now accepts and passes session notes to completion handler
- SkillContext `completeSession` method updated to accept and store notes
- Session completion flow includes note editing capability
- Skill detail screen displays chronological list of session notes

### Technical Details

- Notes stored as key-value pairs (ISO datetime → note text)
- Notes displayed in reverse chronological order
- Alert.prompt used for post-session note input
- MultiLine text input in Timer component for note taking

## [1.2.0] - 2025-12-30

### Added

- **Background Timer Service**: Timer now continues running even when screen is off or app is in background
- **Persistent Notifications**: Live countdown notifications showing timer progress
- **Completion Notifications**: Alert when practice sessions complete
- **Android Permissions**: Added FOREGROUND_SERVICE, POST_NOTIFICATIONS, and WAKE_LOCK permissions
- **iOS Background Modes**: Support for remote notifications in background
- **Background Timer Utility**: New `backgroundTimer.js` service for managing timer state across app lifecycle
- **Notification Permissions Helper**: User-friendly permission request flow

### Changed

- Timer component now uses background timer service instead of simple setInterval
- Updated app.json with notification plugin configuration
- Enhanced timer reliability and accuracy

### Technical Details

- Uses `expo-notifications` for persistent notification display
- Uses `expo-task-manager` for background task management
- Monitors app state changes to maintain timer accuracy
- Handles pause/resume correctly across foreground/background transitions

## [1.1.0] - 2025-01-10

### Features

- Core skill tracking functionality
- Practice session timer
- Progress visualization
- Settings and data export
- Sound effects and haptic feedback

## [1.0.0] - 2024-12-21

### Initial Release

- Basic skill tracking
- Session timer
- Progress tracking
- Export/import functionality
- Full documentation
