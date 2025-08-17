import { TasksStackParamList } from "@/app/navigation/navigationTypes";
import { insertTaskAsync } from "@/db/db";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "expo-router";
import { useState, useContext } from "react";
import { TextInput, View, StyleSheet, Pressable, Text } from "react-native";
import { ThemeContext } from "@/context/ThemeContext";
import { LanguageContext } from "@/context/LanguageContext";
import { translations } from "@/constants/translations";

export default function AddTaskScreen() {
  type TasksListNavProp = NativeStackNavigationProp<TasksStackParamList, 'TasksList'>;
  const [title, setTitle] = useState('');
  const [deadline, setDeadline] = useState('');

  const navigation = useNavigation<TasksListNavProp>();
  const { theme } = useContext(ThemeContext);
const { language } = useContext(LanguageContext); 
  const t = translations[language];               
  const handleSave = async () => {
    if (title.trim() === '') return;
    await insertTaskAsync(title, deadline);
    navigation.goBack();
  };

  return (
    <View style={[styles.container, { backgroundColor: theme === 'dark' ? '#000' : '#fff' }]}>
      <TextInput
        placeholder={t.title}
        placeholderTextColor={theme === 'dark' ? '#aaa' : '#666'}
        style={[styles.input, { backgroundColor: theme === 'dark' ? '#1a1a1a' : '#f3f3f3', color: theme === 'dark' ? '#fff' : '#000' }]}
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        placeholder={t.deadline} 
        placeholderTextColor={theme === 'dark' ? '#aaa' : '#666'}
        style={[styles.input, { backgroundColor: theme === 'dark' ? '#1a1a1a' : '#f3f3f3', color: theme === 'dark' ? '#fff' : '#000' }]}
        value={deadline}
        onChangeText={setDeadline}
      />
      <Pressable
        onPress={handleSave}
        style={({ pressed }) => [
          styles.saveButton,
          {
            backgroundColor: theme === 'dark' ? '#9b59b6' : '#d1b3ff',
            opacity: pressed ? 0.8 : 1,
          },
        ]}
      >
        <Text style={styles.saveButtonText}>{t.add}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: {
    borderRadius: 12,
    padding: 14,
    marginBottom: 15,
    fontSize: 16,
  },
  saveButton: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#9b59b6',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 4,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

