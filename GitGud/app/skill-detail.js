import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { useSkills } from "../src/context/SkillContext";
import { playSuccessSound } from "../src/utils/soundUtils";
import Timer from "../src/components/Timer";

export default function SkillDetailScreen() {
  const router = useRouter();
  const { skillId } = useLocalSearchParams();
  const { skills, completeSession, getSkillProgress, deleteSkill } =
    useSkills();
  const [skill, setSkill] = useState(null);
  const [isSessionActive, setIsSessionActive] = useState(false);
  const isDeleting = useRef(false);

  useEffect(() => {
    const foundSkill = skills.find((s) => s.id === skillId);
    if (foundSkill) {
      setSkill(foundSkill);
    } else if (!isDeleting.current) {
      Alert.alert("Error", "Skill not found", [
        { text: "OK", onPress: () => router.back() },
      ]);
    }
  }, [skillId, skills]);

  if (!skill) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text>Loading...</Text>
        </View>
      </View>
    );
  }

  const progress = getSkillProgress(skill.id);
  const createdDate = new Date(skill.createdDate).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const lastSessionDate = skill.lastSessionDate
    ? new Date(skill.lastSessionDate).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      })
    : "No sessions yet";

  const handleSessionComplete = async () => {
    // Play success sound
    await playSuccessSound();

    completeSession(skill.id);

    // Calculate progress based on the NEW completed sessions count
    const newCompletedSessions = skill.completedSessions + 1;
    const newProgress = Math.min(
      (newCompletedSessions / skill.requiredSessions) * 100,
      100
    );

    // Update local skill state
    const updatedSkill = {
      ...skill,
      completedSessions: newCompletedSessions,
      lastSessionDate: new Date().toISOString(),
      completed: newProgress >= 100,
    };
    setSkill(updatedSkill);

    if (newProgress >= 100) {
      Alert.alert(
        "Congratulations! 🎉",
        `You've completed the "${skill.name}" skill!`
      );
    } else {
      Alert.alert(
        "Session Completed",
        `Session completed! Progress: ${Math.round(newProgress)}%`
      );
    }
  };

  const handleDeleteSkill = () => {
    Alert.alert(
      "Delete Skill?",
      `Are you sure you want to delete "${skill.name}"? This action cannot be undone.`,
      [
        { text: "Cancel", onPress: () => {} },
        {
          text: "Delete",
          onPress: () => {
            isDeleting.current = true;
            deleteSkill(skill.id);
            router.back();
          },
          style: "destructive",
        },
      ]
    );
  };

  const getIconForSkill = () => {
    const categoryIconMap = {
      sport: "sports-football",
      study: "school",
      work: "work",
      "self-improvement": "trending-up",
      games: "sports-esports",
    };

    if (skill.category && categoryIconMap[skill.category]) {
      return categoryIconMap[skill.category];
    }

    const name = skill.name.toLowerCase();
    if (name.includes("code") || name.includes("program")) return "terminal";
    if (name.includes("design")) return "palette";
    if (name.includes("write") || name.includes("writing")) return "edit";
    if (name.includes("speak") || name.includes("language")) return "mic";
    if (name.includes("music")) return "music-note";
    if (name.includes("math")) return "calculate";
    return "school";
  };

  const getIconColorForSkill = () => {
    const categoryColorMap = {
      sport: "#FF6B6B",
      study: "#4ECDC4",
      work: "#45B7D1",
      "self-improvement": "#FFA502",
      games: "#B93EFF",
    };

    return categoryColorMap[skill.category] || "#1ABC9C";
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Skill Header */}
        <View style={styles.headerCard}>
          <View style={styles.headerTitleSection}>
            <View style={styles.headerIcon}>
              <MaterialIcons
                name={getIconForSkill()}
                size={40}
                color={getIconColorForSkill()}
              />
            </View>
            <Text style={styles.skillName}>{skill.name}</Text>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressSection}>
            <View style={styles.progressBarBackground}>
              <View
                style={[
                  styles.progressBarFill,
                  { width: `${progress}%` },
                  progress >= 100 && styles.completedProgressBar,
                ]}
              />
            </View>
            <Text style={styles.progressText}>{Math.round(progress)}%</Text>
          </View>

          {/* Stats Grid */}
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Sessions Done</Text>
              <Text style={styles.statValue}>{skill.completedSessions}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Sessions Required</Text>
              <Text style={styles.statValue}>{skill.requiredSessions}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Session Duration</Text>
              <Text style={styles.statValue}>{skill.sessionDuration}m</Text>
            </View>
          </View>
        </View>

        {/* Dates Section */}
        <View style={styles.datesSection}>
          <View style={styles.dateItem}>
            <MaterialIcons name="date-range" size={20} color="#1ABC9C" />
            <View style={styles.dateTextContainer}>
              <Text style={styles.dateLabel}>Started</Text>
              <Text style={styles.dateValue}>{createdDate}</Text>
            </View>
          </View>
          <View style={styles.dateItem}>
            <MaterialIcons name="update" size={20} color="#e74c3c" />
            <View style={styles.dateTextContainer}>
              <Text style={styles.dateLabel}>Last Session</Text>
              <Text style={styles.dateValue}>{lastSessionDate}</Text>
            </View>
          </View>
        </View>

        {/* Timer Section */}
        <View style={styles.timerSection}>
          <Text style={styles.timerTitle}>
            {isSessionActive
              ? "Session in Progress"
              : "Start a Training Session"}
          </Text>
          <Timer
            duration={skill.sessionDuration * 60}
            onComplete={handleSessionComplete}
            onSessionStateChange={setIsSessionActive}
          />
        </View>

        {/* Delete Button */}
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={handleDeleteSkill}
        >
          <MaterialIcons name="delete-forever" size={20} color="#fff" />
          <Text style={styles.deleteButtonText}>Delete Skill</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  scrollContent: {
    padding: 13,
    gap: 13,
  },
  headerCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 13,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    gap: 10,
  },
  headerTitleSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  headerIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#D5F4E6",
    justifyContent: "center",
    alignItems: "center",
  },
  skillName: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0F7860",
  },
  progressSection: {
    gap: 6,
  },
  progressBarBackground: {
    width: "100%",
    height: 12,
    backgroundColor: "#D5F4E6",
    borderRadius: 6,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#1ABC9C",
    borderRadius: 6,
  },
  completedProgressBar: {
    backgroundColor: "#27ae60",
  },
  progressText: {
    fontSize: 14,
    color: "#7f8c8d",
    textAlign: "right",
    fontWeight: "600",
  },
  statsGrid: {
    flexDirection: "row",
    gap: 0,
    marginTop: 7,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statDivider: {
    width: 1,
    backgroundColor: "#ecf0f1",
  },
  statLabel: {
    fontSize: 11,
    color: "#7f8c8d",
    textAlign: "center",
  },
  statValue: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0F7860",
    marginTop: 3,
  },
  datesSection: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 13,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    gap: 10,
  },
  dateItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  dateTextContainer: {
    flex: 1,
  },
  dateLabel: {
    fontSize: 12,
    color: "#7f8c8d",
  },
  dateValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0F7860",
    marginTop: 2,
  },
  timerSection: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 13,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    gap: 13,
    marginBottom: 13,
  },
  timerTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0F7860",
    textAlign: "center",
  },
  deleteButton: {
    backgroundColor: "#e74c3c",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  deleteButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
});
