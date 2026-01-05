import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const SkillContext = createContext();

export const SkillProvider = ({ children }) => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load skills from storage on mount
  useEffect(() => {
    loadSkills();
  }, []);

  const loadSkills = async () => {
    try {
      const data = await AsyncStorage.getItem("skills");
      if (data) {
        setSkills(JSON.parse(data));
      }
      setLoading(false);
    } catch (error) {
      console.error("Error loading skills:", error);
      setLoading(false);
    }
  };

  const saveSkills = async (newSkills) => {
    try {
      await AsyncStorage.setItem("skills", JSON.stringify(newSkills));
      setSkills(newSkills);
    } catch (error) {
      console.error("Error saving skills:", error);
    }
  };

  const addSkill = (skillData) => {
    const newSkill = {
      id: Date.now().toString(),
      name: skillData.name,
      sessionDuration: skillData.sessionDuration,
      requiredSessions: skillData.requiredSessions,
      category: skillData.category || "study",
      completedSessions: 0,
      createdDate: new Date().toISOString(),
      lastSessionDate: null,
      completed: false,
      sessionHistory: [], // Array of { date: ISO string, timestamp: number }
    };
    const newSkills = [...skills, newSkill];
    saveSkills(newSkills);
  };

  const updateSkill = (skillId, updates) => {
    const newSkills = skills.map((skill) =>
      skill.id === skillId ? { ...skill, ...updates } : skill
    );
    saveSkills(newSkills);
  };

  const completeSession = (skillId) => {
    const skill = skills.find((s) => s.id === skillId);
    if (skill) {
      const newCompletedSessions = skill.completedSessions + 1;
      const isCompleted = newCompletedSessions >= skill.requiredSessions;
      const now = new Date();
      const sessionHistory = skill.sessionHistory || [];

      updateSkill(skillId, {
        completedSessions: newCompletedSessions,
        lastSessionDate: now.toISOString(),
        completed: isCompleted,
        sessionHistory: [
          ...sessionHistory,
          {
            date: now.toISOString(),
            timestamp: now.getTime(),
          },
        ],
      });
    }
  };

  const deleteSkill = (skillId) => {
    const newSkills = skills.filter((skill) => skill.id !== skillId);
    saveSkills(newSkills);
  };

  const getSkillProgress = (skillId) => {
    const skill = skills.find((s) => s.id === skillId);
    if (!skill) return 0;
    return Math.min(
      (skill.completedSessions / skill.requiredSessions) * 100,
      100
    );
  };

  const value = {
    skills,
    loading,
    addSkill,
    updateSkill,
    completeSession,
    deleteSkill,
    getSkillProgress,
    loadSkills,
    saveSkills,
  };

  return (
    <SkillContext.Provider value={value}>{children}</SkillContext.Provider>
  );
};

export const useSkills = () => {
  const context = useContext(SkillContext);
  if (!context) {
    throw new Error("useSkills must be used within a SkillProvider");
  }
  return context;
};
