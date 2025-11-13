import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import Slider from '@react-native-community/slider';

export default function PlayerView({
  name,
  artist,
  isPlaying,
  onBack,
  onTogglePlay,
  onSeek,
  onVolumeChange,
  currentPosition,
  duration,
  volume,
}: any) {
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Text style={{ color: '#fff' }}>⬅ Volver</Text>
      </TouchableOpacity>

      <Image source={require('../../assets/img1.jpg')} style={styles.image} />

      <Text style={styles.title}>{name}</Text>
      <Text style={styles.artist}>{artist}</Text>

      <View style={styles.progressContainer}>
        <Text style={styles.time}>{formatTime(currentPosition)}</Text>
        <Slider
          style={{ flex: 1 }}
          minimumValue={0}
          maximumValue={duration}
          value={currentPosition}
          minimumTrackTintColor="#1DB954"
          maximumTrackTintColor="#fff"
          onSlidingComplete={onSeek}
        />
        <Text style={styles.time}>{formatTime(duration - currentPosition)}</Text>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity onPress={() => onSeek(-10)}>
          <Text style={styles.controlBtn}>⏮ 10s</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onTogglePlay}>
          <Text style={styles.controlBtn}>{isPlaying ? '⏸' : '▶'}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onSeek(10)}>
          <Text style={styles.controlBtn}>10s ⏭</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.volumeContainer}>
        <Text style={{ color: '#fff' }}>Volumen</Text>
        <Slider
          style={{ width: '80%' }}
          minimumValue={0}
          maximumValue={1}
          value={volume}
          minimumTrackTintColor="#1DB954"
          maximumTrackTintColor="#fff"
          onValueChange={onVolumeChange}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', alignItems: 'center', paddingTop: 50 },
  backButton: { position: 'absolute', top: 50, left: 20 },
  image: { width: 200, height: 200, borderRadius: 20, marginBottom: 20 },
  title: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
  artist: { color: '#ccc', fontSize: 20, marginBottom: 20 },
  progressContainer: { flexDirection: 'row', alignItems: 'center', width: '90%', marginBottom: 20 },
  time: { color: '#fff', width: 40, textAlign: 'center' },
  controls: { flexDirection: 'row', justifyContent: 'space-around', width: '60%', marginBottom: 20 },
  controlBtn: { color: '#1DB954', fontSize: 24 },
  volumeContainer: { marginTop: 20, alignItems: 'center' },
});
