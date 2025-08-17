import axios from 'axios';


const weatherClient = axios.create({
    baseURL: 'https://api.openweathermap.org/data/2.5',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  
  const API_KEY = 'd5296d0ee9cb616d6cbacc0086a2c903';

  export const getWeatherByCity = async (city: string) => {
    try {
      const response = await weatherClient.get('/weather', {
        params: {
          q: city,
          appid: API_KEY,
          units: 'metric',
          lang: 'az'
        }
      });
  
      return response.data;
    } catch (error) {
      console.error('Weather info not found:', error);
      throw error;
    }
  };