import { UserProvider, useUser } from "@/context/UserContext";
import DrawerNavigator from "./navigation/DrawerNavigation";
import { useContext, useEffect, useState } from "react";
import { ThemeContext, ThemeProvider } from "@/context/ThemeContext";
import { DarkTheme, DefaultTheme } from '@react-navigation/native';
import { initDatabase } from "@/db/db";
import * as Notifications from 'expo-notifications';
import { Platform, View, ActivityIndicator } from 'react-native';
import { LanguageProvider } from "@/context/LanguageContext";
import AsyncStorage from "@react-native-async-storage/async-storage";

function AppContent() {
  const { theme } = useContext(ThemeContext);
  const { setName } = useUser();
  const [loading, setLoading] = useState(true);
  const [initialRoute, setInitialRoute] = useState<'Profile' | 'Home'>('Profile');

  useEffect(() => {
    const checkProfile = async () => {
      const savedName = await AsyncStorage.getItem('username');
      if (savedName) {
        setName(savedName);
        setInitialRoute('Home');
      } else {
        setInitialRoute('Profile');
      }
      setLoading(false);
    };
    checkProfile();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: theme === 'dark' ? '#000' : '#f3e8ff' }}>
        <ActivityIndicator size="large" color="#9b59b6" />
      </View>
    );
  }

  return <DrawerNavigator initialRouteName={initialRoute} theme={theme === 'dark' ? DarkTheme : DefaultTheme} />;
}

export default function App() {
  useEffect(() => {
    initDatabase();

    (async () => {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') alert('Bildiriş icazəsi verilməyib!');

      if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('default', {
          name: 'default',
          importance: Notifications.AndroidImportance.HIGH,
        });
      }
    })();
  }, []);

  return (
    <UserProvider>
      <ThemeProvider>
        <LanguageProvider>
          <AppContent />
        </LanguageProvider>
      </ThemeProvider>
    </UserProvider>
  );
}

