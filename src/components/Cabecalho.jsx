
import { LogOut } from 'lucide-react'
import { supabase } from '../supabase'

export default function Cabecalho() {
  async function sair() {
    const { error } = await supabase.auth.signOut()

    if (error) {
      alert('Não foi possível sair do sistema.')
    }
  }

  return (
    <header className="topbar">
      <div>
        <span className="eyebrow">ESPAÇO DE GESTÃO</span>
        <h2>Administração de IPTU</h2>
      </div>

      <div className="top-actions">
        <span className="online-pill">
          <i />
          Sistema online
        </span>

        <button
          className="icon-button"
          onClick={sair}
          title="Sair do sistema"
        >
          <LogOut size={18} />
        </button>
      </div>
    </header>
  )
}
