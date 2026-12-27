import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';
import Home from './pages/Home';
import LoginWorkflow from './pages/LoginWorkflow';
import FormFilling from './pages/FormFilling';
import ShoppingCheckout from './pages/ShoppingCheckout';
import ResponsiveValidation from './pages/ResponsiveValidation';
import EdgeCaseTesting from './pages/EdgeCaseTesting';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import InstructionForm from './components/InstructionForm';
import OurProducts from './pages/OurProducts';
import AdditionalProductsPage from './pages/AdditionalProductsPage';

function AppLayout() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />

      <main
        className={
          isHomePage
            ? 'flex-1 w-full'
            : 'flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginWorkflow />} />
          <Route path="/form" element={<FormFilling />} />
          <Route path="/products" element={<OurProducts />} />
          <Route path="/checkout" element={<ShoppingCheckout />} />
          <Route path="/responsive" element={<ResponsiveValidation />} />
          <Route path="/edge" element={<EdgeCaseTesting />} />
          <Route
            path="/additional-products"
            element={<AdditionalProductsPage />}
          />
        </Routes>
      </main>

      <Footer />
      <InstructionForm />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;
