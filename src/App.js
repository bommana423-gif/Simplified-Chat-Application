import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import './theme.css';

function App() {
  const [sessions, setSessions] = useState([]);
  const [currentSessionId, setCurrentSessionId] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  const handleNewSession = () => {
    const newId = Date.now();

    const newSession = {
      id: newId,
      name: `Session ${sessions.length + 1}`,
    };

    setSessions([...sessions, newSession]);
    setCurrentSessionId(newId);
  };

  const handleSelectSession = id => {
    setCurrentSessionId(id);
  };

  const currentSession = sessions.find(s => s.id === currentSessionId);

  return (
    <>
      <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? 'Light' : 'Dark'}
      </button>

      <div style={{ display: 'flex', height: '100vh' }}>
        <Sidebar
          sessions={sessions}
          onNewSession={handleNewSession}
          onSelectSession={handleSelectSession}
        />

        <div style={{ padding: '30px', width: '100%' }}>
          {!currentSession ? (
            <div>
              <h2>Welcome</h2>
              <p>Start a new chat or open an existing session from the sidebar.</p>
            </div>
          ) : (
            <div>
              <h2>{currentSession.name}</h2>
              <p>This is your chat window.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
