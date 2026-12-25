import { Routes, Route, Navigate, Outlet } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext.jsx'
import ProtectedRoute from './components/ProtectedRoute'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FloatingCTA from './components/FloatingCTA'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import Products from './pages/Products'
import Solutions from './pages/Solutions'
import Partners from './pages/Partners'
import Contact from './pages/Contact'
import CctvInstallation from './pages/CctvInstallation'
import CctvPrice from './pages/CctvPrice'
import NotFound from './pages/NotFound'
import OperationLogin from './pages/OperationLogin'
import OperationLayout from './pages/OperationLayout'
import OperationProducts from './pages/operation/OperationProducts'
import OperationPartners from './pages/operation/OperationPartners'
import OperationSolutions from './pages/operation/OperationSolutions'
import OperationEnquiries from './pages/operation/OperationEnquiries'
import OperationPromotions from './pages/operation/OperationPromotions'

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="solutions" element={<Solutions />} />
          <Route path="partners" element={<Partners />} />
          <Route path="contact" element={<Contact />} />
          <Route path="cctv-installation-patna" element={<CctvInstallation />} />
          <Route path="cctv-camera-price-patna" element={<CctvPrice />} />
        </Route>

        {/* Operation Login */}
        <Route path="/operation/login" element={<OperationLogin />} />

        {/* Protected Operation Routes */}
        <Route 
          path="/operation" 
          element={
            <ProtectedRoute>
              <OperationLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/operation/products" replace />} />
          <Route path="products" element={<OperationProducts />} />
          <Route path="partners" element={<OperationPartners />} />
          <Route path="solutions" element={<OperationSolutions />} />
          <Route path="enquiries" element={<OperationEnquiries />} />
          <Route path="promotions" element={<OperationPromotions />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AuthProvider>
  )
}

// Public Layout Component
function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  )
}
