import * as SQLite from 'expo-sqlite';

export const db = SQLite.openDatabaseSync('songs.db');

export function initDB() {
  db.execAsync(`
    CREATE TABLE IF NOT EXISTS logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      song TEXT,
      status TEXT,
      date TEXT
    );
  `);
}

export async function saveTransaction(song: string, status: string) {
  const date = new Date().toLocaleString();
  await db.runAsync(
    'INSERT INTO logs (song, status, date) VALUES (?, ?, ?)',
    [song, status, date]
  );
}

export async function getLogs() {
  const result = await db.getAllAsync('SELECT * FROM logs ORDER BY id DESC');
  return result;
}
