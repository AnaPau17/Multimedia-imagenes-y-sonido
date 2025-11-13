import React from 'react';
import { useRouter } from 'expo-router';
import HomeView from '../views/HomeView';

export default function HomeScreen() {
  const router = useRouter();
  return <HomeView onNavigate={() => router.push('./menu')} />;
}
