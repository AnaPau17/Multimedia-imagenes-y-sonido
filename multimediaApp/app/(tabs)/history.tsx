import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { getLogs, initDB } from '../models/database';
import { useRouter } from 'expo-router';

export default function HistoryScreen() {
  const [logs, setLogs] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    initDB();
    loadLogs();
  }, []);

  async function loadLogs() {
    const result = await getLogs();
    setLogs(result);
  }

  return (
    <View style={styles.container}>
      {/* Flechita para volver */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backText}>⬅ Volver</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Historial de Transacciones</Text>

      <FlatList
        data={logs}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View
            style={[
              styles.item,
              { backgroundColor: item.status === 'EXITOSA' ? '#1DB954' : '#e74c3c' },
            ]}
          >
            <Text style={styles.text}>
              {item.song} - {item.status}
            </Text>
            <Text style={styles.date}>{item.date}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', padding: 20, paddingTop: 100 },
  title: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 10,
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
  },
  backText: {
    color: '#fff',
    fontSize: 26,
  },
  item: { padding: 10, borderRadius: 10, marginVertical: 5 },
  text: { color: '#fff', fontSize: 16 },
  date: { color: '#ccc', fontSize: 12 },
});
