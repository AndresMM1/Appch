import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ServiceExamplePage from './app/service/example/ServiceExamplePage';
import ServiceListPage from './app/service/ServiceListPage';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/services" element={<ServiceListPage />} />
        <Route path="/service/:serviceName" element={<ServiceExamplePage />} />
        <Route path="/" element={<ServiceListPage />} />
      </Routes>
    </Router>
  );
}

export default App;
