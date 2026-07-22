import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage/LandingPage';
import ExecutiveDashboard from './pages/ExecutiveDashboard/ExecutiveDashboard';
import AnalysisWorkspace from './pages/AnalysisWorkspace/AnalysisWorkspace';
import ReportsDashboard from './pages/ReportsDashboard/ReportsDashboard';
import Settings from './pages/Settings/Settings';
import Layout from './components/layout/Layout'; // Import the new wrapper
import './App.css';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        
        {/* All routes inside Layout will inherit the Sidebar and TopNav */}
        <Route element={<Layout />}>
          <Route path="/executive" element={<ExecutiveDashboard />} />
          <Route path="/analysis" element={<AnalysisWorkspace />} />
          <Route path="/reports" element={<ReportsDashboard />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}