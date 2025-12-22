import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
  Alert,
  Animated,
  PanResponder,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export default function SkillCard({ skill, onPress, isCompleted, onDelete }) {
  const [panResponder] = useState(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (evt, { dx }) => Math.abs(dx) > 5,
      onPanResponderRelease: (evt, { dx }) => {
        // Swipe left to delete
        if (dx < -100) {
          handleSwipeDelete();
        }
      },
    })
  );

  const handleSwipeDelete = () => {
    if (!onDelete) return;

    Alert.alert(
      "Delete Skill?",
      `Are you sure you want to delete "${skill.name}"?`,
      [
        { text: "Cancel", onPress: () => {} },
        {
          text: "Delete",
          onPress: () => onDelete(skill.id),
          style: "destructive",
        },
      ]
    );
  };
  const progress = (skill.completedSessions / skill.requiredSessions) * 100;
  const createdDate = new Date(skill.createdDate).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const getIconForSkill = () => {
    const categoryIconMap = {
      sport: "sports-football",
      study: "school",
      work: "work",
      "self-improvement": "trending-up",
      games: "sports-esports",
    };

    // Use category if available, otherwise fall back to name-based mapping
    if (skill.category && categoryIconMap[skill.category]) {
      return categoryIconMap[skill.category];
    }

    // Legacy fallback for skills without category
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
    if (isCompleted) return "#27ae60";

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
    <View {...panResponder.panHandlers}>
      <TouchableOpacity
        style={[styles.card, isCompleted && styles.completedCard]}
        onPress={onPress}
        activeOpacity={0.7}
      >
        <View style={styles.cardContent}>
          {/* Icon and Title */}
          <View style={styles.titleSection}>
            <View style={styles.iconContainer}>
              <MaterialIcons
                name={getIconForSkill()}
                size={32}
                color={getIconColorForSkill()}
              />
            </View>
            <View style={styles.titleTextContainer}>
              <Text style={styles.skillName} numberOfLines={1}>
                {skill.name}
              </Text>
              <Text style={styles.createdDate}>{createdDate}</Text>
            </View>
          </View>

          {/* Sessions and Progress */}
          <View style={styles.statsSection}>
            <View style={styles.sessionBadge}>
              <MaterialIcons name="schedule" size={16} color="#fff" />
              <Text style={styles.sessionText}>
                {skill.completedSessions}/{skill.requiredSessions}
              </Text>
            </View>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBarBackground}>
              <View
                style={[
                  styles.progressBarFill,
                  { width: `${progress}%` },
                  isCompleted && styles.completedProgressBar,
                ]}
              />
            </View>
            <Text style={styles.progressText}>{Math.round(progress)}%</Text>
          </View>

          {/* Completed Badge */}
          {isCompleted && (
            <View style={styles.completedBadge}>
              <MaterialIcons name="check-circle" size={16} color="#27ae60" />
              <Text style={styles.completedText}>Completed</Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  completedCard: {
    opacity: 0.85,
    borderLeftWidth: 4,
    borderLeftColor: "#27ae60",
  },
  cardContent: {
    gap: 12,
  },
  titleSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#ecf0f1",
    justifyContent: "center",
    alignItems: "center",
  },
  titleTextContainer: {
    flex: 1,
  },
  skillName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0F7860",
  },
  createdDate: {
    fontSize: 12,
    color: "#7f8c8d",
    marginTop: 2,
  },
  statsSection: {
    flexDirection: "row",
    gap: 8,
  },
  sessionBadge: {
    flexDirection: "row",
    backgroundColor: "#1ABC9C",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    alignItems: "center",
    gap: 4,
  },
  sessionText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  progressContainer: {
    gap: 6,
  },
  progressBarBackground: {
    width: "100%",
    height: 8,
    backgroundColor: "#D5F4E6",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#1ABC9C",
    borderRadius: 4,
  },
  completedProgressBar: {
    backgroundColor: "#27ae60",
  },
  progressText: {
    fontSize: 12,
    color: "#7f8c8d",
    textAlign: "right",
  },
  completedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  completedText: {
    fontSize: 12,
    color: "#27ae60",
    fontWeight: "600",
  },
});
