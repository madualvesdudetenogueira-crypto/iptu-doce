
import CrudPage from '../components/CrudPage'

const money = value =>
  Number(value || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  })

export default function Pagamentos() {
  return (
    <CrudPage
      table="pagamentos"
      title="Pagamentos"
      eyebrow="ARRECADAÇÃO"
      description="Registre pagamentos recebidos e consulte o histórico."
      searchKeys={['inscricao_imobiliaria', 'nome_contribuinte', 'forma_pagamento']}
      fields={[
        { name: 'inscricao_imobiliaria', label: 'Inscrição imobiliária', required: true },
        { name: 'nome_contribuinte', label: 'Nome do contribuinte', required: true },
        { name: 'ano_referencia', label: 'Ano de referência', type: 'number', required: true },
        { name: 'valor_pago', label: 'Valor pago (R$)', type: 'number', required: true, min: '0.01', step: '0.01' },
        { name: 'data_pagamento', label: 'Data do pagamento', type: 'date', required: true },
        { name: 'forma_pagamento', label: 'Forma de pagamento', placeholder: 'Dinheiro, cartão, transferência, etc.' },
        { name: 'comprovante', label: 'Número do comprovante' },
        { name: 'observacoes', label: 'Observações', type: 'textarea', wide: true }
      ]}
      columns={[
        { label: 'Inscrição', key: 'inscricao_imobiliaria' },
        { label: 'Contribuinte', key: 'nome_contribuinte' },
        { label: 'Ano', key: 'ano_referencia' },
        { label: 'Data', key: 'data_pagamento' },
        {
          label: 'Valor pago',
          render: row => money(row.valor_pago)
        },
        { label: 'Forma', key: 'forma_pagamento' }
      ]}
    />
  )
}
