import React from "react";
import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { SkillProvider } from "../src/context/SkillContext";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }} edges={["left", "right", "bottom"]}>
        <SkillProvider>
          <Stack
            screenOptions={{
              contentStyle: {
                backgroundColor: "#F0FDFB",
              },
            }}
          >
            <Stack.Screen
              name="index"
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="skill-detail"
              options={{
                headerShown: true,
                headerTitle: "Skill Details",
                headerTintColor: "#fff",
                headerStyle: {
                  backgroundColor: "#0F7860",
                  height: 50,
                  paddingTop: 0,
                  paddingBottom: 0,
                },
                headerTitleStyle: {
                  color: "#fff",
                  fontWeight: "600",
                  fontSize: 16,
                  marginTop: 0,
                  marginBottom: 0,
                },
              }}
            />
            <Stack.Screen
              name="settings"
              options={{
                headerShown: true,
                headerTitle: "Settings",
                headerTintColor: "#fff",
                headerStyle: {
                  backgroundColor: "#0F7860",
                  height: 50,
                  paddingTop: 0,
                  paddingBottom: 0,
                },
                headerTitleStyle: {
                  color: "#fff",
                  fontWeight: "600",
                  fontSize: 16,
                  marginTop: 0,
                  marginBottom: 0,
                },
              }}
            />
          </Stack>
        </SkillProvider>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}
