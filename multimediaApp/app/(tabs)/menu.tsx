import React from 'react';
import { useRouter } from 'expo-router';
import SongsView from '../views/SongsView';

const songs = [
  {
    id: 1,
    name: 'Lluvia de Estrellas',
    artist: 'DJ Luna',
    image: require('../../assets/img1.jpg'),
    file: require('../../assets/song1.mp3'),
  },
  {
    id: 2,
    name: 'Café Nocturno',
    artist: 'Sonic Band',
    image: require('../../assets/img2.jpg'),
    file: require('../../assets/song2.mp3'),
  },
  {
    id: 3,
    name: 'Canción Rota',
    artist: 'Error 404',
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
      },
    });
  }

  return <SongsView songs={songs} onSelect={handleSelect} />;
}
