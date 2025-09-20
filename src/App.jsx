import React, { useState } from 'react';
import './App.css';
import Button from './companents/Button/Button';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleMode = () => {
    setIsDarkMode(prev => !prev);
  };

  return (
    <div className={isDarkMode ? 'dark-mode' : 'light-mode'}>

      <Button
        title={isDarkMode ? 'Light Mode' : 'Dark Mode'}
        onClick={toggleMode}
        dark={isDarkMode}
      />
    </div>
  );
}

export default App;
