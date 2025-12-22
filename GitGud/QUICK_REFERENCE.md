# GitGud - Quick Reference Card

## 🚀 Start the App

```bash
cd d:\dev\gitgud\GitGud
npm start
# Press 'a' (Android), 'i' (iOS), or 'w' (web)
```

## 🗂️ File Structure

```
app/                    # Screens
├── index.js           # Home
├── skill-detail.js    # Detail + Timer
├── settings.js        # Settings
└── _layout.js         # Navigation

src/components/        # UI Parts
├── SkillCard.js
├── AddSkillModal.js
└── Timer.js

src/context/           # State
└── SkillContext.js

src/utils/             # Helpers
├── constants.js
├── helpers.js
└── dataSchema.js
```

## 📱 User Quick Guide

| Action     | Steps                                        |
| ---------- | -------------------------------------------- |
| Add Skill  | Tap **+** → Fill form → Tap "Add Skill"      |
| Train      | Tap skill card → Tap "Start Session" → Wait  |
| Backup     | Tap **⚙️** → Tap "Export Data"               |
| Restore    | Tap **⚙️** → Tap "Import Data" → Choose file |
| Delete All | Tap **⚙️** → Tap "Clear All Data" → Confirm  |

## 💻 Developer Quick Guide

### Add a Skill Programmatically

```javascript
const { addSkill } = useSkills();
addSkill({
  name: "React",
  sessionDuration: 30,
  requiredSessions: 20,
});
```

### Access Skills

```javascript
const { skills } = useSkills();
skills.forEach((skill) => console.log(skill.name));
```

### Update Progress

```javascript
const { completeSession } = useSkills();
completeSession(skillId);
```

### Get Progress %

```javascript
const { getSkillProgress } = useSkills();
const progress = getSkillProgress(skillId); // 0-100
```

## 🎨 Colors

| Use     | Hex     | Name       |
| ------- | ------- | ---------- |
| Primary | #3498db | Light Blue |
| Dark    | #2c3e50 | Navy       |
| Success | #27ae60 | Green      |
| Warning | #f39c12 | Orange     |
| Danger  | #e74c3c | Red        |
| BG      | #f5f5f5 | Light      |

## 📚 Documentation Files

| File             | Purpose        |
| ---------------- | -------------- |
| INDEX.md         | Navigation hub |
| README.md        | Full guide     |
| QUICKSTART.md    | 5-min setup    |
| ARCHITECTURE.md  | Design docs    |
| TESTING_GUIDE.md | Test checklist |
| DEV_NOTES.md     | Dev guide      |

## 🔧 Common Tasks

### Change Colors

Edit `src/utils/constants.js` `COLORS` object

### Add More Icons

Edit `getSkillIcon()` in `src/utils/helpers.js`

### Change Timer Duration Format

Edit `formatTime()` in `src/utils/helpers.js`

### Customize Default Values

Edit `src/utils/constants.js` `DEFAULTS` object

## 📊 Data Structure

```javascript
{
  id: "1234567890",
  name: "React Native",
  sessionDuration: 30,        // minutes
  requiredSessions: 20,
  completedSessions: 5,
  createdDate: "2024-12-21...",
  lastSessionDate: "2024-12-21...",
  completed: false
}
```

## ⚡ Navigation

```
Home (index.js)
  ├→ Skill Card → Detail (skill-detail.js)
  ├→ + Button → Add Modal
  └→ ⚙️ Button → Settings (settings.js)
```

## 🐛 Troubleshooting

| Issue           | Fix                 |
| --------------- | ------------------- |
| App won't start | `npm start --clear` |
| Data lost       | Check AsyncStorage  |
| Timer broken    | Check duration > 0  |
| Import fails    | Verify JSON format  |

## 📦 Key Dependencies

```json
{
  "expo": "54.0.30",
  "expo-router": "6.0.21",
  "react-native": "0.81.5",
  "@react-native-async-storage/async-storage": "2.2.0",
  "expo-file-system": "19.0.21",
  "expo-sharing": "14.0.8",
  "@expo/vector-icons": "15.0.3"
}
```

## 🎯 Current Features

- ✅ Add/edit/delete skills
- ✅ Progress tracking
- ✅ Session timer
- ✅ Data export/import
- ✅ Responsive UI
- ✅ Data persistence
- ✅ Error handling

## 🚀 Future Ideas

- Notifications
- Charts/statistics
- Achievements/badges
- Session notes
- Dark mode
- Cloud sync

## 📝 File Sizes

| File            | Lines | Purpose       |
| --------------- | ----- | ------------- |
| SkillContext.js | 100+  | State mgmt    |
| index.js        | 80+   | Home screen   |
| skill-detail.js | 150+  | Detail screen |
| settings.js     | 200+  | Settings      |
| Timer.js        | 120+  | Timer UI      |
| helpers.js      | 80+   | Utilities     |

## 🔐 Data Storage

- **Location**: Device AsyncStorage
- **Format**: JSON
- **Backup**: Manual export to file
- **Restore**: Manual import from file
- **Limit**: Device storage capacity

## ✅ Verification Checklist

- [ ] App starts
- [ ] Can add skill
- [ ] Can view detail
- [ ] Timer works
- [ ] Can export data
- [ ] Can import data
- [ ] Progress updates
- [ ] Data persists

## 🎓 Code Patterns Used

- **React Hooks**: useState, useEffect, useContext
- **Context API**: Global state management
- **Custom Hooks**: useSkills()
- **FlatList**: Efficient list rendering
- **StyleSheet**: Optimized styling
- **Try-catch**: Error handling
- **Async/await**: Async operations

## 📞 Quick Help

**Can't find something?**
→ Check [INDEX.md](INDEX.md)

**Want to run it?**
→ Check [QUICKSTART.md](QUICKSTART.md)

**Need details?**
→ Check [README.md](README.md)

**Want to code?**
→ Check [DEV_NOTES.md](DEV_NOTES.md)

**Need to test?**
→ Check [TESTING_GUIDE.md](TESTING_GUIDE.md)

---

**Keep improving, one skill at a time!** 🚀
