/**
 * Application-wide constants
 */

// Colors
export const COLORS = {
  // Primary (Teal)
  primary: "#1ABC9C",
  primaryDark: "#16A085",

  // Secondary (Dark Teal)
  secondary: "#0F7860",
  secondaryLight: "#148F77",

  // Success (Green - keep complementary)
  success: "#27AE60",

  // Warning
  warning: "#F39C12",
  warningLight: "#E8B71A",

  // Danger/Error
  danger: "#E74C3C",
  dangerLight: "#EC7063",

  // Neutral
  white: "#FFF",
  light: "#D5F4E6",
  gray: "#95A5A6",
  darkGray: "#7F8C8D",
  dark: "#0F7860",
  background: "#F0FDFB",
};

// Typography
export const TYPOGRAPHY = {
  sizes: {
    xs: 10,
    sm: 12,
    base: 14,
    lg: 16,
    xl: 18,
    "2xl": 24,
    "3xl": 32,
    "4xl": 48,
  },
  weights: {
    light: "300",
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
  },
};

// Spacing
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
};

// Border Radius
export const BORDER_RADIUS = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 999,
};

// Default Values
export const DEFAULTS = {
  defaultSessionDuration: 30, // minutes
  defaultRequiredSessions: 20,
  minSessionDuration: 1,
  minRequiredSessions: 1,
};

// Shadow
export const SHADOWS = {
  sm: {
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  md: {
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  lg: {
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
};

// Animation Durations (ms)
export const ANIMATION = {
  fast: 200,
  normal: 300,
  slow: 500,
};

// Icons (Material Icons)
export const SKILL_ICONS = {
  code: "terminal",
  design: "palette",
  writing: "edit",
  language: "mic",
  music: "music-note",
  math: "calculate",
  fitness: "fitness-center",
  art: "palette",
  default: "school",
};

// App Info
export const APP_INFO = {
  name: "GitGud",
  version: "1.0.0",
  description: "Skill Tracker - Learn one skill at a time",
  author: "Your Name",
};

// Storage Keys
export const STORAGE_KEYS = {
  skills: "skills",
  userPreferences: "userPreferences",
};

// Validation Messages
export const VALIDATION_MESSAGES = {
  skillNameRequired: "Please enter a skill name",
  sessionDurationRequired: "Please enter a valid session duration (in minutes)",
  requiredSessionsRequired: "Please enter a valid number of required sessions",
  invalidFileFormat: "Invalid file format. Please use a GitGud backup file.",
  allFieldsRequired: "All fields are required",
};
