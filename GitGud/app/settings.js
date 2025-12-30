import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import * as FileSystem from "expo-file-system/legacy";
import * as Sharing from "expo-sharing";
import * as DocumentPicker from "expo-document-picker";
import { useSkills } from "../src/context/SkillContext";

export default function SettingsScreen() {
  const { skills, saveSkills, loadSkills } = useSkills();
  const [loading, setLoading] = useState(false);

  const handleExport = async () => {
    setLoading(true);
    try {
      const dataToExport = {
        version: "1.2.0",
        exportDate: new Date().toISOString(),
        skills: skills,
      };

      const filename = `gitgud_backup_${
        new Date().toISOString().split("T")[0]
      }.json`;
      const fileUri = FileSystem.documentDirectory + filename;

      await FileSystem.writeAsStringAsync(
        fileUri,
        JSON.stringify(dataToExport, null, 2)
      );

      // Share the file
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(fileUri, {
          mimeType: "application/json",
          dialogTitle: "Export GitGud Data",
        });
      } else {
        Alert.alert("Export Successful", `Data exported to: ${filename}`);
      }
    } catch (error) {
      Alert.alert("Export Error", "Failed to export data: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleImport = async () => {
    setLoading(true);
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "application/json",
      });

      if (result.canceled) {
        setLoading(false);
        return;
      }

      const fileContent = await FileSystem.readAsStringAsync(
        result.assets[0].uri
      );
      const importedData = JSON.parse(fileContent);

      // Validate the imported data
      if (!importedData.skills || !Array.isArray(importedData.skills)) {
        throw new Error(
          "Invalid file format. Missing or invalid skills array."
        );
      }

      // Show confirmation alert
      Alert.alert(
        "Import Data?",
        `This will replace your current data with ${importedData.skills.length} skills. Continue?`,
        [
          { text: "Cancel", onPress: () => setLoading(false) },
          {
            text: "Import",
            onPress: async () => {
              try {
                await saveSkills(importedData.skills);
                await loadSkills();
                Alert.alert(
                  "Import Successful",
                  `${importedData.skills.length} skills imported successfully!`
                );
              } catch (error) {
                Alert.alert(
                  "Import Error",
                  "Failed to save imported data: " + error.message
                );
              } finally {
                setLoading(false);
              }
            },
          },
        ]
      );
    } catch (error) {
      Alert.alert("Import Error", "Failed to import data: " + error.message);
      setLoading(false);
    }
  };

  const handleClearAll = () => {
    Alert.alert(
      "Clear All Data?",
      "This action cannot be undone. All skills will be permanently deleted.",
      [
        { text: "Cancel", onPress: () => {} },
        {
          text: "Clear All",
          onPress: async () => {
            setLoading(true);
            try {
              await saveSkills([]);
              Alert.alert("Success", "All data has been cleared.");
            } catch (error) {
              Alert.alert("Error", "Failed to clear data: " + error.message);
            } finally {
              setLoading(false);
            }
          },
          style: "destructive",
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Data Management Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data Management</Text>

          {/* Export Button */}
          <TouchableOpacity
            style={styles.actionCard}
            onPress={handleExport}
            disabled={loading}
          >
            <View style={[styles.iconCircle, styles.exportIcon]}>
              <MaterialIcons name="download" size={28} color="#fff" />
            </View>
            <View style={styles.actionContent}>
              <Text style={styles.actionTitle}>Export Data</Text>
              <Text style={styles.actionDescription}>
                Save your skills to a JSON file
              </Text>
            </View>
            {loading && <ActivityIndicator color="#1ABC9C" />}
            {!loading && (
              <MaterialIcons name="arrow-forward" size={24} color="#bdc3c7" />
            )}
          </TouchableOpacity>

          {/* Import Button */}
          <TouchableOpacity
            style={styles.actionCard}
            onPress={handleImport}
            disabled={loading}
          >
            <View style={[styles.iconCircle, styles.importIcon]}>
              <MaterialIcons name="upload" size={28} color="#fff" />
            </View>
            <View style={styles.actionContent}>
              <Text style={styles.actionTitle}>Import Data</Text>
              <Text style={styles.actionDescription}>
                Load skills from a JSON file
              </Text>
            </View>
            {loading && <ActivityIndicator color="#27ae60" />}
            {!loading && (
              <MaterialIcons name="arrow-forward" size={24} color="#bdc3c7" />
            )}
          </TouchableOpacity>
        </View>

        {/* App Info Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Information</Text>

          <View style={styles.infoCard}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Total Skills</Text>
              <Text style={styles.infoValue}>{skills.length}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Completed</Text>
              <Text style={styles.infoValue}>
                {skills.filter((s) => s.completed).length}
              </Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>In Progress</Text>
              <Text style={styles.infoValue}>
                {skills.filter((s) => !s.completed).length}
              </Text>
            </View>
          </View>
        </View>

        {/* Danger Zone Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, styles.dangerTitle]}>
            Danger Zone
          </Text>

          <TouchableOpacity
            style={[styles.actionCard, styles.dangerCard]}
            onPress={handleClearAll}
            disabled={loading}
          >
            <View style={[styles.iconCircle, styles.deleteIcon]}>
              <MaterialIcons name="delete-forever" size={28} color="#fff" />
            </View>
            <View style={styles.actionContent}>
              <Text style={[styles.actionTitle, styles.dangerText]}>
                Clear All Data
              </Text>
              <Text style={styles.actionDescription}>
                Permanently delete all skills
              </Text>
            </View>
            <MaterialIcons name="arrow-forward" size={24} color="#e74c3c" />
          </TouchableOpacity>
        </View>

        {/* Version Info */}
        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>GitGud v1.2.0</Text>
          <Text style={styles.versionSubtext}>
            Keep improving, one skill at a time
          </Text>
        </View>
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
    padding: 16,
    gap: 24,
    paddingBottom: 20,
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#2c3e50",
    marginBottom: 4,
  },
  dangerTitle: {
    color: "#e74c3c",
  },
  actionCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  dangerCard: {
    borderLeftWidth: 4,
    borderLeftColor: "#e74c3c",
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  exportIcon: {
    backgroundColor: "#3498db",
  },
  importIcon: {
    backgroundColor: "#27ae60",
  },
  deleteIcon: {
    backgroundColor: "#e74c3c",
  },
  actionContent: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2c3e50",
  },
  actionDescription: {
    fontSize: 12,
    color: "#7f8c8d",
    marginTop: 2,
  },
  dangerText: {
    color: "#e74c3c",
  },
  infoCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  infoItem: {
    flex: 1,
    alignItems: "center",
  },
  divider: {
    width: 1,
    backgroundColor: "#ecf0f1",
  },
  infoLabel: {
    fontSize: 12,
    color: "#7f8c8d",
  },
  infoValue: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2c3e50",
    marginTop: 6,
  },
  versionContainer: {
    alignItems: "center",
    gap: 4,
    paddingVertical: 16,
  },
  versionText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#7f8c8d",
  },
  versionSubtext: {
    fontSize: 12,
    color: "#95a5a6",
  },
});
