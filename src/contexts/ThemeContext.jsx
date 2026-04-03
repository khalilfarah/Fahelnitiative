import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const themes = {
  darkBlue: {
    name: 'أزرق نيلي غامق',
    primary: 'from-[#0a1a2f] to-[#1e3a5f]',
    secondary: 'bg-[#0f2a44]',
    text: 'text-white',
    card: 'bg-[#1e3a5f]/30 backdrop-blur-sm',
    button: 'bg-[#3b82f6] hover:bg-[#2563eb]',
  },
  amber: {
    name: 'عنبر ذهبي',
    primary: 'from-[#451a03] to-[#7c2d12]',
    secondary: 'bg-[#b45309]',
    text: 'text-white',
    card: 'bg-[#f59e0b]/20 backdrop-blur-sm',
    button: 'bg-[#f59e0b] hover:bg-[#d97706]',
  },
  purple: {
    name: 'بنفسجي أنيق',
    primary: 'from-[#2d1b4e] to-[#4a2b7a]',
    secondary: 'bg-[#3a2463]',
    text: 'text-white',
    card: 'bg-[#4a2b7a]/40 backdrop-blur-sm',
    button: 'bg-[#8b5cf6] hover:bg-[#7c3aed]',
  },
  teal: {
    name: 'فيروزي منعش',
    primary: 'from-[#134e4a] to-[#0f766e]',
    secondary: 'bg-[#1e7b74]',
    text: 'text-white',
    card: 'bg-[#0f766e]/30 backdrop-blur-sm',
    button: 'bg-[#14b8a6] hover:bg-[#0d9488]',
  },
  pink: {
    name: 'زهري',
    primary: 'from-[#831843] to-[#be185d]',
    secondary: 'bg-[#9d174d]',
    text: 'text-white',
    card: 'bg-[#be185d]/30 backdrop-blur-sm',
    button: 'bg-[#ec489a] hover:bg-[#db2777]',
  },
};

export function ThemeProvider({ children }) {
  const [currentTheme, setCurrentTheme] = useState(themes.darkBlue);
  const [themeName, setThemeName] = useState('darkBlue');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme && themes[savedTheme]) {
      setCurrentTheme(themes[savedTheme]);
      setThemeName(savedTheme);
    }
  }, []);

  const changeTheme = (name) => {
    if (themes[name]) {
      setCurrentTheme(themes[name]);
      setThemeName(name);
      localStorage.setItem('theme', name);
    }
  };

  return (
    <ThemeContext.Provider value={{ currentTheme, themeName, changeTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
} 

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};