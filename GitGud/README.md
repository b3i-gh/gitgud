# GitGud - Skill Tracker App

**Version 1.3.1**

A React Native mobile app built with Expo for tracking your skill development journey. Master new skills by breaking them into manageable sessions and monitoring your progress.

## Features

- 📚 **Skill Management**: Add skills with custom session durations and required session counts
- ⏱️ **Session Timer**: Track training sessions with an interactive timer
- 📊 **Progress Tracking**: Visual progress bars showing your learning journey
- � **Monthly Activity Recap**: GitHub-style visualization of your last 30 days of sessions
- 📈 **Session History**: Complete tracking of all completed sessions with timestamps
- 💾 **Data Persistence**: Automatic saving with AsyncStorage
- 📤 **Export/Import**: Backup and restore your skills as JSON
- 🎯 **Smart Organization**: Completed skills automatically move to the end of the list
- 📱 **Responsive Design**: Beautiful UI optimized for mobile devices
- 🎨 **Category Colors**: Visual distinction with color-coded skill categories

## Project Structure

```
GitGud/
├── app/
│   ├── _layout.js          # Root navigation layout
│   ├── index.js            # Main home screen
│   ├── skill-detail.js     # Skill details and timer screen
│   └── settings.js         # Settings and data management
├── src/
│   ├── components/
│   │   ├── SkillCard.js    # Individual skill card component
│   │   ├── AddSkillModal.js # Modal for adding new skills
│   │   ├── MonthlyRecap.js # 30-day activity visualization
│   │   └── Timer.js        # Session timer component
│   ├── context/
│   │   └── SkillContext.js # Global state management with AsyncStorage
│   └── utils/
│       ├── helpers.js      # Utility functions
│       └── dataSchema.js   # Data validation and schema
├── sample-skills-data.json # Sample data for testing import
└── package.json
```

## Installation & Setup

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI (install globally: `npm install -g expo-cli`)

### Steps

1. **Navigate to the project directory**

```bash
cd GitGud
```

2. **Install dependencies**

```bash
npm install
```

3. **Start the app**

```bash
npm start
```

4. **Run on your device**
   - **Android**: Press `a` in the terminal or scan QR code with Android device
   - **iOS**: Press `i` in the terminal or scan QR code with iPhone
   - **Web**: Press `w` in the terminal

## Usage Guide

### Adding a New Skill

1. Tap the **+** button in the top-right corner
2. Enter skill name, session duration (in minutes), and required sessions
3. Tap "Add Skill" to create

### Training a Skill

1. Tap any skill card in the main list
2. View your progress and skill details
3. Tap "Start Session" to begin a training session
4. Use **Pause/Resume** to control the timer
5. When the timer reaches zero, the session automatically completes
6. Tap **Stop** to manually end the session

### Managing Your Data

1. Tap the **⚙️** button in the top-right corner
2. **Export Data**: Save your skills to a JSON file for backup
3. **Import Data**: Restore skills from a previously exported JSON file
4. **Clear All Data**: Permanently delete all skills (use with caution!)

## Data Schema

### Exported JSON Format

```json
{
  "version": "1.3",
  "exportDate": "2026-01-05T12:00:00.000Z",
  "skills": [
    {
      "id": "1234567890",
      "name": "React Native",
      "sessionDuration": 30,
      "requiredSessions": 20,
      "completedSessions": 5,
      "createdDate": "2024-12-21T12:00:00.000Z",
      "lastSessionDate": "2024-12-21T14:30:00.000Z",
      "completed": false,
      "category": "study",
      "sessionHistory": [
        {
          "date": "2024-12-21T14:30:00.000Z",
          "timestamp": 1703169000000
        }
      ]
    }
  ]
}
```

## Key Dependencies

- **expo-router**: File-based routing system
- **@react-native-async-storage/async-storage**: Local data persistence
- **expo-file-system**: File system access for export/import
- **expo-sharing**: Share files with other apps
- **expo-document-picker**: Select files for import
- **@expo/vector-icons**: Material Design icons

## Features Explanation

### Progress Calculation

Progress is calculated as: `(completedSessions / requiredSessions) × 100%`

Skills automatically move to the "completed" section when progress reaches 100%.

### Smart Icon System

Skills get contextual icons based on their categories:

- Sport: 💪 Dumbbell icon (fitness-center)
- Study: 📚 School icon
- Work: 💼 Work icon
- Self-improvement: 📈 Trending up icon
- Games: 🎮 Sports esports icon

Fallback icons for skills without categories:

- Code-related: 💻 Terminal icon
- Design: 🎨 Palette icon
- Writing: ✏️ Edit icon
- Language: 🎤 Mic icon
- Music: 🎵 Music note icon
- Math: 🔢 Calculate icon
- And more...

### Session Tracking

- Each completed session increments the session counter
- Last session date is automatically recorded
- Complete session history is stored with timestamps
- Sessions can be paused, resumed, or stopped mid-training
- 30-day activity recap shows visual history at a glance

## Customization

### Changing Colors

Edit the color values in component styles (e.g., `#3498db` for blue, `#27ae60` for green)

### Adding New Icon Mappings

Update the `getSkillIcon()` function in `src/utils/helpers.js` with additional keywords

### Adjusting Session Duration Display

Modify the `formatTime()` function in `src/utils/helpers.js`

## Troubleshooting

### Data not persisting?

- Ensure AsyncStorage has proper permissions
- Check if the app has storage permissions (especially on Android)

### Export/Import not working?

- Verify file system permissions
- Ensure valid JSON format when importing

### Timer not starting?

- Check that session duration is greater than 0
- Ensure the skill data is valid

## Future Enhancements

Potential features for future versions:

- 📈 Advanced analytics and charts
- 🔔 Session reminders and notifications
- 🏆 Achievement badges and streaks
- 📝 Session notes and reflections
- 📱 Cloud sync across devices
- 🎨 Custom themes
- 📊 Detailed statistics and insights
- 🗓️ Custom date range for activity recap

## License

This project is open source and available under the MIT License.

## Support

For issues or feature requests, please create an issue in the project repository.

---

**Remember**: Keep improving, one skill at a time! 🚀
