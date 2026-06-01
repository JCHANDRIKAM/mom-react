import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import UploadPage from './components/UploadPage';
import HistoryPage from './components/HistoryPage';
import Dashboard from "./components/Dashboard";
import MeetingDetails from "./components/MeetingDetails";
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/upload" element={<UploadPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/meeting" element={<MeetingDetails />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
