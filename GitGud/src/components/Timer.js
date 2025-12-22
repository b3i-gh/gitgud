import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export default function Timer({ duration, onComplete }) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isRunning, setIsRunning] = useState(false);
  const [isSessionStarted, setIsSessionStarted] = useState(false);

  useEffect(() => {
    let interval;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            setIsSessionStarted(false);
            onComplete();
            return duration;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft, duration, onComplete]);

  const formatTime = (seconds) => {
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

  const handleStartSession = () => {
    setIsSessionStarted(true);
    setTimeLeft(duration);
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(!isRunning);
  };

  const handleStop = () => {
    Alert.alert(
      "Stop Session?",
      "Are you sure you want to stop this session?",
      [
        { text: "Cancel", onPress: () => {} },
        {
          text: "Stop",
          onPress: () => {
            setIsSessionStarted(false);
            setIsRunning(false);
            setTimeLeft(duration);
          },
          style: "destructive",
        },
      ]
    );
  };

  const progressPercentage = ((duration - timeLeft) / duration) * 100;

  return (
    <View style={styles.container}>
      {!isSessionStarted ? (
        // Not started
        <View style={styles.notStartedContainer}>
          <MaterialIcons name="timer" size={64} color="#3498db" />
          <Text style={styles.durationText}>{formatTime(duration)}</Text>
          <TouchableOpacity
            style={styles.startButton}
            onPress={handleStartSession}
          >
            <MaterialIcons name="play-arrow" size={32} color="#fff" />
            <Text style={styles.startButtonText}>Start Session</Text>
          </TouchableOpacity>
        </View>
      ) : (
        // Session in progress
        <View style={styles.sessionContainer}>
          {/* Progress Circle Visualization */}
          <View style={styles.timerDisplay}>
            <View
              style={[
                styles.progressCircle,
                { opacity: progressPercentage / 100 },
              ]}
            />
            <View style={styles.timerContent}>
              <Text style={styles.timeText}>{formatTime(timeLeft)}</Text>
              <Text style={styles.progressLabel}>
                {Math.round(progressPercentage)}% Complete
              </Text>
            </View>
          </View>

          {/* Control Buttons */}
          <View style={styles.controlsContainer}>
            <TouchableOpacity
              style={[styles.controlButton, styles.pauseButton]}
              onPress={handlePause}
            >
              <MaterialIcons
                name={isRunning ? "pause" : "play-arrow"}
                size={28}
                color="#fff"
              />
              <Text style={styles.controlButtonText}>
                {isRunning ? "Pause" : "Resume"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.controlButton, styles.stopButton]}
              onPress={handleStop}
            >
              <MaterialIcons name="stop" size={28} color="#fff" />
              <Text style={styles.controlButtonText}>Stop</Text>
            </TouchableOpacity>
          </View>

          {/* Status Text */}
          <Text style={styles.statusText}>
            {isRunning ? "Session in progress..." : "Session paused"}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  notStartedContainer: {
    alignItems: "center",
    gap: 20,
    paddingVertical: 24,
  },
  durationText: {
    fontSize: 36,
    fontWeight: "700",
    color: "#2c3e50",
  },
  startButton: {
    backgroundColor: "#27ae60",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  startButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  sessionContainer: {
    alignItems: "center",
    gap: 20,
    paddingVertical: 24,
  },
  timerDisplay: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "#ecf0f1",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
  },
  progressCircle: {
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundColor: "#3498db",
    borderRadius: 100,
  },
  timerContent: {
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1,
  },
  timeText: {
    fontSize: 48,
    fontWeight: "700",
    color: "#2c3e50",
  },
  progressLabel: {
    fontSize: 12,
    color: "#7f8c8d",
    marginTop: 4,
  },
  controlsContainer: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
  },
  controlButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 12,
    borderRadius: 8,
  },
  pauseButton: {
    backgroundColor: "#f39c12",
  },
  stopButton: {
    backgroundColor: "#e74c3c",
  },
  controlButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  statusText: {
    fontSize: 14,
    color: "#7f8c8d",
    fontStyle: "italic",
  },
});
