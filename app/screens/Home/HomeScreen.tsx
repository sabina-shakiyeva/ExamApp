import { RootDrawerParamList } from "@/app/navigation/navigationTypes";
import { ThemeContext } from "@/context/ThemeContext";
import { useUser } from "@/context/UserContext";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { useContext, useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Animated,
  Platform,
} from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { LanguageContext } from "@/context/LanguageContext";
import { translations } from "@/constants/translations";

export default function HomeScreen() {
      const { theme } = useContext(ThemeContext);
  const navigation = useNavigation<NavigationProp<RootDrawerParamList>>();
  const { name,avatar } = useUser();
  const {language} = useContext(LanguageContext);  
  const t = translations[language];    


  const cards = [
    { title: t.tasks, icon: "tasks", screen: "Tasks" },
    { title: t.notes, icon: "sticky-note", screen: "Notes" },
    { title: t.weather, icon: "cloud-sun", screen: "Weather" },
    { title: t.news, icon: "newspaper", screen: "News" },
  ];

  return (
    <LinearGradient
      colors={theme === "dark" ? ["#000000", "#1a1a1a"] : ["#f8f4ff", "#ffffff"]}
      style={[
        styles.container,
       
      ]}
    >
      <Text
        style={[
          styles.greeting,
          { color: theme === "dark" ? "#fff" : "#000" },
        ]}
      >
         {avatar} {t.hello}, {name}
      </Text>

      <View style={styles.cards}>
        {cards.map((item, index) => (
          <PressableCard
            key={index}
            title={item.title}
            icon={item.icon}
            theme={theme}   
            onPress={() => navigation.navigate(item.screen as any)}
          />
        ))}
      </View>
    </LinearGradient>
  );
}


const PressableCard = ({
  title,
  icon,
theme,
  onPress,
}: {
  title: string;
  icon: string;
   theme: "dark" | "light";
  onPress: () => void;
}) => {
  const scale = useState(new Animated.Value(1))[0];

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.96,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.9}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
      >
        <LinearGradient
           colors={
    theme === "dark" ? ["#1a1a1a", "#2b0e3f"] : ["#ffffff", "#f3e8ff"]
  }
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.card}
        >
          <FontAwesome5
            name={icon as any}
            size={26}
            color={theme === "dark" ? "#d1b3ff" : "#9b59b6"}
            style={{ marginRight: 12 }}
          />
            <Text
    style={[
      styles.cardText,
      { color: theme === "dark" ? "#d1b3ff" : "#9b59b6" },
    ]}
  >
    {title}
  </Text>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  greeting: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  cards: { gap: 18 },
  card: {
     flexDirection: "row",
    alignItems: "center",
    padding: 26, 
    borderRadius: 20, 
    shadowColor: "#9b59b6",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 8,
    elevation: 6,
  },
  cardText: { fontSize: 20, color: "#9b59b6", fontWeight: "600" },
});


