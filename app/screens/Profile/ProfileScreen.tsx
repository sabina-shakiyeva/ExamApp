import { useUser } from "@/context/UserContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState, useContext } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { ThemeContext } from "@/context/ThemeContext";
import { LanguageContext } from "@/context/LanguageContext";
import { translations } from "@/constants/translations";

export default function ProfileScreen() {
   const {language}=useContext(LanguageContext)
           const t = translations[language]; 
  const { name, setName } = useUser();
  const { theme } = useContext(ThemeContext); 

  const [username, setUsername] = useState('');
  const [bio, setBio] = useState('');
  const [avatar, setAvatar] = useState('👤');

  useEffect(() => {
    const loadProfile = async () => {
      const savedName = await AsyncStorage.getItem('username');
      const savedBio = await AsyncStorage.getItem('bio');
      const savedAvatar = await AsyncStorage.getItem('avatar');
      if (savedName) setUsername(savedName);
      if (savedBio) setBio(savedBio);
      if (savedAvatar) setAvatar(savedAvatar);
    };
    loadProfile();
  }, []);
const handleLogout = async () => {
  await AsyncStorage.removeItem('username');
  await AsyncStorage.removeItem('bio');
  await AsyncStorage.removeItem('avatar');

  setName('User');
  setBio('');
  setAvatar('👤');
  
  Alert.alert('Çıxış edildi', 'İstifadəçi məlumatları silindi.');
};

  const handleSave = async () => {
    try {
      await AsyncStorage.setItem('username', username);
      await AsyncStorage.setItem('bio', bio);
      await AsyncStorage.setItem('avatar', avatar);
      setName(username);
      Alert.alert('Uğurla yadda saxlanıldı!');
    } catch (err) {
      Alert.alert('Xəta baş verdi');
    }
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme === 'dark' ? '#1a0a3d' : '#f3e8ff' },
      ]}
    >
      <Text style={[styles.avatar, { color: theme === 'dark' ? '#d1b3ff' : '#9b59b6' }]}>{avatar}</Text>

      <TextInput
        placeholder={t.name}
        placeholderTextColor={theme === 'dark' ? '#aaa' : '#555'}
        style={[
          styles.input,
          { backgroundColor: theme === 'dark' ? '#2b0e3f' : '#fff', color: theme === 'dark' ? '#fff' : '#000' },
        ]}
        value={username}
        onChangeText={setUsername}
      />

      <TextInput
        placeholder="Bio"
        placeholderTextColor={theme === 'dark' ? '#aaa' : '#555'}
        style={[
          styles.input,
          { backgroundColor: theme === 'dark' ? '#2b0e3f' : '#fff', color: theme === 'dark' ? '#fff' : '#000' },
        ]}
        value={bio}
        onChangeText={setBio}
      />

      <TextInput
        placeholder="Avatar (emoji)"
        placeholderTextColor={theme === 'dark' ? '#aaa' : '#555'}
        style={[
          styles.input,
          { backgroundColor: theme === 'dark' ? '#2b0e3f' : '#fff', color: theme === 'dark' ? '#fff' : '#000' },
        ]}
        value={avatar}
        onChangeText={setAvatar}
      />

      <TouchableOpacity
        onPress={handleSave}
        style={[
          styles.button,
          { backgroundColor: theme === 'dark' ? '#d1b3ff' : '#9b59b6' },
        ]}
      >
        <Text style={styles.buttonText}>Save</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  avatar: { fontSize: 60, textAlign: 'center', marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 15,
    marginBottom: 15,
    borderRadius: 8,
  },
  button: {
    padding: 15,
    borderRadius: 8,
  },
  buttonText: { color: 'white', textAlign: 'center', fontWeight: 'bold' },
});

