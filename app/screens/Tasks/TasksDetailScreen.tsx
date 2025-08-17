import { TasksStackParamList } from "@/app/navigation/navigationTypes";
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Button, StyleSheet, TextInput, View, Alert } from "react-native";
import { deleteTaskAsync, updateTaskAsync } from '@/db/db';
import { Task } from "@/types/task";
import { LanguageContext } from "@/context/LanguageContext";
import { ThemeContext } from "@/context/ThemeContext";
import { useContext, useState } from "react";
import { LinearGradient } from "expo-linear-gradient";
import { translations } from "@/constants/translations";

type TasksDetailNavProp = NativeStackNavigationProp<TasksStackParamList, 'TaskDetail'>;

export default function TaskDetailScreen() {
  const route = useRoute() as { params: { task: Task } };
  const navigation = useNavigation<TasksDetailNavProp>();
  const task = route.params.task;

  const {language} = useContext(LanguageContext);
  const {theme} = useContext(ThemeContext); 
  const t = translations[language];  

  const [title, setTitle] = useState(task.title);
  const [deadline, setDeadline] = useState(task.deadline);

  const handleDelete = async () => {
    await deleteTaskAsync(task.id);
    navigation.goBack();
  };

  const handleUpdate = async () => {
    if (!title || !deadline) {
      Alert.alert(t.error, t.fillFields);
      return;
    }
    await updateTaskAsync(task.id, title, deadline);
    Alert.alert(t.success, t.updated);
    navigation.goBack();
  };

  return (
    <LinearGradient
      colors={theme === 'dark' ? ['#1a1a1a', '#2b0e3f'] : ['#f3e8ff', '#ffffff']}
      style={styles.container}
    >
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder={t.title}
        placeholderTextColor={theme === 'dark' ? '#aaa' : '#9b59b6'}
        style={[
          styles.input,
          { backgroundColor: theme === 'dark' ? '#2b0e3f' : '#fff', color: theme === 'dark' ? '#d1b3ff' : '#9b59b6' }
        ]}
      />
      <TextInput
        value={deadline}
        onChangeText={setDeadline}
        placeholder={t.deadline}
        placeholderTextColor={theme === 'dark' ? '#aaa' : '#9b59b6'}
        style={[
          styles.input,
          { backgroundColor: theme === 'dark' ? '#2b0e3f' : '#fff', color: theme === 'dark' ? '#d1b3ff' : '#9b59b6' }
        ]}
      />
      <View style={styles.buttonRow}>
        <Button
          title={t.update}
          onPress={handleUpdate}
          color={theme === 'dark' ? '#9b59b6' : '#d1b3ff'}
        />
        <Button
          title={t.delete}
          onPress={handleDelete}
          color={theme === 'dark' ? '#ff6b6b' : '#e74c3c'}
        />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: { 
    borderWidth: 1, 
    borderColor: '#ccc', 
    padding: 14, 
    marginBottom: 15, 
    borderRadius: 12, 
    fontSize: 16 
  },
  buttonRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginTop: 20 
  },
});



