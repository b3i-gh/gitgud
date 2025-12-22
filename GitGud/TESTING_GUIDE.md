# GitGud Testing Guide

## Manual Testing Checklist

### 1. App Startup

- [x] `npm start` runs without errors
- [x] QR code appears in terminal
- [x] App loads on device/emulator
- x] Home screen displays with header and empty state

### 2. Add Skill Feature

- [x] Tap **+** button opens modal
- [x] Can enter skill name
- [x] Can enter session duration (numeric)
- [x] Can enter required sessions (numeric)
- [x] "Add Skill" button creates skill
- [x] Modal closes after adding
- [x] Skill appears in list
- [x] Alert confirms success

#### Edge Cases

- [x] Empty skill name shows error
- [x] Invalid duration shows error
- [x] Invalid sessions count shows error
- [x] Can add multiple skills

### 3. Skill List Display

- [x] Skills display as cards
- [x] Each card shows: name, icon, date, sessions, progress
- [x] Icons vary based on skill name
- [x] Progress bar displays correctly
- [x] Session counter shows (0/required)
- [x] Creation date is formatted correctly

### 4. Tap Skill Card

- [x] Navigates to detail screen
- [x] Correct skill data loads
- [x] Header shows skill name
- [x] Back button returns to home

### 5. Skill Detail View

- [x] Large skill name displayed
- [x] Progress bar and percentage shown
- [x] Three stat items show correctly
- [x] Session info card displays
- [x] Creation date formatted
- [x] "Last session" shows "No sessions yet" initially

### 6. Timer Functionality

- [x] "Start Session" button visible
- [x] Tapping "Start Session" begins timer
- [x] Timer counts down correctly
- [x] Pause button pauses the timer
- [x] Resume button restarts paused timer
- [x] Stop button opens confirmation dialog
- [x] Confirming stop resets timer
- [x] Timer reaching 0 completes session
- [x] Session completion alert appears
- [x] Progress bar updates after completion
- [x] Session count increments
- [x] Last session date updates

### 7. Progress Tracking

- [x] Progress percentage increases with sessions
- [x] Progress bar width increases
- [x] At 100%, skill marked as "Completed"
- [x] Completed skills have green highlight
- [x] Completed skills move to bottom of list

### 8. Settings Screen

- [x] Tap ⚙️ navigates to settings
- [x] Settings view displays properly
- [x] Export button visible
- [x] Import button visible
- [x] Stats show correct counts
- [x] Clear all button visible

### 9. Export Data

- [ ] Tap "Export Data"
- [ ] File selector opens
- [ ] JSON file is created
- [ ] File contains valid JSON
- [ ] JSON has version, exportDate, skills array
- [ ] All skill data preserved

### 10. Import Data

- [ ] Tap "Import Data"
- [ ] File picker opens
- [ ] Can select JSON file
- [ ] Confirmation dialog appears
- [ ] Confirming replaces data
- [ ] Imported skills appear in list
- [ ] All skill properties preserved

### 11. Clear All Data

- [x] Tap "Clear All Data"
- [x] Confirmation dialog appears
- [x] Confirming clears all skills
- [x] Home screen shows empty state
- [x] Back in settings, stats show 0

### 12. Navigation

- [x] Home ↔ Detail works
- [x] Home → Settings works
- [x] Settings → Home works
- [x] Adding skill doesn't require navigation
- [x] Back button works on all screens

### 13. Data Persistence

- [x] Add skill
- [x] Close app (swipe up on Android, home on iOS)
- [x] Reopen app
- [x] Skill still appears
- [x] Skills data survives reload

### 14. Responsive Design

- [x] App works on phones
- [ ] App works on tablets
- [ ] Text readable on all sizes
- [ ] Buttons accessible on all sizes
- [ ] Scrolling works when content overflows

### 15. Error Handling

