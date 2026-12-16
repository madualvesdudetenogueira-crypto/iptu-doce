
import CrudPage from '../components/CrudPage'

export default function Imoveis() {
  return (
    <CrudPage
      table="imoveis"
      title="Imóveis"
      eyebrow="CADASTRO IMOBILIÁRIO"
      description="Registre os imóveis e seus dados cadastrais."
      searchKeys={['inscricao_imobiliaria', 'endereco', 'bairro', 'cidade']}
      fields={[
        { name: 'inscricao_imobiliaria', label: 'Inscrição imobiliária', required: true },
        { name: 'proprietario_nome', label: 'Nome do proprietário', required: true },
        { name: 'cpf_cnpj_proprietario', label: 'CPF / CNPJ do proprietário' },
        { name: 'tipo_imovel', label: 'Tipo do imóvel', placeholder: 'Residencial, comercial, terreno...' },
        { name: 'endereco', label: 'Endereço', required: true, wide: true },
        { name: 'numero', label: 'Número' },
        { name: 'bairro', label: 'Bairro' },
        { name: 'cidade', label: 'Cidade' },
        { name: 'area_terreno', label: 'Área do terreno (m²)', type: 'number', min: '0', step: '0.01' },
        { name: 'area_construida', label: 'Área construída (m²)', type: 'number', min: '0', step: '0.01' },
        { name: 'valor_venal', label: 'Valor venal (R$)', type: 'number', min: '0', step: '0.01' },
        { name: 'observacoes', label: 'Observações', type: 'textarea', wide: true }
      ]}
      columns={[
        { label: 'Inscrição', key: 'inscricao_imobiliaria' },
        { label: 'Proprietário', key: 'proprietario_nome' },
        { label: 'Endereço', key: 'endereco' },
        { label: 'Bairro', key: 'bairro' },
        {
          label: 'Valor venal',
          render: row => Number(row.valor_venal || 0).toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
          })
        }
      ]}
    />
  )
}
