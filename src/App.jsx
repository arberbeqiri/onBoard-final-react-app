import './App.css'
import Home from './pages/Home'
import RoleProvider from './context/RoleContext'

function App() {
  return (
    <RoleProvider>
      <Home />
    </RoleProvider>
  )
}

export default App