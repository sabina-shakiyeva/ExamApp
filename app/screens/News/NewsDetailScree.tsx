import React, { useContext } from "react";
import { NewsStackParamList } from "@/app/navigation/navigationTypes";
import { RouteProp, useRoute } from "@react-navigation/native";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { ThemeContext } from "@/context/ThemeContext";


type NewsDetailRouteProp = RouteProp<NewsStackParamList, "NewsDetail">;

export default function NewsDetailScreen() {
  const route = useRoute<NewsDetailRouteProp>();
  const { newsItem } = route.params;

  const { theme } = useContext(ThemeContext);

  return (
    <ScrollView
      style={[
        styles.container,
        { backgroundColor: theme === "dark" ? "#1a1a1a" : "#f9f9ff" }, 
      ]}
    >
      <View
        style={[
          styles.card,
          { backgroundColor: theme === "dark" ? "#2d2d3a" : "#ffffff" }, 
        ]}
      >
        <Text
          style={[
            styles.title,
            { color: theme === "dark" ? "#E0E0FF" : "#6A5ACD" },
          ]}
        >
          {newsItem.title}
        </Text>
        <Text
          style={[
            styles.body,
            { color: theme === "dark" ? "#cccccc" : "#444" },
          ]}
        >
          {newsItem.body}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
  },
  card: {
    padding: 20,
    borderRadius: 14,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
  },
});




