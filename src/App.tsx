import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider, ThemeContext } from './context/ThemeContext';
import Header from './components/Header';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';

const Layout: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const { theme } = useContext(ThemeContext);
  return theme.layout === 'sidebar' ? (
    <div className="flex">
      <aside className="w-64 bg-gray-800 text-white min-h-screen pt-16 fixed">
        <nav className="flex flex-col gap-4 p-4">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </aside>
      <main className="flex-1 ml-64 mt-16 p-4">{children}</main>
    </div>
  ) : (
    <div className="pt-16 p-4">{children}</div>
  );
};

const App: React.FC = () => (
  <ThemeProvider>
    <Router>
      <Header />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </Router>
  </ThemeProvider>
);

export default App;