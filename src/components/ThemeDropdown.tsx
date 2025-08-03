import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

const ThemeDropdown: React.FC = () => {
  const { setTheme } = useContext(ThemeContext);
  return (
    <select onChange={(e) => setTheme(e.target.value)} defaultValue="theme1" className="p-1 rounded">
      <option value="theme1">Theme 1</option>
      <option value="theme2">Theme 2</option>
      <option value="theme3">Theme 3</option>
    </select>
  );
};

export default ThemeDropdown;