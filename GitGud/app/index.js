import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Modal,
  TextInput,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useFocusEffect } from "expo-router";
import { useSkills } from "../src/context/SkillContext";
import SkillCard from "../src/components/SkillCard";
import AddSkillModal from "../src/components/AddSkillModal";
import MonthlyRecap from "../src/components/MonthlyRecap";
import { MaterialIcons } from "@expo/vector-icons";

export default function HomeScreen() {
  const router = useRouter();
  const { skills, loadSkills, deleteSkill } = useSkills();
  const [showAddModal, setShowAddModal] = useState(false);

  // Reload skills when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      loadSkills();
    }, [loadSkills])
  );

  // Separate completed and uncompleted skills
  const uncompletedSkills = skills.filter((skill) => !skill.completed);
  const completedSkills = skills.filter((skill) => skill.completed);
  const sortedSkills = [...uncompletedSkills, ...completedSkills];

  const handleSkillPress = (skillId) => {
    router.push({
      pathname: "/skill-detail",
      params: { skillId },
    });
  };

  const renderSkill = ({ item }) => (
    <SkillCard
      skill={item}
      onPress={() => handleSkillPress(item.id)}
      isCompleted={item.completed}
      onDelete={deleteSkill}
    />
  );

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      {/* Header with title, add button, and settings button */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>GitGud</Text>
        <View style={styles.headerButtons}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => setShowAddModal(true)}
          >
            <MaterialIcons name="add" size={28} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => router.push("/settings")}
          >
            <MaterialIcons name="settings" size={28} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Skills List */}
      <FlatList
        data={sortedSkills}
        renderItem={renderSkill}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListHeaderComponent={<MonthlyRecap skills={skills} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              No skills yet. Add one to get started!
            </Text>
          </View>
        }
      />

      {/* Add Skill Modal */}
      <AddSkillModal
        visible={showAddModal}
        onClose={() => setShowAddModal(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0FDFB",
  },
  header: {
    backgroundColor: "#0F7860",
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
  },
  headerButtons: {
    flexDirection: "row",
    gap: 8,
  },
  headerButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: "#148F77",
  },
  listContainer: {
    padding: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    color: "#7f8c8d",
    textAlign: "center",
  },
});
