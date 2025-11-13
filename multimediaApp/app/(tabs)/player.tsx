import React, { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { playSong, pauseSong, resumeSong, seekSong, setVolume, setUpdateStatus } from '../controllers/songController';
import { initDB } from '../models/database';
import PlayerView from '../views/PlayerView';

export default function PlayerScreen() {
  const { id, name, artist } = useLocalSearchParams();
  const router = useRouter();

  const songFiles: Record<string, any> = {
    '1': require('../../assets/song1.mp3'),
    '2': require('../../assets/song2.mp3'),
    '3': require('../../assets/broken.mp3'),
  };
  const file = songFiles[id as string];

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentPosition, setCurrentPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVol] = useState(1);

  useEffect(() => {
    initDB();

    setUpdateStatus((status: any) => {
      if (status.isLoaded) {
        setCurrentPosition(status.positionMillis / 1000);
        setDuration(status.durationMillis ? status.durationMillis / 1000 : 0);
        setIsPlaying(status.isPlaying);
      }
    });

    handlePlay();

    return () => {
      pauseSong();
    };
  }, []);

  async function handlePlay() {
    try {
      setIsPlaying(true);
      await playSong(file, name as string);
    } catch (error) {
      Alert.alert('Error', `La canción "${name}" está rota`);
    }
  }

  function togglePlayPause() {
    if (isPlaying) {
      pauseSong();
      setIsPlaying(false);
    } else {
      resumeSong();
      setIsPlaying(true);
    }
  }

  function handleSeek(seconds: number) {
    seekSong(seconds);
  }

  function handleVolume(val: number) {
    setVol(val);
    setVolume(val);
  }

  return (
    <PlayerView
      name={name}
      artist={artist}
      isPlaying={isPlaying}
      onBack={() => router.push('./menu')}
      onTogglePlay={togglePlayPause}
      onSeek={handleSeek}
      currentPosition={currentPosition}
      duration={duration}
      onVolumeChange={handleVolume}
      volume={volume}
    />
  );
}
