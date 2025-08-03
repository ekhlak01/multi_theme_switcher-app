import React, { createContext, useState, useEffect } from 'react';

const themes = {
  theme1: { background: 'bg-gray-100', text: 'text-gray-900', font: 'font-sans', layout: 'minimal' },
  theme2: { background: 'bg-gray-900', text: 'text-gray-100', font: 'font-serif', layout: 'sidebar' },
  theme3: { background: 'bg-orange-100', text: 'text-gray-800', font: 'font-pacifico', layout: 'cards' }
};

export const ThemeContext = createContext({
  theme: themes.theme1,
  setTheme: (name: string) => {}
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState(themes.theme1);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved && themes[saved as keyof typeof themes]) {
      setThemeState(themes[saved as keyof typeof themes]);
    }
  }, []);

  const setTheme = (name: string) => {
    localStorage.setItem('theme', name);
    setThemeState(themes[name as keyof typeof themes]);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div className={`${theme.background} ${theme.text} ${theme.font} min-h-screen transition-colors duration-500`}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};