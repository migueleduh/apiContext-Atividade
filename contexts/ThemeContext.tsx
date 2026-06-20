import { createContext, useState, useContext } from "react";

type Mode =  'light' | 'dark';


interface ThemeContextData{
    theme: Mode;
    changeTheme: () => void; // assiantura da função
}

export const ThemeContext = createContext<ThemeContextData>({} as ThemeContextData);


export const ThemeProvider = ({children}: {children: React.ReactNode}) => {
    // useState retorna um array (colchetes []) e não um objeto (chaves {})
    const [theme, setTheme] = useState<Mode>("light");

    function changeTheme(){
        if(theme === "light") setTheme("dark");
        
        else{
            setTheme("light");
        }
    }

    return (
        <ThemeContext.Provider value={{ theme, changeTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export const useTheme = () => useContext(ThemeContext);
