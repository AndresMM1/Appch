import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ServiceExamplePage from './app/service/example/ServiceExamplePage';
import BillingPage from './app/billing/BillingPage';
import ServiceListPage from './app/service/ServiceListPage';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/services" element={<ServiceListPage />} />
        <Route path="/service/:serviceName" element={<ServiceExamplePage />} />
        <Route path="/billing" element={<BillingPage />} />
        <Route path="/" element={<ServiceListPage />} />
      </Routes>
    </Router>
  );
}

export default App;
