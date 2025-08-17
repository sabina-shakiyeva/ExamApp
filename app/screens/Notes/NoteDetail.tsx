import { deleteNote, updateNote, Note } from "@/db/notesDb";
import { useRoute, useNavigation } from "@react-navigation/native";
import { Button, StyleSheet, Text, TextInput, View, Alert } from "react-native";
import { useContext, useState } from "react";
import { ThemeContext } from "@/context/ThemeContext";
import { LanguageContext } from "@/context/LanguageContext";
import { translations } from "@/constants/translations";

export default function NoteDetail() {
  const navigation = useNavigation();
  const route = useRoute();
  const { theme } = useContext(ThemeContext);
  const {language} = useContext(LanguageContext);
  const t = translations[language]; 

  const note = (route.params as { note: Note }).note;

  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);

  const onDelete = async () => {
    await deleteNote(note.id);
    navigation.goBack();
  };

  const onUpdate = async () => {
    if (!title || !content) {
      Alert.alert(t.error || 'Error', t.fillFields || 'Please fill all fields');
      return;
    }
    await updateNote(note.id, title, content, note.reminderDate);
    Alert.alert(t.success || 'Success', t.updated || 'Note updated successfully');
    navigation.goBack();
  };

  return (
    <View
      style={[styles.container, { backgroundColor: theme === "dark" ? "#1a0a3d" : "#f3e8ff" }]}
    >
      <View style={[styles.card, { backgroundColor: theme === "dark" ? "#2b0e3f" : "#fff" }]}>
        <TextInput
          style={[styles.title, { color: theme === "dark" ? "#d1b3ff" : "#9b59b6" }]}
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={[styles.content, { color: theme === "dark" ? "#d1b3ff" : "#9b59b6" }]}
          value={content}
          onChangeText={setContent}
          multiline
        />
        <View style={styles.buttonRow}>
          <View style={{ flex: 1, marginRight: 8 }}>
            <Button
              title={t.delete}
              onPress={onDelete}
              color={theme === "dark" ? "#ff6b6b" : "#e74c3c"}
            />
          </View>
          <View style={{ flex: 1, marginRight: 8 }}>
            <Button
              title={t.update}
              onPress={onUpdate}
              color={theme === "dark" ? "#9b59b6" : "#d1b3ff"}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Button
              title={t.close}
              onPress={() => navigation.goBack()}
              color={theme === "dark" ? "#d1b3ff" : "#9b59b6"}
            />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  card: { padding: 20, borderRadius: 12, elevation: 3, shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 6, shadowOffset: { width: 0, height: 3 } },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  content: { fontSize: 16, marginBottom: 20, lineHeight: 22 },
  buttonRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 20 },
});



