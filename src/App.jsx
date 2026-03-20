import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Information from './pages/Information';
import ApplyRequest from './pages/ApplyRequest';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import SmartTopBtn from './components/layout/SmartTopBtn';
import ScrollToHash from './components/layout/ScrollToHash';

function App() {
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <div className="flex flex-col min-h-screen">
        <ScrollToHash />
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/apply" element={<ApplyRequest />} />
          </Routes>
        </main>
        <Footer />
        <SmartTopBtn />
      </div>
    </Router>
  );
}

export default App;
