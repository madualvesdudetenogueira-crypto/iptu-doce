
import CrudPage from '../components/CrudPage'

const money = value =>
  Number(value || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  })

export default function Lancamentos() {
  return (
    <CrudPage
      table="lancamentos"
      title="Lançamentos"
      eyebrow="GESTÃO DO IPTU"
      description="Cadastre os lançamentos tributários de cada imóvel."
      searchKeys={['inscricao_imobiliaria', 'ano', 'status']}
      fields={[
        { name: 'inscricao_imobiliaria', label: 'Inscrição imobiliária', required: true },
        { name: 'nome_contribuinte', label: 'Nome do contribuinte', required: true },
        { name: 'ano', label: 'Exercício (ano)', type: 'number', required: true, min: '2000' },
        { name: 'valor_original', label: 'Valor do IPTU (R$)', type: 'number', required: true, min: '0', step: '0.01' },
        { name: 'desconto', label: 'Desconto (R$)', type: 'number', min: '0', step: '0.01' },
        { name: 'vencimento', label: 'Data de vencimento', type: 'date', required: true },
        { name: 'status', label: 'Situação', placeholder: 'Em aberto, pago, atrasado ou cancelado' },
        { name: 'observacoes', label: 'Observações', type: 'textarea', wide: true }
      ]}
      columns={[
        { label: 'Inscrição', key: 'inscricao_imobiliaria' },
        { label: 'Contribuinte', key: 'nome_contribuinte' },
        { label: 'Ano', key: 'ano' },
        {
          label: 'Valor',
          render: row => money(Number(row.valor_original || 0) - Number(row.desconto || 0))
        },
        { label: 'Vencimento', key: 'vencimento' },
        { label: 'Situação', key: 'status' }
      ]}
    />
  )
}
