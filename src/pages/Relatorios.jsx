
import { useEffect, useState } from 'react'
import {
  Wallet,
  FileText,
  House
} from 'lucide-react'
import PageTitle from '../components/PageTitle'
import { supabase } from '../supabase'

const money = value =>
  Number(value || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  })

export default function Relatorios() {
  const [lancamentos, setLancamentos] = useState([])
  const [pagamentos, setPagamentos] = useState([])
  const [imoveis, setImoveis] = useState(0)

  useEffect(() => {
    async function carregar() {
      const [l, p, i] = await Promise.all([
        supabase.from('lancamentos').select('valor_original, desconto, status'),
        supabase.from('pagamentos').select('valor_pago, ano_referencia'),
        supabase.from('imoveis').select('id', { count: 'exact', head: true })
      ])

      setLancamentos(l.data || [])
      setPagamentos(p.data || [])
      setImoveis(i.count || 0)
    }

    carregar()
  }, [])

  const totalLancado = lancamentos.reduce(
    (sum, x) => sum + Math.max(0, Number(x.valor_original || 0) - Number(x.desconto || 0)),
    0
  )

  const totalPago = pagamentos.reduce(
    (sum, x) => sum + Number(x.valor_pago || 0),
    0
  )

  const emAberto = lancamentos
    .filter(x => !['pago', 'cancelado'].includes(String(x.status || '').toLowerCase()))
    .reduce((sum, x) => sum + Math.max(0, Number(x.valor_original || 0) - Number(x.desconto || 0)), 0)

  return (
    <>
      <PageTitle
        eyebrow="INDICADORES"
        title="Relatórios"
        description="Resumo dos valores e registros cadastrados."
      />

      <div className="report-grid">
        <article className="report-card">
          <div className="stat-icon pink"><FileText /></div>
          <span>Total líquido lançado</span>
          <strong>{money(totalLancado)}</strong>
          <small>{lancamentos.length} lançamento(s)</small>
        </article>

        <article className="report-card">
          <div className="stat-icon peach"><Wallet /></div>
          <span>Total recebido</span>
          <strong>{money(totalPago)}</strong>
          <small>{pagamentos.length} pagamento(s)</small>
        </article>

        <article className="report-card">
          <div className="stat-icon yellow"><House /></div>
          <span>Imóveis cadastrados</span>
          <strong>{imoveis}</strong>
          <small>Registros imobiliários</small>
        </article>
      </div>

      <section className="revenue-card report-balance">
        <div>
          <span className="eyebrow">LANÇAMENTOS EM ABERTO ESTIMADOS</span>
          <h2>{money(emAberto)}</h2>
          <p>Valores de lançamentos que não estão marcados como pagos ou cancelados.</p>
        </div>
      </section>

      <div className="dashboard-tip">
        Relatório informativo com base nos dados cadastrados. O valor em aberto
        não desconta pagamentos parciais automaticamente. ❤️
      </div>
    </>
  )
}
