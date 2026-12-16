
import { Outlet } from 'react-router-dom'
import MenuLateral from './MenuLateral'
import Cabecalho from './Cabecalho'

export default function Layout() {
  return (
    <div className="app-shell">
      <MenuLateral />

      <div className="main-area">
        <Cabecalho />

        <main className="page-area">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
