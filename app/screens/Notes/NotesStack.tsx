import { createNativeStackNavigator } from '@react-navigation/native-stack';
import NotesListScreen from './NotesListScreen';
import AddNoteScreen from './AddNoteScreen';
import NoteDetail from './NoteDetail';
import { LanguageContext } from '@/context/LanguageContext';
import { useContext } from 'react';
import { translations } from '@/constants/translations';


const Stack = createNativeStackNavigator();

export default function NotesStack() {
   const {language}=useContext(LanguageContext)
         const t = translations[language]; 
  return (
    <Stack.Navigator>
      <Stack.Screen name="NotesList" component={NotesListScreen} options={{ title: t.notes }} />
      <Stack.Screen name="AddNote" component={AddNoteScreen} options={{ title: t.newNote }} />
      <Stack.Screen name="NoteDetail" component={NoteDetail} options={{ title: t.noteDetail }} />
    </Stack.Navigator>
  );
}
