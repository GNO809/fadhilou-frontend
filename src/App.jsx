import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home/Home'
import Boutique from './pages/Boutique/Boutique'
import Produit from './pages/Produit/Produit'
import Panier from './pages/Panier/Panier'
import Checkout from './pages/Checkout/Checkout'
import Commandes from './pages/Commandes/Commandes'
import CommandeDetail from './pages/Commandes/CommandeDetail'
import Login from './pages/Auth/Login'
import Register from './pages/Auth/Register'
import Admin from './pages/Admin/Admin'
import APropos from './pages/APropos/APropos'
import Contact from './pages/Contact/Contact'
import WhatsApp from './components/WhatsApp'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/"                       element={<Home />} />
          <Route path="/boutique"               element={<Boutique />} />
          <Route path="/produit/:slug"          element={<Produit />} />
          <Route path="/panier"                 element={<Panier />} />
          <Route path="/checkout"               element={<Checkout />} />
          <Route path="/commandes"              element={<Commandes />} />
          <Route path="/commandes/:orderNumber" element={<CommandeDetail />} />
          <Route path="/login"                  element={<Login />} />
          <Route path="/register"               element={<Register />} />
          <Route path="/admin"                  element={<Admin />} />
          <Route path="/a-propos"               element={<APropos />} />
          <Route path="/contact"                element={<Contact />} />
        </Routes>
      </main>
      <Footer />
      <ScrollToTop />
      <WhatsApp />
    </BrowserRouter>
  )
}

export default App