import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Contato from './pages/Contato';
import MentoriaDetail from './pages/MentoriaDetail';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import ScrollToTop from './components/ScrollToTop';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-[#0b0f19] text-slate-100 selection:bg-primary selection:text-dark">
        {/* Global Navigation Header */}
        <Header />

        {/* Main Route Content */}
        <main className="flex-grow z-10 pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contato" element={<Contato />} />
            <Route path="/mentoria/:slug" element={<MentoriaDetail />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="*" element={
              <section className="max-w-4xl mx-auto px-4 py-20 text-center space-y-5">
                <h1 className="text-3xl font-bold text-white">Página não encontrada</h1>
                <Link to="/" className="inline-block font-semibold text-primary underline underline-offset-4">Voltar ao início</Link>
              </section>
            } />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
