import { createDrawerNavigator } from '@react-navigation/drawer';
import HomeScreen from '../screens/Home/HomeScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import TasksStack from '../screens/Tasks/TasksStack';
import NotesStack from '../screens/Notes/NotesStack';
import WeatherScreen from '../screens/Weather/WeatherScreen';
import NewsStack from '../screens/News/NewsStack';
import SettingsScreen from '../screens/Settings/SettingsScreen';
import {  Theme } from '@react-navigation/native';
const Drawer = createDrawerNavigator();
interface DrawerProps {
  theme: Theme;
  initialRouteName: 'Home' | 'Profile';
}

export default function DrawerNavigator({theme,initialRouteName }: DrawerProps) {
    return(
         <Drawer.Navigator
          initialRouteName={initialRouteName} 
          screenOptions={{
    headerStyle: { backgroundColor: theme.colors.background },
    headerTintColor: theme.colors.text,
    drawerStyle: { backgroundColor: theme.colors.background },
    drawerActiveTintColor: '#d1b3ff',
    drawerInactiveTintColor: theme.colors.text,
  }}>
      <Drawer.Screen name="Home" component={HomeScreen} />
      <Drawer.Screen name="Tasks" component={TasksStack} />
      <Drawer.Screen name="Notes" component={NotesStack} />
      <Drawer.Screen name="Weather" component={WeatherScreen} />
      <Drawer.Screen name="News" component={NewsStack} /> 
      <Drawer.Screen name="Profile" component={ProfileScreen} />
      <Drawer.Screen name="Settings" component={SettingsScreen} />
    </Drawer.Navigator>
        

    )



}