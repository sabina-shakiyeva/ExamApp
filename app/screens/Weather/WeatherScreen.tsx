import { getWeatherByCity } from "@/api/axiosClient";
import { useEffect, useState, useContext } from "react";
import NetInfo from '@react-native-community/netinfo';
import { ActivityIndicator, Button, Image, StyleSheet, Text, TextInput, View } from "react-native";
import { loadweatherData, saveWeatherData } from "@/storage/weatherStorage";
import { ThemeContext } from "@/context/ThemeContext";

export default function HomeScreen(){
    const { theme } = useContext(ThemeContext);
    const [weather,setWeather]=useState<any>(null);
    const [city,setCity]=useState('');
    const [loading, setLoading] = useState(false);

    const fetchWeather=async()=>{
        setLoading(true);
        const netInfo =await NetInfo.fetch();

        if(netInfo.isConnected){
            try{
                const data=await getWeatherByCity(city);
                setWeather(data);
                saveWeatherData(data)
            }
            catch (err) {
                console.log('API error', err);
            }
        }
        else{
            const cached=await loadweatherData();
            if(cached){
                setWeather(cached)
            }else{
                alert('Internet yoxdur')
            }
        }
        setLoading(false);
    }

    useEffect(()=>{
        getWeatherByCity("Baku").then(data=>{
            setWeather(data);
        }).catch(error=>{
            console.log('Weather not found',error)
        })
    },[])

    return(
        <View style={[styles.container, { backgroundColor: theme === "dark" ? "#1e003d" : "#f3e8ff" }]}>
            <Text style={[styles.title, { color: theme === "dark" ? "#d1b3ff" : "#6a0dad" }]}>Weather info</Text>
            <TextInput
                placeholder="City Name..."
                placeholderTextColor={theme === "dark" ? "#aaa" : "#555"}
                value={city}
                onChangeText={setCity}
                style={[styles.input, { 
                    backgroundColor: theme === "dark" ? "#2b0e3f" : "#fff", 
                    color: theme === "dark" ? "#fff" : "#000", 
                    borderColor: theme === "dark" ? "#d1b3ff" : "#9b59b6"
                }]}
            />
            <Button 
                title="Search" 
                color={theme === "dark" ? "#d1b3ff" : "#9b59b6"} 
                onPress={fetchWeather} 
            />
            {loading && <ActivityIndicator size="large" color={theme === "dark" ? "#d1b3ff" : "#9b59b6"} style={{ marginTop: 20 }} />}
            {weather && !loading && (
                <View style={styles.result}>
                    <Text style={[styles.temp, { color: theme === "dark" ? "#d1b3ff" : "#6a0dad" }]}>{Math.round(weather.main.temp)}°C</Text>
                    <Text style={{ color: theme === "dark" ? "#fff" : "#000" }}>{weather.weather[0].description}</Text>
                    <Image
                        style={{ width: 80, height: 80 }}
                        source={{
                            uri: `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`,
                        }}
                    />
                </View>
            )}
        </View>
    )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 15 },
  input: { borderWidth: 1, padding: 10, borderRadius: 8, marginBottom: 10 },
  result: { marginTop: 20, alignItems: 'center' },
  temp: { fontSize: 40, fontWeight: 'bold' },
});
