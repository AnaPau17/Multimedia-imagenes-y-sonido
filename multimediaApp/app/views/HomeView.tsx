import React from 'react';
import { View, Text, Image, Button, StyleSheet } from 'react-native';

export default function HomeView({ onNavigate }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mas Bosque Manu</Text>
      <Image source={require('../../assets/ruta.jpg')} style={styles.image} />
      <Button title="Ir al menú de canciones" onPress={onNavigate} color="#1DB954" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#000' },
  title: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  image: { width: 200, height: 200, borderRadius: 20, marginBottom: 20 },
});
