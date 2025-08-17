import { ThemeContext } from "@/context/ThemeContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useContext, useState } from "react";
import { Alert, StyleSheet, Switch, Text, View } from "react-native";
import { LanguageContext } from "@/context/LanguageContext";
import { translations } from "@/constants/translations";
import { Button, Menu, Provider } from "react-native-paper";
import { useUser } from "@/context/UserContext";
import { useNavigation } from "@react-navigation/native";

export default function SettingsScreen() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { language, setLanguage } = useContext(LanguageContext);
  const { setName } = useUser(); 
  const navigation = useNavigation<any>();
  const t = translations[language];

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('username');
      await AsyncStorage.removeItem('bio');
      await AsyncStorage.removeItem('avatar');

      setName('User');

      Alert.alert('Çıxış edildi', 'İstifadəçi məlumatları silindi.');
    } catch (err) {
      Alert.alert('Xəta', 'Logout zamanı problem baş verdi');
    }
  };

  const [menuVisible, setMenuVisible] = useState(false);
  const openMenu = () => setMenuVisible(true);
  const closeMenu = () => setMenuVisible(false);

  return (
    <Provider>
      <View style={[styles.container, { backgroundColor: theme === "dark" ? "#000" : "#fff" }]}>
        <Text style={[styles.title, { color: theme === "dark" ? "#fff" : "#000" }]}>{t.settings}</Text>

        <View style={styles.row}>
          <Text style={{ color: theme === "dark" ? "#fff" : "#000" }}>Dark Mode</Text>
          <Switch value={theme === "dark"} onValueChange={toggleTheme} />
        </View>

        <View style={styles.row}>
          <Text style={{ color: theme === "dark" ? "#fff" : "#000" }}>{t.languageSelection}</Text>

          <Menu
            visible={menuVisible}
            onDismiss={closeMenu}
            anchor={
              <Button
                mode="contained"
                onPress={openMenu}
                style={{ backgroundColor: theme === "dark" ? "#555" : "#ddd" }}
              >
                {language.toUpperCase()}
              </Button>
            }
          >
            <Menu.Item onPress={() => { setLanguage("az"); closeMenu(); }} title={t.az} />
            <Menu.Item onPress={() => { setLanguage("en"); closeMenu(); }} title={t.en} />
            <Menu.Item onPress={() => { setLanguage("ru"); closeMenu(); }} title={t.ru} />
          </Menu>
        </View>

        <Button
          mode="contained"
          onPress={handleLogout}
          style={{ marginTop: 20, backgroundColor: "red" }}
        >
          {t.logout || "Çıxış"}
        </Button>
      </View>
    </Provider>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
});


