import { deleteNote, getNotes, Note } from "@/db/notesDb";
import { useNavigation } from "expo-router";
import { useEffect, useState, useContext } from "react";
import { StyleSheet, Text, TouchableOpacity, View, FlatList } from "react-native";
import { ThemeContext } from "@/context/ThemeContext"; 
import { Ionicons } from "@expo/vector-icons";
import { LanguageContext } from "@/context/LanguageContext";
import { translations } from "@/constants/translations";

export default function NotesListScreen() {
  const [notes, setNotes] = useState<Note[]>([]);
  const navigation = useNavigation<any>();
  const { theme } = useContext(ThemeContext);
   const {language}=useContext(LanguageContext)
         const t = translations[language]; 
  const loadNotes = async () => {
    const data = await getNotes();
    setNotes(data);
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", loadNotes);
    return unsubscribe;
  }, [navigation]);

  const onDelete = async (id: string) => {
    await deleteNote(id);
    loadNotes();
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme === "dark" ? "#1c1c1e" : "#f9f6ff" },
      ]}
    >
    
      <TouchableOpacity
        style={[
          styles.addButton,
          { backgroundColor: theme === "dark" ? "#a78bfa" : "#c4b5fd" },
        ]}
        onPress={() => navigation.navigate("AddNote" as never)}
      >
        <Ionicons name="add-circle-outline" size={22} color="#fff" />
        <Text style={styles.addButtonText}>{t.newNote}</Text>
      </TouchableOpacity>

    
      <FlatList
        data={notes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              navigation.navigate(
                "NoteDetail" as never,
                { note: item } as never
              )
            }
          >
            <View
              style={[
                styles.noteItem,
                {
                  backgroundColor:
                    theme === "dark" ? "#2c2c2e" : "#fff",
                  borderColor: theme === "dark" ? "#6d28d9" : "#ddd",
                },
              ]}
            >
              <Text
                style={[
                  styles.noteTitle,
                  { color: theme === "dark" ? "#e5e7eb" : "#222" },
                ]}
              >
                {item.title}
              </Text>

              <TouchableOpacity onPress={() => onDelete(item.id)}>
                <Ionicons
                  name="trash-outline"
                  size={22}
                  color={theme === "dark" ? "#f87171" : "#dc2626"}
                />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    borderRadius: 10,
    marginBottom: 15,
  },
  addButtonText: {
    marginLeft: 8,
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  noteItem: {
    padding: 15,
    marginBottom: 12,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    borderWidth: 1,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  noteTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
});

