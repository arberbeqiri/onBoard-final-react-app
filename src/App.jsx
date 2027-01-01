import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Register from './pages/Register'
import Login from './pages/Login'
import Home from './pages/Home'
import Profile from './pages/Profile'
import Jobs from './pages/Jobs'
import Apply from './pages/Apply'
import ProtectedPage from './components/ProtectedPage'
import RoleProvider from './context/RoleProvider'

function App() {
  return (
    <RoleProvider>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/board" element={<ProtectedPage><Home /></ProtectedPage>} />
        <Route path="/candidate/:id" element={<ProtectedPage><Profile /></ProtectedPage>} />
        <Route path="/jobs" element={<ProtectedPage><Jobs /></ProtectedPage>} />
        <Route path="/apply/:id" element={<ProtectedPage><Apply /></ProtectedPage>} />
      </Routes>
    </RoleProvider>
  )
}

export default App