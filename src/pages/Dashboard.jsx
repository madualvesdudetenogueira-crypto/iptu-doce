
import { useEffect, useState } from 'react'
import {
  UsersRound,
  Building2,
  ClipboardList,
  CircleDollarSign,
  ArrowUpRight
} from 'lucide-react'
import PageTitle from '../components/PageTitle'
import { supabase } from '../supabase'

const money = value =>
  Number(value || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  })

export default function Dashboard() {
  const [stats, setStats] = useState({
    contribuintes: 0,
    imoveis: 0,
    lancamentos: 0,
    pagamentos: 0,
    arrecadado: 0,
    pendente: 0
  })

  useEffect(() => {
    async function carregar() {
      const [c, i, l, p] = await Promise.all([
        supabase.from('contribuintes').select('id', { count: 'exact', head: true }),
        supabase.from('imoveis').select('id', { count: 'exact', head: true }),
        supabase.from('lancamentos').select('id, valor_original, desconto, status'),
        supabase.from('pagamentos').select('valor_pago')
      ])

      const lancamentos = l.data || []
      const pagamentos = p.data || []

      setStats({
        contribuintes: c.count || 0,
        imoveis: i.count || 0,
        lancamentos: lancamentos.length,
        pagamentos: pagamentos.length,
        arrecadado: pagamentos.reduce((s, x) => s + Number(x.valor_pago || 0), 0),
        pendente: lancamentos
          .filter(x => !['pago', 'cancelado'].includes(String(x.status || '').toLowerCase()))
          .reduce((s, x) => s + Math.max(0, Number(x.valor_original || 0) - Number(x.desconto || 0)), 0)
      })
    }

    carregar()
  }, [])

  const cards = [
    { label: 'Contribuintes', value: stats.contribuintes, icon: UsersRound, color: 'pink' },
    { label: 'Imóveis registrados', value: stats.imoveis, icon: Building2, color: 'peach' },
    { label: 'Lançamentos', value: stats.lancamentos, icon: ClipboardList, color: 'yellow' },
    { label: 'Pagamentos', value: stats.pagamentos, icon: CircleDollarSign, color: 'rose' }
  ]

  return (
    <>
      <PageTitle
        eyebrow="CENTRAL DE CONTROLE"
        title="Visão geral"
        description="Acompanhe os indicadores da administração tributária."
      />

      <section className="welcome-banner">
        <div>
          <span className="eyebrow">PAINEL ADMINISTRATIVO</span>
          <h2>Bem-vindo ao centro de gestão.</h2>
          <p>Consulte os registros e acompanhe a movimentação do IPTU.</p>
        </div>
        <div className="banner-house">⌂</div>
      </section>

      <div className="stats-grid">
        {cards.map(({ label, value, icon: Icon, color }) => (
          <article className="stat-card" key={label}>
            <div className={`stat-icon ${color}`}>
              <Icon size={20} />
            </div>
            <span>{label}</span>
            <strong>{value}</strong>
            <small><ArrowUpRight size={13} /> Total registrado</small>
          </article>
        ))}
      </div>

      <div className="finance-grid">
        <section className="revenue-card">
          <div>
            <span className="eyebrow">ARRECADAÇÃO REGISTRADA</span>
            <h2>{money(stats.arrecadado)}</h2>
            <p>Soma dos pagamentos cadastrados.</p>
          </div>
          <div className="revenue-doodle">
            <CircleDollarSign size={48} />
          </div>
        </section>

        <section className="revenue-card pending-card">
          <div>
            <span className="eyebrow">VALOR EM ABERTO ESTIMADO</span>
            <h2>{money(stats.pendente)}</h2>
            <p>Lançamentos não marcados como pagos ou cancelados.</p>
          </div>
          <div className="revenue-doodle">
            <ClipboardList size={48} />
          </div>
        </section>
      </div>

      <div className="dashboard-tip">
        Os indicadores são atualizados com os registros disponíveis no banco de dados.
        Confira os cadastros para manter os números corretos.
      </div>
    </>
  )
}
