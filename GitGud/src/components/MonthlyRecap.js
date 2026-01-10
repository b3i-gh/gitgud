import React, { useRef, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export default function MonthlyRecap({ skills }) {
  const scrollViewRef = useRef(null);

  // Scroll to end on mount
  useEffect(() => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: false });
    }, 100);
  }, []);

  // Get last 30 days
  const getLast30Days = () => {
    const days = [];
    const today = new Date();

    for (let i = 29; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      date.setHours(0, 0, 0, 0);
      days.push({
        date,
        dayName: date.toLocaleDateString("en-US", { weekday: "short" }),
        dayNumber: date.getDate(),
      });
    }
    return days;
  };

  const getCategoryColor = (category) => {
    const categoryColorMap = {
      sport: "#FF6B6B",
      study: "#4ECDC4",
      work: "#45B7D1",
      "self-improvement": "#FFA502",
      games: "#B93EFF",
    };
    return categoryColorMap[category] || "#1ABC9C";
  };

  const getIconForSkill = (skill) => {
    const categoryIconMap = {
      sport: "fitness-center",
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

  // Get sessions for each day
  const getSessionsForDay = (date) => {
    const sessions = [];
    const dayStart = new Date(date);
    dayStart.setHours(0, 0, 0, 0);
    const dayEnd = new Date(date);
    dayEnd.setHours(23, 59, 59, 999);

    skills.forEach((skill) => {
      if (skill.sessionHistory && skill.sessionHistory.length > 0) {
        skill.sessionHistory.forEach((session) => {
          const sessionDate = new Date(session.date);
          if (sessionDate >= dayStart && sessionDate <= dayEnd) {
            sessions.push({
              skill,
              session,
            });
          }
        });
      }
    });

    return sessions;
  };

  const days = getLast30Days();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Last 30 Days</Text>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
      >
        <View style={styles.grid}>
          {days.map((day, index) => {
            const sessions = getSessionsForDay(day.date);
            return (
              <View key={index} style={styles.dayColumn}>
                <Text style={styles.dayName}>{day.dayName}</Text>
                <Text style={styles.dayNumber}>{day.dayNumber}</Text>
                <View style={styles.sessionsContainer}>
                  {sessions.length === 0 ? (
                    <View style={styles.emptySquare} />
                  ) : (
                    sessions.map((sessionData, sessionIndex) => (
                      <View
                        key={sessionIndex}
                        style={[
                          styles.sessionSquare,
                          {
                            backgroundColor: getCategoryColor(
                              sessionData.skill.category
                            ),
                          },
                        ]}
                      >
                        <MaterialIcons
                          name={getIconForSkill(sessionData.skill)}
                          size={14}
                          color="#fff"
                        />
                      </View>
                    ))
                  )}
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0F7860",
    marginBottom: 12,
  },
  grid: {
    flexDirection: "row",
    gap: 8,
  },
  dayColumn: {
    alignItems: "center",
    minWidth: 32,
  },
  dayName: {
    fontSize: 8,
    color: "#7f8c8d",
    fontWeight: "600",
    marginBottom: 2,
  },
  dayNumber: {
    fontSize: 10,
    color: "#2c3e50",
    fontWeight: "600",
    marginBottom: 6,
  },
  sessionsContainer: {
    gap: 4,
    minHeight: 80,
  },
  emptySquare: {
    width: 28,
    height: 28,
    backgroundColor: "#ecf0f1",
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#d5d8dc",
  },
  sessionSquare: {
    width: 28,
    height: 28,
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
  },
});
