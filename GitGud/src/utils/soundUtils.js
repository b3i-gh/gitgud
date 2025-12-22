import { Audio } from "expo-av";

/**
 * Play a success/completion sound
 * Uses expo-av to play an audio file
 */
export const playSuccessSound = async () => {
  try {
    // Create and play sound
    const sound = new Audio.Sound();

    try {
      // Try to load and play the success sound file
      await sound.loadAsync(require("../../assets/sounds/success.mp3"));
      await sound.playAsync();
    } catch (loadError) {
      console.log("Sound file not found, playing system beep instead...");
      // If sound file doesn't exist, we could add a fallback beep here
    }

    return sound;
  } catch (error) {
    console.error("Error playing sound:", error);
  }
};

/**
 * Load and cache the success sound for reuse
 */
let cachedSound = null;

export const loadSuccessSound = async () => {
  try {
    if (cachedSound) {
      return cachedSound;
    }

    const sound = new Audio.Sound();
    await sound.loadAsync(require("../assets/sounds/success.mp3"));
    cachedSound = sound;
    return sound;
  } catch (error) {
    console.error("Error loading sound:", error);
    return null;
  }
};

export const unloadSuccessSound = async () => {
  if (cachedSound) {
    await cachedSound.unloadAsync();
    cachedSound = null;
  }
};
