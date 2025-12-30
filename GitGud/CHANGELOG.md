# Changelog

All notable changes to GitGud will be documented in this file.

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
