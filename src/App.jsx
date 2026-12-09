import { Routes, Route } from "react-router";
import AppShell from './components/AppShell.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import ThreadDetail from './pages/ThreadDetail.jsx'
import Leaderboards from './pages/Leaderboards.jsx'
import { Provider, useSelector } from 'react-redux'
import { store } from './redux/store.js'

function AppContent() {
  const user = useSelector((state) => state.auth?.isAuthenticated ? { id: 'u1', name: 'Ahmad Fauzi', avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=ahmad' } : null);

  return (
    <AppShell user={user} onLogout={() => {}}>
      <Routes>
        <Route path="/" element={<Home authUserId="u1" />} />
        <Route path="/threads/:id" element={<ThreadDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/leaderboards" element={<Leaderboards />} />
      </Routes>
    </AppShell>
  )
}

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  )
}

export default App
