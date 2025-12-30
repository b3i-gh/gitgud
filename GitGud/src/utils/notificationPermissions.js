import * as Notifications from "expo-notifications";
import { Alert, Platform } from "react-native";

/**
 * Request notification permissions from the user
 * Shows appropriate dialogs and handles user responses
 */
export async function requestNotificationPermissions() {
  try {
    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();

    let finalStatus = existingStatus;

    // Only ask if permissions have not already been determined
    if (existingStatus !== "granted") {
      // Show explanation before requesting
      if (Platform.OS === "ios") {
        // iOS requires user action to request permissions
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      } else {
        // Android - just request
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
    }

    if (finalStatus !== "granted") {
      Alert.alert(
        "Notification Permission Required",
        "GitGud needs notification permissions to keep your timer running in the background and notify you when sessions complete.",
        [{ text: "OK" }]
      );
      return false;
    }

    return true;
  } catch (error) {
    console.error("Error requesting notification permissions:", error);
    return false;
  }
}

/**
 * Check if notification permissions are granted
 */
export async function hasNotificationPermissions() {
  try {
    const { status } = await Notifications.getPermissionsAsync();
    return status === "granted";
  } catch (error) {
    console.error("Error checking notification permissions:", error);
    return false;
  }
}
