import { NewsStackParamList } from '@/app/navigation/navigationTypes';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import NewsListScreen from './NewsListScreen';
import NewsDetailScreen from './NewsDetailScree';
import { LanguageContext } from '@/context/LanguageContext';
import { translations } from '@/constants/translations';
import { useContext } from 'react';
const Stack=createNativeStackNavigator<NewsStackParamList>()

export default function NewsStack(){
     const {language}=useContext(LanguageContext)
             const t = translations[language]; 
    return(
        <Stack.Navigator>

            <Stack.Screen name='NewsList' component={NewsListScreen} options={{title:t.news}}/>
               <Stack.Screen name="NewsDetail" component={NewsDetailScreen} options={{title:t.newsDetail}}/>
        </Stack.Navigator>
    )
}