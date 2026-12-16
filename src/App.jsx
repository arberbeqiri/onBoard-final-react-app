import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Profile from './pages/Profile'
import RoleProvider from './context/RoleContext'

function App() {
  return (
    <RoleProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/candidate/:id" element={<Profile />} />
      </Routes>
    </RoleProvider>
  )
}

export default App