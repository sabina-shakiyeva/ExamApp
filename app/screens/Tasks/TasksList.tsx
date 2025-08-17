import React, { useCallback, useContext, useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Pressable } from 'react-native';
import { getTasksAsync, toggleTaskCompleteAsync } from '@/db/db';
import { Task } from '@/types/task';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { TasksStackParamList } from '@/app/navigation/navigationTypes';
import { ThemeContext } from '@/context/ThemeContext';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome5 } from '@expo/vector-icons';
import { LanguageContext } from '@/context/LanguageContext';
import { translations } from '@/constants/translations';

export default function TasksScreen() {
  type TasksListNavProp = NativeStackNavigationProp<TasksStackParamList, 'TasksList'>;
  const { theme } = useContext(ThemeContext);
  const {language}=useContext(LanguageContext)
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filterCompleted, setFilterCompleted] = useState<boolean | null>(null);
   const t = translations[language]; 
  const navigation = useNavigation<TasksListNavProp>();

  const loadTasks = useCallback(async () => {
    const allTasks = await getTasksAsync();
    let filteredTasks = allTasks;
    if (filterCompleted !== null) {
      filteredTasks = allTasks.filter(t => t.completed === filterCompleted);
    }
    setTasks(filteredTasks);
  }, [filterCompleted]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', loadTasks);
    return unsubscribe;
  }, [navigation, loadTasks]);

  useEffect(() => {
    loadTasks();
  }, [filterCompleted, loadTasks]);

  const toggleComplete = async (task: Task) => {
    await toggleTaskCompleteAsync(task.id, !task.completed);
    loadTasks();
  };

  const filterButtons = [
    { title: 'Hamısı', value: null },
    { title: 'Tamamlanmamış', value: false },
    { title: 'Tamamlanmış', value: true },
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme === 'dark' ? '#000' : '#fff' }]}>
      <Pressable
        style={[styles.addButton, { backgroundColor: theme === 'dark' ? '#9b59b6' : '#d1b3ff' }]}
        onPress={() => navigation.navigate('AddTask')}
      >
        <Text style={styles.addButtonText}>{t.newTask}</Text>
      </Pressable>

      <View style={styles.filters}>
        {[
    { title: t.all, value: null },          
    { title: t.incomplete, value: false },   
    { title: t.complete, value: true },     
  ].map(btn => (
    <Pressable
      key={btn.title}
      style={[
        styles.filterButton,
        { backgroundColor: filterCompleted === btn.value ? '#9b59b6' : '#f3e8ff' },
      ]}
      onPress={() => setFilterCompleted(btn.value)}
    >
       
            <Text style={[styles.filterButtonText, { color: filterCompleted === btn.value ? '#fff' : '#9b59b6' }]}>{btn.title}</Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={tasks}
        extraData={tasks}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <Pressable
      onPress={() => navigation.navigate('TaskDetail', { task: item })}
    >
          <LinearGradient
            colors={theme === 'dark' ? ['#1a1a1a', '#2b0e3f'] : ['#ffffff', '#f3e8ff']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.taskCard}
          >
            <View style={styles.taskHeader}>
              <Text style={[styles.taskTitle, { color: theme === 'dark' ? '#d1b3ff' : '#9b59b6' }]}>{item.title}</Text>
              <Pressable onPress={() => toggleComplete(item)}>
                <FontAwesome5
                  name={item.completed ? 'check-square' : 'square'}
                  size={24}
                  color={theme === 'dark' ? '#d1b3ff' : '#9b59b6'}
                />
              </Pressable>
            </View>
            <Text style={[styles.taskDeadline, { color: theme === 'dark' ? '#fff' : '#000' }]}>{item.deadline}</Text>
          </LinearGradient>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  addButton: {
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  addButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  filters: { flexDirection: 'row', justifyContent: 'space-around', marginVertical: 10 },
  filterButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  filterButtonText: { fontWeight: '600' },
  taskCard: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#9b59b6',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 4,
  },
  taskHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  taskTitle: { fontSize: 18, fontWeight: 'bold' },
  taskDeadline: { fontSize: 14 },
});
