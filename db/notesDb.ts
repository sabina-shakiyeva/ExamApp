import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Note {
  id: string;
  title: string;
  content: string;
  reminderDate?: string; 
}

const NOTES_KEY = 'notes';

export const getNotes = async (): Promise<Note[]> => {
  const json = await AsyncStorage.getItem(NOTES_KEY);
  return json ? JSON.parse(json) : [];
};

export const saveNotes = async (notes: Note[]) => {
  await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes));
};

export const insertNote = async (title: string, content: string, reminderDate?: string) => {
  const notes = await getNotes();
  const newNote: Note = {
    id: Date.now().toString(),
    title,
    content,
    reminderDate,
  };
  notes.unshift(newNote); 
  await saveNotes(notes);
  return newNote;
};

export const updateNote = async (id: string, title: string, content: string, reminderDate?: string) => {
  const notes = await getNotes();
  const idx = notes.findIndex(n => n.id === id);
  if (idx !== -1) {
    notes[idx] = { id, title, content, reminderDate };
    await saveNotes(notes);
  }
};

export const deleteNote = async (id: string) => {
  const notes = await getNotes();
  await saveNotes(notes.filter(n => n.id !== id));
};

