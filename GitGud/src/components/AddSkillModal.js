import React, { useState } from "react";
import {
  View,
  Text,
  Modal,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useSkills } from "../context/SkillContext";

const SKILL_CATEGORIES = [
  { id: "sport", label: "Sport", icon: "sports-football", color: "#FF6B6B" },
  { id: "study", label: "Study", icon: "school", color: "#4ECDC4" },
  { id: "work", label: "Work", icon: "work", color: "#45B7D1" },
  {
    id: "self-improvement",
    label: "Self Improvement",
    icon: "trending-up",
    color: "#FFA502",
  },
  { id: "games", label: "Games", icon: "sports-esports", color: "#B93EFF" },
];

export default function AddSkillModal({ visible, onClose }) {
  const { addSkill } = useSkills();
  const [skillName, setSkillName] = useState("");
  const [sessionDuration, setSessionDuration] = useState("");
  const [requiredSessions, setRequiredSessions] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("study");
  const [loading, setLoading] = useState(false);

  const handleAddSkill = async () => {
    // Validation
    if (!skillName.trim()) {
      Alert.alert("Error", "Please enter a skill name");
      return;
    }

    const duration = parseInt(sessionDuration);
    const sessions = parseInt(requiredSessions);

    if (isNaN(duration) || duration <= 0) {
      Alert.alert("Error", "Please enter a valid session duration in minutes");
      return;
    }

    if (isNaN(sessions) || sessions <= 0) {
      Alert.alert("Error", "Please enter a valid number of required sessions");
      return;
    }

    setLoading(true);

    try {
      addSkill({
        name: skillName.trim(),
        sessionDuration: duration,
        requiredSessions: sessions,
        category: selectedCategory,
      });

      Alert.alert("Success", `Skill "${skillName}" added successfully!`);
      resetForm();
      onClose();
    } catch (error) {
      Alert.alert("Error", "Failed to add skill. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setSkillName("");
    setSessionDuration("");
    setRequiredSessions("");
    setSelectedCategory("study");
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.container}
      >
        <View style={styles.overlay}>
          <View style={styles.modal}>
            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.headerTitle}>Add New Skill</Text>
              <TouchableOpacity onPress={handleClose}>
                <MaterialIcons name="close" size={24} color="#0F7860" />
              </TouchableOpacity>
            </View>

            {/* Scrollable Form */}
            <ScrollView
              style={styles.scrollView}
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={true}
            >
              <View style={styles.form}>
                {/* Skill Name */}
                <View style={styles.formGroup}>
                  <Text style={styles.label}>Skill Name *</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="e.g., React Native"
                    placeholderTextColor="#bdc3c7"
                    value={skillName}
                    onChangeText={setSkillName}
                    editable={!loading}
                  />
                </View>

                {/* Session Duration */}
                <View style={styles.formGroup}>
                  <Text style={styles.label}>Session Duration (minutes) *</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="e.g., 30"
                    placeholderTextColor="#bdc3c7"
                    value={sessionDuration}
                    onChangeText={setSessionDuration}
                    keyboardType="number-pad"
                    editable={!loading}
                  />
                </View>

                {/* Required Sessions */}
                <View style={styles.formGroup}>
                  <Text style={styles.label}>
                    Required Sessions to Complete *
                  </Text>
                  <TextInput
                    style={styles.input}
                    placeholder="e.g., 20"
                    placeholderTextColor="#bdc3c7"
                    value={requiredSessions}
                    onChangeText={setRequiredSessions}
                    keyboardType="number-pad"
                    editable={!loading}
                  />
                </View>

                {/* Category Selection */}
                <View style={styles.formGroup}>
                  <Text style={styles.label}>Skill Category</Text>
                  <View style={styles.categoryGrid}>
                    {SKILL_CATEGORIES.map((category) => (
                      <TouchableOpacity
                        key={category.id}
                        style={[
                          styles.categoryButton,
                          selectedCategory === category.id &&
                            styles.categoryButtonSelected,
                        ]}
                        onPress={() => setSelectedCategory(category.id)}
                        disabled={loading}
                      >
                        <MaterialIcons
                          name={category.icon}
                          size={24}
                          color={
                            selectedCategory === category.id
                              ? category.color
                              : "#7f8c8d"
                          }
                        />
                        <Text
                          style={[
                            styles.categoryButtonText,
                            selectedCategory === category.id &&
                              styles.categoryButtonTextSelected,
                          ]}
                        >
                          {category.label}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                <Text style={styles.requiredNote}>
                  * All fields are required
                </Text>
              </View>
            </ScrollView>

            {/* Buttons */}
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={[styles.button, styles.cancelButton]}
                onPress={handleClose}
                disabled={loading}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.button,
                  styles.addButton,
                  loading && styles.buttonDisabled,
                ]}
                onPress={handleAddSkill}
                disabled={loading}
              >
                <Text style={styles.addButtonText}>
                  {loading ? "Adding..." : "Add Skill"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-end",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    justifyContent: "flex-end",
  },
  modal: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 20,
    paddingBottom: 16,
    //maxHeight: "100%",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#D5F4E6",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0F7860",
  },
  scrollView: {
    maxHeight: "90%",
  
  },
  scrollContent: {
    flexGrow: 1,
  },
  form: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 16,
  },
  formGroup: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0F7860",
  },
  input: {
    borderWidth: 1,
    borderColor: "#bdc3c7",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    color: "#0F7860",
  },
  requiredNote: {
    fontSize: 12,
    color: "#7f8c8d",
    fontStyle: "italic",
    marginTop: 8,
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,    
    justifyContent: "center",
    alignItems: "center",
  },
  cancelButton: {
    backgroundColor: "#D5F4E6",
  },
  cancelButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0F7860",
  },
  addButton: {
    backgroundColor: "#1ABC9C",
  },
  addButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  categoryButton: {
    flex: 1,
    minWidth: "30%",
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderWidth: 2,
    borderColor: "#D5F4E6",
    borderRadius: 12,
    alignItems: "center",
    gap: 6,
  },
  categoryButtonSelected: {
    borderColor: "#1ABC9C",
    backgroundColor: "#D5F4E6",
  },
  categoryButtonText: {
    fontSize: 12,
    fontWeight: "500",
    color: "#7f8c8d",
  },
  categoryButtonTextSelected: {
    color: "#1ABC9C",
    fontWeight: "600",
  },
});
