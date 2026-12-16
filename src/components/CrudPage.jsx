
import { useEffect, useMemo, useState } from 'react'
import { Plus, Search, Pencil, Trash2 } from 'lucide-react'
import { supabase } from '../supabase'
import PageTitle from './PageTitle'
import Modal from './Modal'

export default function CrudPage({
  table,
  title,
  eyebrow,
  description,
  fields,
  columns,
  searchKeys = []
}) {
  const [rows, setRows] = useState([])
  const [form, setForm] = useState({})
  const [editing, setEditing] = useState(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function load() {
    const { data, error } = await supabase
      .from(table)
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      setError(error.message)
      return
    }

    setRows(data || [])
  }

  useEffect(() => {
    load()
  }, [table])

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim()

    if (!q) return rows

    return rows.filter(row =>
      searchKeys.some(key =>
        String(row[key] ?? '').toLowerCase().includes(q)
      )
    )
  }, [rows, query, searchKeys])

  function novo() {
    setEditing(null)
    setError('')
    setForm({})
    setOpen(true)
  }

  function editar(row) {
    setEditing(row.id)
    setError('')
    setForm({ ...row })
    setOpen(true)
  }

  async function salvar(e) {
    e.preventDefault()
    setBusy(true)
    setError('')

    const values = {}

    fields.forEach(field => {
      const value = form[field.name]

      if (field.type === 'number') {
        values[field.name] =
          value === '' || value === undefined ? 0 : Number(value)
      } else {
        values[field.name] = value || null
      }
    })

    const result = editing
      ? await supabase.from(table).update(values).eq('id', editing)
      : await supabase.from(table).insert(values)

    if (result.error) {
      setError(result.error.message)
      setBusy(false)
      return
    }

    setBusy(false)
    setOpen(false)
    load()
  }

  async function excluir(id) {
    if (!window.confirm('Tem certeza que deseja excluir este registro?')) {
      return
    }

    const { error } = await supabase
      .from(table)
      .delete()
      .eq('id', id)

    if (error) {
      alert(`Não foi possível excluir: ${error.message}`)
      return
    }

    load()
  }

  return (
    <>
      <PageTitle
        eyebrow={eyebrow}
        title={title}
        description={description}
        action={
          <button className="primary-button" onClick={novo}>
            <Plus size={17} />
            Novo cadastro
          </button>
        }
      />

      <section className="panel">
        <div className="table-toolbar">
          <div className="search-box">
            <Search size={17} />
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder={`Buscar ${title.toLowerCase()}...`}
            />
          </div>

          <span className="count-label">
            {filtered.length} registro(s)
          </span>
        </div>

        {error && !open && (
          <div className="error-message">{error}</div>
        )}

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                {columns.map(col => (
                  <th key={col.label}>{col.label}</th>
                ))}
                <th className="actions-cell">Ações</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map(row => (
                <tr key={row.id}>
                  {columns.map(col => (
                    <td key={col.label}>
                      {col.render
                        ? col.render(row)
                        : row[col.key] || '—'}
                    </td>
                  ))}

                  <td className="actions-cell">
                    <button
                      className="table-action"
                      title="Editar"
                      onClick={() => editar(row)}
                    >
                      <Pencil size={14} />
                    </button>

                    <button
                      className="table-action danger"
                      title="Excluir"
                      onClick={() => excluir(row.id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}

              {!filtered.length && (
                <tr>
                  <td
                    colSpan={columns.length + 1}
                    className="empty-state"
                  >
                    Nenhum registro encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {open && (
        <Modal
          title={editing ? `Editar ${title.toLowerCase()}` : `Novo ${title.toLowerCase()}`}
          onClose={() => setOpen(false)}
        >
          <form className="form-grid" onSubmit={salvar}>
            {fields.map(field => (
              <label
                key={field.name}
                className={field.wide ? 'wide' : ''}
              >
                {field.label}{field.required ? ' *' : ''}

                {field.type === 'textarea' ? (
                  <textarea
                    required={field.required}
                    value={form[field.name] ?? ''}
                    onChange={e =>
                      setForm({ ...form, [field.name]: e.target.value })
                    }
                  />
                ) : (
                  <input
                    type={field.type || 'text'}
                    required={field.required}
                    min={field.min}
                    step={field.step}
                    value={form[field.name] ?? ''}
                    onChange={e =>
                      setForm({ ...form, [field.name]: e.target.value })
                    }
                    placeholder={field.placeholder || ''}
                  />
                )}
              </label>
            ))}

            {error && (
              <div className="error-message wide">{error}</div>
            )}

            <div className="form-actions wide">
              <button
                type="button"
                className="soft-button"
                onClick={() => setOpen(false)}
              >
                Cancelar
              </button>

              <button className="primary-button" disabled={busy}>
                {busy ? 'Salvando...' : 'Salvar cadastro'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </>
  )
}
