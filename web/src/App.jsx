import { useAuth } from './hooks/useAuth'
import Centered from './components/Centered'
import AuthPage from './pages/AuthPage'
import AuthenticatedApp from './pages/AuthenticatedApp'

function App() {
  const { session, loading } = useAuth()

  if (loading) return <Centered>Cargando...</Centered>
  if (!session) return <AuthPage />

  return <AuthenticatedApp userId={session.user.id} />
}

export default App
