import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import FinanceScenario from './pages/FinanceScenario';
import MarketingAttribution from './pages/MarketingAttribution';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/finance" element={<FinanceScenario />} />
          <Route path="/marketing" element={<MarketingAttribution />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
