import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function SongsView({ songs, onSelect }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Canciones</Text>
      <FlatList
        data={songs}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.item} onPress={() => onSelect(item)}>
            <Image source={item.image} style={styles.image} />
            <View>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.artist}>{item.artist}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', padding: 20 },
  title: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  item: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  image: { width: 60, height: 60, borderRadius: 10, marginRight: 10 },
  name: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  artist: { color: '#ccc', fontSize: 14 },
});
