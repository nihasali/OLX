import { getAuth, onAuthStateChanged } from 'firebase/auth';
import React, { createContext, useContext, useEffect, useState } from 'react'

const authcontext = createContext();

export default function AuthProvider({children}) {
    const [user,setuser]=useState(null);
    const [loading,setLoading]=useState(true);
    const auth = getAuth();

    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth,(currentuser)=>{
            setuser(currentuser);
            setLoading(false);
        })
        return ()=>unsubscribe();
    },[auth])
  return (
    <authcontext.Provider value={{user,loading}}>
        {children}
    </authcontext.Provider>
  )
}

export function useAuth(){
    return useContext(authcontext);
}