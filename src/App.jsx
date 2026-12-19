import './App.css'
import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Home from './pages/Home'
import Profile from './pages/Profile'
import RoleProvider from './context/RoleContext'

function App() {
  return (
    <RoleProvider>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/board" element={<Home />} />
        <Route path="/candidate/:id" element={<Profile />} />
      </Routes>
    </RoleProvider>
  )
}

export default App