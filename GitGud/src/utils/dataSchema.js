/**
 * JSON Data Schema for GitGud Export/Import
 *
 * This file documents the structure of exported and imported data.
 */

/**
 * Skill Object Schema
 * @typedef {Object} Skill
 * @property {string} id - Unique identifier (timestamp-based)
 * @property {string} name - Skill name
 * @property {number} sessionDuration - Duration of each session in minutes
 * @property {number} requiredSessions - Total sessions required to complete
 * @property {number} completedSessions - Sessions completed so far
 * @property {string} createdDate - ISO date string of creation
 * @property {string|null} lastSessionDate - ISO date string of last session
 * @property {boolean} completed - Whether skill is completed (100% progress)
 */

/**
 * Export Data Schema
 * @typedef {Object} ExportData
 * @property {string} version - Export format version
 * @property {string} exportDate - ISO date string of export
 * @property {Skill[]} skills - Array of skills
 */

export const validateImportData = (data) => {
  if (!data || typeof data !== "object") {
    throw new Error("Invalid data format");
  }

  if (!Array.isArray(data.skills)) {
    throw new Error("Missing or invalid skills array");
  }

  // Validate each skill
  for (const skill of data.skills) {
    if (
      !skill.id ||
      !skill.name ||
      typeof skill.sessionDuration !== "number" ||
      typeof skill.requiredSessions !== "number" ||
      typeof skill.completedSessions !== "number" ||
      !skill.createdDate ||
      typeof skill.completed !== "boolean"
    ) {
      throw new Error("Invalid skill format in imported data");
    }
  }

  return true;
};

export const createExportData = (skills) => {
  return {
    version: "1.0",
    exportDate: new Date().toISOString(),
    skills: skills,
  };
};
