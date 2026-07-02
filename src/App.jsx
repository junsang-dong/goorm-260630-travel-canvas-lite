import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { LangProvider } from './contexts/LangContext'
import { AuthProvider } from './contexts/AuthContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import WriteStory from './pages/WriteStory'
import Timeline from './pages/Timeline'
import Story from './pages/Story'

export default function App() {
  return (
    <LangProvider>
      <AuthProvider>
        <BrowserRouter>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route
                path="/write"
                element={
                  <ProtectedRoute>
                    <WriteStory />
                  </ProtectedRoute>
                }
              />
              <Route path="/timeline" element={<Timeline />} />
              <Route path="/story/:id" element={<Story />} />
            </Routes>
            <Footer />
          </div>
        </BrowserRouter>
      </AuthProvider>
    </LangProvider>
  )
}
