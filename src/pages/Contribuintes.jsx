
import CrudPage from '../components/CrudPage'

export default function Contribuintes() {
  return (
    <CrudPage
      table="contribuintes"
      title="Contribuintes"
      eyebrow="CADASTRO DE PESSOAS"
      description="Gerencie os dados dos responsáveis pelos imóveis."
      searchKeys={['nome', 'cpf_cnpj', 'telefone', 'email']}
      fields={[
        { name: 'nome', label: 'Nome completo / Razão social', required: true, wide: true },
        { name: 'cpf_cnpj', label: 'CPF / CNPJ' },
        { name: 'tipo_pessoa', label: 'Tipo de pessoa', placeholder: 'Física ou Jurídica' },
        { name: 'telefone', label: 'Telefone' },
        { name: 'email', label: 'E-mail', type: 'email' },
        { name: 'endereco', label: 'Endereço para correspondência', wide: true },
        { name: 'observacoes', label: 'Observações', type: 'textarea', wide: true }
      ]}
      columns={[
        { label: 'Nome', key: 'nome' },
        { label: 'CPF / CNPJ', key: 'cpf_cnpj' },
        { label: 'Telefone', key: 'telefone' },
        { label: 'E-mail', key: 'email' }
      ]}
    />
  )
}
