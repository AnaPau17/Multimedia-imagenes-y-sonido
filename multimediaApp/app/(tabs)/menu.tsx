import React from 'react';
import { View, Button } from 'react-native';
import { useRouter } from 'expo-router';
import SongsView from '../views/SongsView';

const songs = [
  {
    id: 1,
    name: 'Drew Barrymore',
    artist: 'Bryce Vine',
    image: require('../../assets/img1.jpg'),
    file: require('../../assets/song1.mp3'),
  },
  {
    id: 2,
    name: 'Line Without a Hook',
    artist: 'Ricky Montgomery',
    image: require('../../assets/img2.jpg'),
    file: require('../../assets/song2.mp3'),
  },
  {
    id: 3,
    name: 'Swoon',
    artist: 'Beach Weather',
    image: require('../../assets/img3.jpg'),
    file: require('../../assets/broken.mp3'),
  },
];

export default function MenuScreen() {
  const router = useRouter();

  function handleSelect(song: any) {
    router.push({
      pathname: './player',
      params: {
        id: song.id.toString(),
        name: song.name,
        artist: song.artist,
        image: song.image, 
      },
    });
  }

  return (
    <>
      <SongsView songs={songs} onSelect={handleSelect} />
      <View style={{ padding: 20, backgroundColor: '#000' }}>
        <Button
          title="Ver Historial"
          onPress={() => router.push('./history')}
          color="#1DB954"
        />
      </View>
    </>
  );
}