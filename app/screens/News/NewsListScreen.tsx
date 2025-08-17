import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import { useContext, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { NewsStackParamList } from "@/app/navigation/navigationTypes";
import { ThemeContext } from "@/context/ThemeContext";


type NewsNavProp = NativeStackNavigationProp<NewsStackParamList, "NewsList">;

const API_URL = "https://jsonplaceholder.typicode.com/posts";

export default function NewsListScreen() {
  const navigation = useNavigation<NewsNavProp>();
  const { theme } = useContext(ThemeContext);

  const [news, setNews] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const loadNews = async (pageNumber = 1) => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}?_page=${pageNumber}&_limit=10`);
      const data = await response.json();

      const newData = pageNumber === 1 ? data : [...news, ...data];
      setNews(newData);

      await AsyncStorage.setItem("newsBackup", JSON.stringify(newData));
    } catch (error) {
      console.log("API Error, loading from backup...");
      const backup = await AsyncStorage.getItem("newsBackup");
      if (backup) setNews(JSON.parse(backup));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNews();
  }, []);

  const loadMore = () => {
    if (!loading) {
      const nextPage = page + 1;
      setPage(nextPage);
      loadNews(nextPage);
    }
  };

  const styles = getStyles(theme);

  return (
    <View style={styles.container}>
      {loading && page === 1 ? (
        <ActivityIndicator size="large" color="#9B6BFF" />
      ) : (
        <FlatList
          data={news}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() =>
                navigation.navigate("NewsDetail", { newsItem: item })
              }
              style={styles.card}
            >
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.body} numberOfLines={2}>
                {item.body}
              </Text>
            </TouchableOpacity>
          )}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            loading ? <ActivityIndicator style={{ margin: 10 }} /> : null
          }
        />
      )}
    </View>
  );
}

const getStyles = (theme: "light" | "dark") =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme === "light" ? "#FDFDFF" : "#1E1E2E",
      padding: 10,
    },
    card: {
      backgroundColor: theme === "light" ? "#FFFFFF" : "#2C2C3A",
      padding: 15,
      borderRadius: 12,
      marginBottom: 12,
      elevation: 3,
      shadowColor: "#000",
      shadowOpacity: 0.1,
      shadowRadius: 5,
      shadowOffset: { width: 0, height: 2 },
      borderLeftWidth: 4,
      borderLeftColor: "#9B6BFF",
    },
    title: {
      fontSize: 16,
      fontWeight: "bold",
      marginBottom: 5,
      color: theme === "light" ? "#3B2C58" : "#E3DAFF", 
    },
    body: {
      fontSize: 14,
      color: theme === "light" ? "#555" : "#CFCFCF",
    },
  });


