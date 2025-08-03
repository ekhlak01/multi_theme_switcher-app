import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import ThemeDropdown from './ThemeDropdown';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <header className={`fixed top-0 w-full p-4 flex justify-between items-center shadow-md ${theme.background} ${theme.text}`}>
      <Link to="/" className="font-bold">🌐 Multi-Theme App</Link>
      <ThemeDropdown />
    </header>
  );
};

export default Header;