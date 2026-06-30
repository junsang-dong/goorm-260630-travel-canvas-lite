import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { LangProvider } from './contexts/LangContext'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import WriteStory from './pages/WriteStory'
import Timeline from './pages/Timeline'
import Story from './pages/Story'

export default function App() {
  return (
    <LangProvider>
      <BrowserRouter>
        <div className="min-h-screen">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/write" element={<WriteStory />} />
            <Route path="/timeline" element={<Timeline />} />
            <Route path="/story/:id" element={<Story />} />
          </Routes>
        </div>
      </BrowserRouter>
    </LangProvider>
  )
}
