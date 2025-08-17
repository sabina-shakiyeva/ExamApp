import { Children, createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';
const UserContext=createContext<any>(null);

export const UserProvider=({children}:any)=>{
    const[name,setName]=useState<string>('User');
     

    useEffect(()=>{
        AsyncStorage.getItem('username').then(value=>{
            if(value) setName(value)
        })
    },[])

    return(
        <UserContext.Provider value={{name,setName }}>
            {children}

        </UserContext.Provider>
    )
}

export const useUser=()=>useContext(UserContext)