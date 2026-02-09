import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useAuthStore } from './stores'
import { pageTransition } from './lib/motion'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import DashboardPage from './pages/DashboardPage'
import PreviewPage from './pages/PreviewPage'
import EmbedPage from './pages/EmbedPage'

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated)
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }
  
  return children
}

// Public Route (redirects to app if already logged in)
const PublicRoute = ({ children }) => {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated)
  
  if (isAuthenticated) {
    return <Navigate to="/app" replace />
  }
  
  return children
}

// Page wrapper for smooth transitions
const PageWrapper = ({ children }) => (
  <motion.div
    initial={pageTransition.initial}
    animate={pageTransition.animate}
    exit={pageTransition.exit}
    className="h-full w-full"
  >
    {children}
  </motion.div>
)

// Animated Routes Component
const AnimatedRoutes = () => {
  const location = useLocation()
  
  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        {/* Embed Route - No auth, no animations */}
        <Route path="/embed" element={<EmbedPage />} />

        {/* Public Routes */}
        <Route 
          path="/" 
          element={
            <PageWrapper>
              <LandingPage />
            </PageWrapper>
          } 
        />
        <Route 
          path="/login" 
          element={
            <PublicRoute>
              <PageWrapper>
                <LoginPage />
              </PageWrapper>
            </PublicRoute>
          } 
        />
        <Route 
          path="/signup" 
          element={
            <PublicRoute>
              <PageWrapper>
                <SignupPage />
              </PageWrapper>
            </PublicRoute>
          } 
        />

        {/* Protected Routes */}
        <Route 
          path="/app" 
          element={
            <ProtectedRoute>
              <PageWrapper>
                <DashboardPage />
              </PageWrapper>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/app/preview" 
          element={
            <ProtectedRoute>
              <PageWrapper>
                <PreviewPage />
              </PageWrapper>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/app/preview/:previewId" 
          element={
            <ProtectedRoute>
              <PageWrapper>
                <PreviewPage />
              </PageWrapper>
            </ProtectedRoute>
          } 
        />

        {/* Default redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  )
}

export default App
