# GitGud Quick Start Guide

## What is GitGud?

GitGud is a skill tracking app that helps you master new abilities by breaking learning into manageable 30-minute (or custom duration) sessions. Track your progress visually and celebrate when you reach your goals!

## Quick Start (5 minutes)

### 1. Start the App

```bash
cd GitGud
npm start
```

Then scan the QR code with Expo Go app on your phone, or press `a` for Android or `i` for iOS simulator.

### 2. Add Your First Skill

- Tap the **+** button
- Enter: "React Native"
- Session Duration: 30 minutes
- Required Sessions: 20
- Tap "Add Skill"

### 3. Start Training

- Tap the skill card
- Tap "Start Session"
- The timer will count down
- When done or time's up, the session auto-completes

### 4. Track Progress

- Watch your progress bar fill up
- See completed sessions: "5/20"
- Move to "Completed" list when you hit 100%

## Main Views

### 📱 Home Screen (index.js)

- **Top-right +**: Add new skill
- **Top-right ⚙️**: Settings & backup
- **Skill Cards**: Tap to train

### 🎓 Skill Detail (skill-detail.js)

- Progress bar with percentage
- Session count
- Creation date & last session date
- Interactive timer with play/pause/stop

### ⚙️ Settings (settings.js)

- **Export**: Save skills as JSON
- **Import**: Load skills from file
- **Stats**: See total skills, completed, in progress
- **Clear All**: Nuclear option (careful!)

## Core Components

| Component     | Purpose                              |
| ------------- | ------------------------------------ |
| SkillCard     | Displays skill summary with progress |
| AddSkillModal | Form to create new skills            |
| Timer         | Interactive session timer            |
| SkillContext  | Global state & AsyncStorage          |

## App Architecture

```
Global State (SkillContext)
    ↓
Skills Array → AsyncStorage
    ↓
Components consume via useSkills()
```

## File Structure Explained

```
app/                          # Screens (expo-router)
├── _layout.js               # Navigation setup
├── index.js                 # Home page
├── skill-detail.js          # Training page
└── settings.js              # Backup/restore

src/components/              # Reusable UI pieces
├── SkillCard.js             # Card UI
├── AddSkillModal.js         # Add skill form
└── Timer.js                 # Countdown timer

src/context/                 # State management
└── SkillContext.js          # Global skills state

src/utils/                   # Helpers
├── helpers.js               # Date/time/icon helpers
└── dataSchema.js            # Data validation
```

## Data Flow

### Adding a Skill

1. User fills form in AddSkillModal
2. Calls `addSkill()` from context
3. Context saves to AsyncStorage
4. Home screen re-renders with new skill

### Completing a Session

1. User starts timer on detail screen
2. Timer counts down
3. When reaches 0, calls `completeSession()`
4. Context updates skill data
5. Progress bar increments
6. If 100%, skill marked as completed

## Customization Ideas

### Change App Colors

Edit these in any component's `StyleSheet.create()`:

- `#2c3e50` - Dark blue (headers)
- `#3498db` - Light blue (primary)
- `#27ae60` - Green (success/completed)
- `#e74c3c` - Red (danger)

### Add New Features

- Session notes: Add `notes` field to skill object
- Reminders: Use `expo-notifications`
- Dark mode: Wrap app in theme context
- Sound: Use `expo-audio` for timer sounds

### Modify Timer

Change in `Timer.js`:

- Progress visualization (circle → linear)
- Sound on completion
- Haptic feedback

## Common Tasks

### How to change session duration?

Users enter it in the form. You can set defaults in `AddSkillModal.js`.

### How to export data manually?

Open Settings → Export Data. A JSON file downloads.

### How to add more icons?

Edit `getSkillIcon()` in `src/utils/helpers.js` and add more keyword mappings.

### How to change colors?

Find color hex codes in component StyleSheets and replace them.

## Troubleshooting Checklist

- ✅ Timer not working? Check `sessionDuration > 0`
- ✅ Data lost on app close? Ensure AsyncStorage initialized
- ✅ Can't import? File must be valid JSON with `skills` array
- ✅ Icons look weird? Check `name` prop in `<MaterialIcons>`

## Next Steps to Enhance

1. **Add notifications** when sessions due
2. **Add charts** showing weekly progress
3. **Add achievements** for milestones
4. **Add session notes** to record learnings
5. **Add themes** (dark mode, colors)

## Key Concepts

| Concept          | Meaning                           |
| ---------------- | --------------------------------- |
| **Context API**  | Global state without Redux        |
| **AsyncStorage** | Simple persistent storage         |
| **expo-router**  | File-based routing (like Next.js) |
| **Hooks**        | `useSkills()` for accessing state |
| **Progress**     | `(completed / required) × 100`    |

---

**Pro Tip**: Export your data regularly as backup! 💾

**Remember**: The best time to learn a skill was yesterday, the next best time is now! 🚀
