
import { TasksStackParamList } from '@/app/navigation/navigationTypes';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TasksList from './TasksList';
import AddTaskScreen from './AddTaskScreen';
import TaskDetailScreen from './TasksDetailScreen';
import { LanguageContext } from '@/context/LanguageContext';
import { useContext } from 'react';
import { translations } from '@/constants/translations';

const Stack = createNativeStackNavigator<TasksStackParamList>();

export default function TasksStack(){
    const {language}=useContext(LanguageContext)
       const t = translations[language]; 
       
    return(
        <Stack.Navigator>
        <Stack.Screen name="TasksList" component={TasksList} options={{title:t.tasks}}/>
        <Stack.Screen name="AddTask" component={AddTaskScreen} options={{title:t.addTask}}/>
        <Stack.Screen name="TaskDetail" component={TaskDetailScreen} options={{title:'Task Detail'}}/>


        </Stack.Navigator>
        
    )
}