- [ ] Invalid form inputs show errors
- [ ] File import errors handled gracefully
- [ ] File export errors handled gracefully
- [ ] All alerts are user-friendly

## Automated Test Scenarios

### Test Case 1: Complete Workflow

```
1. Start app
2. Add skill "JavaScript" (30 min, 10 sessions)
3. Verify skill appears in list
4. Tap skill
5. Start timer
6. Wait for completion or manually complete
7. Verify progress updated
8. Return to home
9. Verify progress bar updated
```

### Test Case 2: Export/Import

```
1. Create 3 skills with different progress
2. Export data
3. Clear all data
4. Import exported file
5. Verify all 3 skills restored
6. Verify progress intact
```

### Test Case 3: Skill Completion

```
1. Add skill with 5 required sessions
2. Complete 5 sessions
3. Verify progress shows 100%
4. Verify "Completed" badge appears
5. Return to home
6. Verify skill moved to bottom
```

### Test Case 4: Multiple Skills

```
1. Add 5 different skills
2. Complete 2 sessions of first skill
3. Complete 1 session of second skill
4. Verify each shows correct progress
5. Sort: completed skills at bottom
```

### Test Case 5: Data Consistency

```
1. Add skill
2. Start session but pause
3. Force close app
4. Reopen app
5. Verify skill still exists
6. Verify session count unchanged
```

## Performance Checks

- [ ] App starts in < 3 seconds
- [ ] Skill list scrolls smoothly
- [ ] Timer updates smoothly every second
- [ ] No memory leaks during extended use
- [ ] Navigation transitions smooth

## Stress Testing

- [ ] Add 100 skills (check performance)
- [ ] Complete 50 sessions (check data integrity)
- [ ] Export/import large dataset
- [ ] Rapidly add/delete skills
- [ ] Switch screens rapidly

## Device Testing

### Android

- [ ] Works on Android 10+
- [ ] Runs in Android emulator
- [ ] Runs on physical device
- [ ] Permissions work correctly

### iOS

- [ ] Works on iOS 13+
- [ ] Runs in iOS simulator
- [ ] Runs on physical device
- [ ] SafeArea handled properly

### Web

- [ ] Works in browser
- [ ] Touch interactions work
- [ ] Responsive on different viewport sizes

## Visual Testing

- [ ] Colors match brand
- [ ] Icons display correctly
- [ ] Text is readable
- [ ] Layout is balanced
- [ ] Spacing is consistent
- [ ] No overlapping elements
- [ ] Cards have shadows
- [ ] Progress bars are visible

## Known Limitations & Notes

1. **Session Duration**: Must be greater than 0
2. **Required Sessions**: Must be at least 1
3. **Storage**: Limited by device storage capacity
4. **File Format**: Import expects specific JSON structure
5. **Network**: No cloud sync (local storage only)

## Test Results Template

```
Date: _______________
Device: _______________
OS: _______________
App Version: _______________

PASSED TESTS: _____ / _____

Issues Found:
-
-
-

Notes:

Tester: _______________
```

## Debugging Tips

### Check Console Logs

```bash
# Android
adb logcat | grep ReactNative

# iOS
Look in Xcode console
```

### Enable Debug Mode

In `app/_layout.js`, uncomment console.logs

### Test AsyncStorage

```javascript
// In SkillContext
console.log("Skills saved:", skills);
```

### Verify State Updates

```javascript
// In components
console.log("Props:", skill);
```

## Common Issues & Solutions

| Issue                  | Solution                            |
| ---------------------- | ----------------------------------- |
| App crashes on startup | Clear cache: `npm start --clear`    |
| Data doesn't persist   | Check AsyncStorage permissions      |
| Timer doesn't work     | Verify sessionDuration is set       |
| Import fails           | Validate JSON format                |
| Skills disappear       | Check AsyncStorage not cleared      |
| Icons don't show       | Verify @expo/vector-icons installed |

---

**Run through this checklist before considering the app ready for release!** ✅
