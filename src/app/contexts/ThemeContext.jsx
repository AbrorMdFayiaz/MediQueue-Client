"use client";

import { createContext, useContext, useEffect, useState } from "react";

const ContextTheme = createContext(null);

const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState("light");
useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme) {
        setTheme(storedTheme);
    }
}, []);

useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
}, [theme]);

const themeHandler = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("theme", next);
}

    return (
        <ContextTheme.Provider value={{ theme, themeHandler }}>
            {children}
        </ContextTheme.Provider>
    );
}

export default ThemeProvider

export const useTheme = () => useContext(ContextTheme);