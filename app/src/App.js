import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { TaskProvider } from './context/TaskContext';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import AllTasks from './pages/AllTasks';
import CompanyTracks from './pages/CompanyTracks';
import CompanyDetail from './pages/CompanyDetail';
import Achievements from './pages/Achievements';
import './styles/index.css';

function App() {
  return (
    <TaskProvider>
      <Router>
        <div className="app-container">
          <Sidebar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/tasks" element={<AllTasks />} />
              <Route path="/companies" element={<CompanyTracks />} />
              <Route path="/companies/:name" element={<CompanyDetail />} />
              <Route path="/achievements" element={<Achievements />} />
              <Route path="*" element={
                <div style={{ padding: 40, textAlign: 'center' }}>
                  <h2>Page Under Construction</h2>
                  <p>This feature will be available in the next update!</p>
                </div>
              } />
            </Routes>
          </main>
        </div>
      </Router>
    </TaskProvider>
  );
}

export default App;
