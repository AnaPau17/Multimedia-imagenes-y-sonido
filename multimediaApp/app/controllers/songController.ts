import { Audio } from 'expo-av';
import * as Sentry from "@sentry/react-native";
import { saveTransaction } from '../models/database';

let currentSound: Audio.Sound | null = null;
let updateStatus: (status: any) => void = () => {};

export async function playSong(file: any, songName: string) {
  if (currentSound) {
    await currentSound.stopAsync();
    await currentSound.unloadAsync();
    currentSound = null;
  }

  if (songName === 'Canción Rota') {
    await saveTransaction(songName, 'FALLIDA');
    Sentry.captureMessage(`Error al reproducir ${songName}`);
    throw new Error('La canción está rota');
  }

  try {
    const { sound, status } = await Audio.Sound.createAsync(file, { shouldPlay: true });
    currentSound = sound;
    sound.setOnPlaybackStatusUpdate(updateStatus);
    await saveTransaction(songName, 'EXITOSA');
    return status;
  } catch (error) {
    await saveTransaction(songName, 'FALLIDA');
    Sentry.captureException(error);
    throw error;
  }
}

export async function pauseSong() {
  if (currentSound) await currentSound.pauseAsync();
}

export async function resumeSong() {
  if (currentSound) await currentSound.playAsync();
}

export async function stopSong() {
  if (currentSound) {
    await currentSound.stopAsync();
    await currentSound.unloadAsync();
    currentSound = null;
  }
}

export async function seekSong(seconds: number) {
  if (currentSound) {
    const status = await currentSound.getStatusAsync();
    if (status.isLoaded) {
      let newPosition = status.positionMillis + seconds * 1000;
      newPosition = Math.max(0, Math.min(newPosition, status.durationMillis || 0));
      await currentSound.setPositionAsync(newPosition);
    }
  }
}

export async function setVolume(volume: number) {
  if (currentSound) await currentSound.setVolumeAsync(volume);
}

export function setUpdateStatus(fn: (status: any) => void) {
  updateStatus = fn;
}
