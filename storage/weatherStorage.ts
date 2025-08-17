import AsyncStorage from '@react-native-async-storage/async-storage';

export const saveWeatherData=async(data:any)=>{
    try{
         await AsyncStorage.setItem('lastWeatherData', JSON.stringify(data));
    }
     catch (err) {
    console.error('Weather data save error:', err);
  }
}

export const loadweatherData=async()=>{
    try{
        const json=await AsyncStorage.getItem('lastWeatherData')
        return json ? JSON.parse(json):null
    }catch(err){
        console.error('Weather data save error:', err);
        return null;
    }
}