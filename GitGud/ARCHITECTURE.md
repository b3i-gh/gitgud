# GitGud - Visual Architecture & Flow Guide

## App Architecture Diagram

```
┌─────────────────────────────────────────────────────────┐
│                     GitGud App                          │
│                  (React Native + Expo)                  │
└─────────────────────────────────────────────────────────┘
                            │
                            ↓
        ┌───────────────────────────────────────┐
        │      app/_layout.js (Root Layout)     │
        │                                       │
        │  • GestureHandlerRootView            │
        │  • SkillProvider (Context)           │
        │  • Stack Navigation (expo-router)    │
        └───────────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
        ↓                   ↓                   ↓
    ┌───────┐           ┌────────┐         ┌──────────┐
    │ Home  │           │ Detail │         │ Settings │
    │Screen │           │ Screen │         │ Screen   │
    │       │           │        │         │          │
    │ index │           │ skill- │         │settings  │
    │ .js   │           │detail  │         │.js       │
    │       │           │.js     │         │          │
    └───────┘           └────────┘         └──────────┘
```

## State Management Flow

```
┌──────────────────────────────────┐
│   SkillContext (src/context/)    │
│                                  │
│  • skills state                  │
│  • loading state                 │
│  • CRUD functions               │
│    - addSkill()                 │
│    - updateSkill()              │
│    - completeSession()          │
│    - deleteSkill()              │
└──────────────────────────────────┘
           │
           ↓ useSkills() hook
┌──────────────────────────────────┐
│      React Components            │
│                                  │
│  • Home (index.js)               │
│  • SkillCard (component)         │
│  • AddSkillModal (component)     │
│  • SkillDetail (skill-detail.js) │
│  • Timer (component)             │
│  • Settings (settings.js)        │
└──────────────────────────────────┘
           │
           ↓
┌──────────────────────────────────┐
│    AsyncStorage API              │
│    (@react-native-async-storage)│
│                                  │
│  Persistent: skills JSON         │
└──────────────────────────────────┘
           │
           ↓
┌──────────────────────────────────┐
│  Device Local Storage            │
│  (Android/iOS/Web)               │
└──────────────────────────────────┘
```

## User Flow Diagram

```
                    ┌──────────────┐
                    │  Start App   │
                    └──────┬───────┘
                           │
                           ↓
                    ┌──────────────┐
                    │  Home Screen │
                    └──────┬───────┘
                           │
           ┌───────────────┼───────────────┐
           │               │               │
           ↓               ↓               ↓
        ┌─────┐      ┌─────────┐    ┌──────────┐
        │ + Btn│      │Skill    │    │⚙️Settings│
        │      │      │Card     │    │Button    │
        └─────┘      └─────────┘    └──────────┘
           │               │               │
           ↓               ↓               ↓
      ┌────────────┐  ┌──────────┐   ┌─────────────┐
      │Add Skill   │  │Detail    │   │Settings     │
      │Modal       │  │Screen    │   │Screen       │
      │            │  │          │   │             │
      │ Name       │  │Progress  │   │Export       │
      │ Duration   │  │Stats     │   │Import       │
      │ Sessions   │  │          │   │Clear All    │
      │            │  │Timer     │   │             │
      └─────┬──────┘  └─────┬────┘   └──────┬──────┘
            │               │               │
            ↓               ↓               ↓
      ┌──────────┐    ┌──────────┐   ┌──────────┐
      │Skill     │    │Session   │   │Backup/   │
      │Created   │    │Complete? │   │Restore   │
      └──────────┘    └──────────┘   └──────────┘
```

## Component Tree

```
_layout.js (Root)
├── GestureHandlerRootView
└── SkillProvider (Context)
    └── Stack Navigator
        ├── index.js (Home Screen)
        │   ├── Header
        │   │   ├── Title
        │   │   ├── + Button (Add)
        │   │   └── ⚙️ Button (Settings)
        │   ├── FlatList
        │   │   └── SkillCard[] (Repeating)
        │   │       ├── Icon
        │   │       ├── Title
        │   │       ├── Date
        │   │       ├── Sessions Badge
        │   │       └── Progress Bar
        │   └── AddSkillModal
        │       ├── Header
        │       ├── Form
        │       │   ├── TextInput (Name)
        │       │   ├── TextInput (Duration)
        │       │   └── TextInput (Sessions)
        │       └── Buttons
        │           ├── Cancel
        │           └── Add Skill
        │
        ├── skill-detail.js (Detail Screen)
        │   ├── Header Card
        │   │   ├── Skill Name
        │   │   ├── Progress Bar
        │   │   └── Stats Grid
        │   ├── Dates Section
        │   │   ├── Started Date
        │   │   └── Last Session Date
        │   └── Timer Section
        │       └── Timer Component
        │           ├── Display (not started)
        │           │   ├── Icon
        │           │   ├── Duration
        │           │   └── Start Button
        │           └── Display (running)
        │               ├── Countdown
        │               ├── Progress %
        │               ├── Pause Button
        │               └── Stop Button
        │
        └── settings.js (Settings Screen)
            ├── Section 1 (Data Management)
            │   ├── Export Button
            │   └── Import Button
            ├── Section 2 (App Info)
            │   └── Stats Card
            │       ├── Total Skills
            │       ├── Completed
            │       └── In Progress
            └── Section 3 (Danger Zone)
                └── Clear All Button
```

