import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, ReactNode, useEffect, useState } from "react";


type ThemeType="light"|"dark"

interface ThemeContextProps{
    theme:ThemeType;
    toggleTheme:()=>void;
}

export const ThemeContext=createContext<ThemeContextProps>({
    theme:"light",
    toggleTheme:()=>{},
})

export const ThemeProvider =({children}:{children:ReactNode})=>{
    const [theme,setTheme]=useState<ThemeType>("light");
    useEffect(()=>{
        (async()=>{
            const savedTheme=await AsyncStorage.getItem("appTheme")
            if(savedTheme)setTheme(savedTheme as ThemeType)
        })();
    },[])

    const toggleTheme=async()=>{
        const newTheme=theme==="light"?"dark":"light";
        setTheme(newTheme)
        await AsyncStorage.setItem("appTheme",newTheme)
    }
    return(
        <ThemeContext.Provider value={{theme,toggleTheme}}>
            {children}

        </ThemeContext.Provider>
    )
}