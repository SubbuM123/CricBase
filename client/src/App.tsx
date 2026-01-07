import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MatchesPage from './pages/MatchesPage';
import EditMatchPage from './pages/EditMatchPage';
import EditSeriesPage from './pages/EditSeriesPage';
import AddNewPage from './pages/AddNewPage';
import AdvStatsPage from './pages/AdvStatsPage';
import FormatChartPage from './pages/FormatChartPage';
import LiveAPIPage from './pages/LiveAPIPage';
import Navbar from './components/Navbar';
import { DataProvider } from './context/DataContext';

const App: React.FC = () => {
  return (
    <DataProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<MatchesPage />} />
          <Route path="/edit-match/:id" element={<EditMatchPage />} />
          <Route path="/edit-series/:id" element={<EditSeriesPage />} />
          <Route path="/add-new" element={<AddNewPage />} />
          <Route path="/adv-stats" element={<AdvStatsPage />} />
          <Route path="/format-chart" element={<FormatChartPage />} />
          <Route path="/live-api" element={<LiveAPIPage />} />
        </Routes>
      </Router>
    </DataProvider>
    );
}

export default App;



