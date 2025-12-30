import * as Notifications from "expo-notifications";
import { AppState } from "react-native";

// Configure how notifications should be handled when app is in foreground
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

class BackgroundTimerService {
  constructor() {
    this.timerId = null;
    this.notificationId = null;
    this.startTime = null;
    this.duration = 0;
    this.isPaused = false;
    this.pausedTimeLeft = 0;
    this.onCompleteCallback = null;
    this.onTickCallback = null;
    this.appStateSubscription = null;
  }

  async requestPermissions() {
    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    return finalStatus === "granted";
  }

  async start(durationInSeconds, onComplete, onTick) {
    try {
      // Request notification permissions
      const hasPermission = await this.requestPermissions();
      if (!hasPermission) {
        console.warn("Notification permissions not granted");
        // Continue anyway with limited functionality
      }

      this.duration = durationInSeconds;
      this.onCompleteCallback = onComplete;
      this.onTickCallback = onTick;
      this.startTime = Date.now();
      this.isPaused = false;

      // Cancel any existing notifications
      if (this.notificationId) {
        await Notifications.dismissNotificationAsync(this.notificationId);
      }

      // Create persistent notification
      await this.showNotification(durationInSeconds);

      // Start the timer
      this.startInterval();

      // Monitor app state changes
      this.setupAppStateListener();
    } catch (error) {
      console.error("Error starting background timer:", error);
    }
  }

  startInterval() {
    if (this.timerId) {
      clearInterval(this.timerId);
    }

    this.timerId = setInterval(() => {
      if (this.isPaused) return;

      const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
      const timeLeft = this.duration - elapsed;

      if (timeLeft <= 0) {
        this.complete();
      } else {
        // Update notification with current time
        this.updateNotification(timeLeft);

        // Call tick callback
        if (this.onTickCallback) {
          this.onTickCallback(timeLeft);
        }
      }
    }, 1000);
  }

  async showNotification(timeLeft) {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    const timeString = `${minutes}:${seconds.toString().padStart(2, "0")}`;

    try {
      const notificationContent = {
        title: "🎯 GitGud Session Active",
        body: `Time remaining: ${timeString}`,
        data: { type: "timer" },
        sticky: true,
        priority: Notifications.AndroidNotificationPriority.HIGH,
      };

      this.notificationId = await Notifications.scheduleNotificationAsync({
        content: notificationContent,
        trigger: null, // Show immediately
      });
    } catch (error) {
      console.error("Error showing notification:", error);
    }
  }

  async updateNotification(timeLeft) {
    if (!this.notificationId) return;

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    const timeString = `${minutes}:${seconds.toString().padStart(2, "0")}`;

    try {
      // Dismiss old notification and create new one
      await Notifications.dismissNotificationAsync(this.notificationId);

      this.notificationId = await Notifications.scheduleNotificationAsync({
        content: {
          title: "🎯 GitGud Session Active",
          body: `Time remaining: ${timeString}`,
          data: { type: "timer" },
          sticky: true,
          priority: Notifications.AndroidNotificationPriority.HIGH,
        },
        trigger: null,
      });
    } catch (error) {
      console.error("Error updating notification:", error);
    }
  }

  setupAppStateListener() {
    // Clean up existing listener
    if (this.appStateSubscription) {
      this.appStateSubscription.remove();
    }

    // Listen for app state changes
    this.appStateSubscription = AppState.addEventListener(
      "change",
      (nextAppState) => {
        if (nextAppState === "active" && this.timerId) {
          // App came to foreground - recalculate time
          if (!this.isPaused) {
            const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
            const timeLeft = this.duration - elapsed;

            if (timeLeft > 0 && this.onTickCallback) {
              this.onTickCallback(timeLeft);
            }
          }
        }
      }
    );
  }

  pause() {
    if (!this.isPaused && this.startTime) {
      this.isPaused = true;
      const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
      this.pausedTimeLeft = this.duration - elapsed;

      if (this.timerId) {
        clearInterval(this.timerId);
        this.timerId = null;
      }

      // Update notification to show paused state
      this.updatePausedNotification();
    }
  }

  resume() {
    if (this.isPaused) {
      this.isPaused = false;
      // Reset start time based on paused time left
      this.duration = this.pausedTimeLeft;
      this.startTime = Date.now();
      this.startInterval();
    }
  }

  async updatePausedNotification() {
    if (!this.notificationId) return;

    const minutes = Math.floor(this.pausedTimeLeft / 60);
    const seconds = this.pausedTimeLeft % 60;
    const timeString = `${minutes}:${seconds.toString().padStart(2, "0")}`;

    try {
      await Notifications.dismissNotificationAsync(this.notificationId);

      this.notificationId = await Notifications.scheduleNotificationAsync({
        content: {
          title: "⏸️ GitGud Session Paused",
          body: `Time remaining: ${timeString}`,
          data: { type: "timer" },
          sticky: true,
          priority: Notifications.AndroidNotificationPriority.HIGH,
        },
        trigger: null,
      });
    } catch (error) {
      console.error("Error updating paused notification:", error);
    }
  }

  async complete() {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }

    // Show completion notification
    try {
      if (this.notificationId) {
        await Notifications.dismissNotificationAsync(this.notificationId);
      }

      await Notifications.scheduleNotificationAsync({
        content: {
          title: "✅ Session Complete!",
          body: "Great job! Your practice session is done.",
          data: { type: "timer_complete" },
          sound: true,
        },
        trigger: null,
      });
    } catch (error) {
      console.error("Error showing completion notification:", error);
    }

    // Call completion callback
    if (this.onCompleteCallback) {
      this.onCompleteCallback();
    }

    this.cleanup();
  }

  async stop() {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }

    if (this.notificationId) {
      await Notifications.dismissNotificationAsync(this.notificationId);
      this.notificationId = null;
    }

    this.cleanup();
  }

  cleanup() {
    if (this.appStateSubscription) {
      this.appStateSubscription.remove();
      this.appStateSubscription = null;
    }

    this.startTime = null;
    this.duration = 0;
    this.isPaused = false;
    this.pausedTimeLeft = 0;
    this.onCompleteCallback = null;
    this.onTickCallback = null;
  }

  getTimeLeft() {
    if (this.isPaused) {
      return this.pausedTimeLeft;
    }

    if (this.startTime) {
      const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
      return Math.max(0, this.duration - elapsed);
    }

    return 0;
  }

  isActive() {
    return this.timerId !== null || this.isPaused;
  }
}

// Export singleton instance
export default new BackgroundTimerService();
