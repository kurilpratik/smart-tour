import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ChatAssistant from './components/ChatAssistant';
import Home from './pages/Home';
import GenerateTrip from './pages/GenerateTrip';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans relative">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/generate" element={<GenerateTrip />} />
          </Routes>
        </main>
        {/* Footer removed as per request */}
        <ChatAssistant />
      </div>
    </HashRouter>
  );
};

export default App;