## Data Flow: Adding a Skill

```
User Input
    │
    ↓
AddSkillModal
    │
    ├─ Validate Input
    │   ├─ Check name not empty
    │   ├─ Check duration > 0
    │   └─ Check sessions > 0
    │
    ↓
SkillContext.addSkill()
    │
    ├─ Create skill object
    │   ├─ id = Date.now()
    │   ├─ name = user input
    │   ├─ sessionDuration = user input
    │   ├─ requiredSessions = user input
    │   ├─ completedSessions = 0
    │   ├─ createdDate = now
    │   ├─ lastSessionDate = null
    │   └─ completed = false
    │
    ├─ Update state
    │
    ↓
AsyncStorage.setItem()
    │
    ↓
Persistent Storage
    │
    ↓
Component Re-render
    │
    ↓
SkillCard Appears in List
```

## Data Flow: Completing a Session

```
User taps "Start Session"
    │
    ↓
Timer starts countdown
    │
    ├─ Updates every 1 second
    ├─ Shows remaining time
    └─ Shows progress %
    │
    ↓ [When timer reaches 0 or user completes]
Timer triggers onComplete()
    │
    ↓
SkillContext.completeSession()
    │
    ├─ Find skill by ID
    ├─ Increment completedSessions
    ├─ Set lastSessionDate = now
    ├─ Check if completed (sessions ≥ required)
    ├─ Set completed flag
    │
    ↓
AsyncStorage.setItem()
    │
    ↓
State updated
    │
    ↓
Show Alert
    │
    └─ "Session Complete!" or "Skill Complete! 🎉"
    │
    ↓
Components re-render
    │
    ├─ Progress bar updates
    ├─ Session counter updates
    ├─ Last session date updates
    └─ If completed: moves to bottom of list
```

## Navigation Routes (expo-router)

```
/
├── index.js → Home Screen
├── skill-detail?skillId=xxx → Detail Screen
└── settings → Settings Screen
```

## Color Theme

```
┌─────────────────────────────────────────┐
│  Colors Used Throughout App             │
│                                         │
│  Primary: #3498db (Light Blue)         │
│  Dark: #2c3e50 (Navy Blue)             │
│  Success: #27ae60 (Green)              │
│  Warning: #f39c12 (Orange)             │
│  Danger: #e74c3c (Red)                 │
│  Light: #ecf0f1 (Light Gray)           │
│  Background: #f5f5f5 (White Gray)      │
│  Text: #2c3e50 (Dark Blue)             │
│  Text Light: #7f8c8d (Gray)            │
└─────────────────────────────────────────┘
```

## File Dependencies Map

```
app/_layout.js
├── src/context/SkillContext.js
├── react-native-gesture-handler
└── expo-router

app/index.js
├── app/_layout.js (parent)
├── src/context/SkillContext.js
├── src/components/SkillCard.js
├── src/components/AddSkillModal.js
└── expo-router

app/skill-detail.js
├── app/_layout.js (parent)
├── src/context/SkillContext.js
├── src/components/Timer.js
└── expo-router

app/settings.js
├── app/_layout.js (parent)
├── src/context/SkillContext.js
├── expo-file-system
├── expo-sharing
└── expo-document-picker

src/context/SkillContext.js
├── @react-native-async-storage/async-storage
└── React Context API

src/components/SkillCard.js
├── @expo/vector-icons
└── src/context/SkillContext.js

src/components/AddSkillModal.js
├── @expo/vector-icons
└── src/context/SkillContext.js

src/components/Timer.js
├── @expo/vector-icons
└── Basic React Native

src/utils/helpers.js
└── Standalone utilities

src/utils/constants.js
└── Standalone constants

src/utils/dataSchema.js
└── Standalone validation
```

## Process Flow: Data Export

```
User taps "Export Data"
    │
    ↓
Request file system access
    │
    ↓
Create JSON file
{
  "version": "1.2",
  "exportDate": "2024-12-21...",
  "skills": [...]
}
    │
    ↓
Write to FileSystem.documentDirectory
    │
    ↓
Get file URI
    │
    ↓
Sharing.shareAsync()
    │
    ↓
Device share dialog opens
    │
    ↓
User chooses app (email, cloud, etc)
    │
    ↓
File sent/saved
```

## Process Flow: Data Import

```
User taps "Import Data"
    │
    ↓
DocumentPicker.getDocumentAsync()
    │
    ↓
User selects JSON file
    │
    ↓
Read file content
    │
    ↓
Parse JSON
    │
    ↓
Validate structure
├─ Has "skills" array?
├─ Each skill has required fields?
└─ Data types correct?
    │
    ↓ If valid
Show confirmation dialog
    │
    ↓ If confirmed
SkillContext.saveSkills()
    │
    ├─ Replace current skills
    │
    ↓
AsyncStorage.setItem()
    │
    ↓
loadSkills()
    │
    ↓
All components re-render
    │
    ↓
Show success alert
```

---

This visual guide helps understand the app's structure, data flow, and component relationships at a glance! 🎯
