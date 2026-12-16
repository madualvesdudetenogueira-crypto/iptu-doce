
import { useState } from 'react'
import { Mail, LockKeyhole, House } from 'lucide-react'
import { supabase } from '../supabase'

export default function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [busy, setBusy] = useState(false)

  async function entrar(e) {
    e.preventDefault()
    setBusy(true)
    setErro('')

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password: senha
    })

    if (error) {
      setErro('E-mail ou senha incorretos. Confira seus dados.')
    }

    setBusy(false)
  }

  return (
    <main className="login-screen">
      <div className="login-decoration decor-one">✿</div>
      <div className="login-decoration decor-two">⌂</div>

      <section className="login-card">
        <div className="login-brand">
          <div className="brand-mark large">
            <House size={29} />
          </div>

          <span className="eyebrow">GESTÃO TRIBUTÁRIA</span>
          <h1>IPTU Doce</h1>
          <p>Organização e cuidado com a gestão municipal.</p>
        </div>

        <form className="login-form" onSubmit={entrar}>
          <label>
            E-mail
            <div className="input-icon">
              <Mail size={18} />
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="seuemail@email.com"
              />
            </div>
          </label>

          <label>
            Senha
            <div className="input-icon">
              <LockKeyhole size={18} />
              <input
                type="password"
                required
                value={senha}
                onChange={e => setSenha(e.target.value)}
                placeholder="Sua senha"
              />
            </div>
          </label>

          {erro && <div className="error-message">{erro}</div>}

          <button className="primary-button full" disabled={busy}>
            {busy ? 'Entrando...' : 'Entrar no sistema'}
          </button>
        </form>

        <small className="login-foot">
          Gestão organizada, cidade bem cuidada. ❤️
        </small>
      </section>
    </main>
  )
}
