import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import Booking from './pages/Booking';
import Assessments from './pages/Assessments';
import Packages from './pages/Packages';
import About from './pages/About';
import Events from './pages/Events';
import Contact from './pages/Contact';
import FacultyDetail from './pages/FacultyDetail';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/assessments" element={<Assessments />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/about" element={<About />} />
          <Route path="/events" element={<Events />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faculty/:id" element={<FacultyDetail />} />
        </Routes>
      </Layout>
    </Router>
  );
}
