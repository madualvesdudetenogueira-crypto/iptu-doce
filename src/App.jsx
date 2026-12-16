
import { useEffect, useState } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from 'react-router-dom'
import { supabase } from './supabase'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Contribuintes from './pages/Contribuintes'
import Imoveis from './pages/Imoveis'
import Lancamentos from './pages/Lancamentos'
import Pagamentos from './pages/Pagamentos'
import Relatorios from './pages/Relatorios'
import Layout from './components/Layout'

export default function App() {
  const [sessao, setSessao] = useState(null)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    let ativo = true

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (ativo) {
        setSessao(session)
        setCarregando(false)
      }
    })

    supabase.auth.getSession().then(({ data, error }) => {
      if (ativo) {
        setSessao(error ? null : data.session)
        setCarregando(false)
      }
    })

    return () => {
      ativo = false
      subscription.unsubscribe()
    }
  }, [])

  if (carregando) {
    return <div className="loading-screen">Carregando IPTU Doce...</div>
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            sessao
              ? <Navigate to="/" replace />
              : <Login />
          }
        />

        <Route
          path="/"
          element={
            sessao
              ? <Layout />
              : <Navigate to="/login" replace />
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="contribuintes" element={<Contribuintes />} />
          <Route path="imoveis" element={<Imoveis />} />
          <Route path="lancamentos" element={<Lancamentos />} />
          <Route path="pagamentos" element={<Pagamentos />} />
          <Route path="relatorios" element={<Relatorios />} />
        </Route>

        <Route
          path="*"
          element={<Navigate to={sessao ? '/' : '/login'} replace />}
        />
      </Routes>
    </BrowserRouter>
  )
}
