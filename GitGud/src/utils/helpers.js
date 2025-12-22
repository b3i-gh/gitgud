/**
 * Utility functions for skill management
 */

/**
 * Calculate progress percentage for a skill
 * @param {number} completedSessions
 * @param {number} requiredSessions
 * @returns {number} Progress percentage (0-100)
 */
export const calculateProgress = (completedSessions, requiredSessions) => {
  return Math.min((completedSessions / requiredSessions) * 100, 100);
};

/**
 * Format a date to a readable string
 * @param {string} isoDateString
 * @param {Object} options
 * @returns {string} Formatted date
 */
export const formatDate = (isoDateString, options = {}) => {
  const date = new Date(isoDateString);
  const defaultOptions = {
    month: "short",
    day: "numeric",
    year: "numeric",
    ...options,
  };
  return date.toLocaleDateString("en-US", defaultOptions);
};

/**
 * Format time in seconds to HH:MM:SS or MM:SS format
 * @param {number} seconds
 * @returns {string} Formatted time
 */
export const formatTime = (seconds) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  }
  return `${minutes.toString().padStart(2, "0")}:${secs
    .toString()
    .padStart(2, "0")}`;
};

/**
 * Get an icon name based on skill name keywords
 * @param {string} skillName
 * @returns {string} Icon name from MaterialIcons
 */
export const getSkillIcon = (skillName) => {
  const name = skillName.toLowerCase();

  const iconMappings = {
    code: [
      "code",
      "program",
      "react",
      "javascript",
      "python",
      "nodejs",
      "typescript",
    ],
    design: ["design", "ui", "ux", "figma", "sketch", "adobe"],
    edit: ["write", "writing", "content", "blog", "article"],
    mic: ["speak", "language", "english", "spanish", "french", "communication"],
    "music-note": ["music", "guitar", "piano", "singing", "voice"],
    calculate: ["math", "algebra", "calculus", "statistics"],
    fitness: ["fitness", "exercise", "gym", "workout", "yoga"],
    palette: ["art", "painting", "drawing", "illustration"],
    school: ["learning", "education", "knowledge", "study"],
  };

  for (const [icon, keywords] of Object.entries(iconMappings)) {
    if (keywords.some((keyword) => name.includes(keyword))) {
      return icon;
    }
  }

  return "school";
};

/**
 * Sort skills with completed ones at the end
 * @param {Array} skills
 * @returns {Array} Sorted skills
 */
export const sortSkills = (skills) => {
  const uncompleted = skills.filter((s) => !s.completed);
  const completed = skills.filter((s) => s.completed);
  return [...uncompleted, ...completed];
};

/**
 * Get stats about skills
 * @param {Array} skills
 * @returns {Object} Stats object
 */
export const getSkillsStats = (skills) => {
  return {
    total: skills.length,
    completed: skills.filter((s) => s.completed).length,
    inProgress: skills.filter((s) => !s.completed).length,
    totalSessions: skills.reduce((sum, s) => sum + s.completedSessions, 0),
  };
};
