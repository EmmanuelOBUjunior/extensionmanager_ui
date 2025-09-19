import {useState, useCallback} from 'react';

export const useTheme = () =>{
    const [lightTheme, setLightTheme] = useState(false);

    const toggleTheme = useCallback(()=>{
        setLightTheme(prev => !prev)
    }, []);

    return{
        lightTheme,
        toggleTheme
    }
}