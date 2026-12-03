import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Copy } from 'lucide-react'
import { CompassMark, Eyebrow, Topography } from '../components/ui'
import { contact } from '../config/site'
import { destinations } from '../data/travel'

type Props = { selected: { name: string; change: number } }
const fieldNames = ['nome', 'email', 'telefone', 'destino', 'viajantes', 'data', 'mensagem'] as const
type Field = (typeof fieldNames)[number]
const required: Field[] = ['nome', 'email', 'telefone', 'destino', 'viajantes', 'data', 'mensagem']

function labelDate() {
  const today = new Date()
  return today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0')
}

export default function Contact({ selected }: Props) {
  const [destination, setDestination] = useState(selected.name)
  const [summary, setSummary] = useState('')
  const [copyStatus, setCopyStatus] = useState('')
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const form = useRef<HTMLFormElement>(null)
  const output = useRef<HTMLTextAreaElement>(null)
  useEffect(() => {
    if (!selected.name) return
    setDestination(selected.name)
    setSummary('')
    setCopyStatus('')
  }, [selected])

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const values = Object.fromEntries(fieldNames.map((field) => [field, String(data.get(field) ?? '').trim()])) as Record<Field, string>
    const validation: Partial<Record<Field, string>> = {}
    for (const field of required) if (!values[field]) validation[field] = 'Preencha este campo.'
    if (values.nome && values.nome.length < 2) validation.nome = 'Informe um nome válido.'
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) validation.email = 'Informe um e-mail válido.'
    const digits = values.telefone.replace(/\D/g, '')
    if (values.telefone && (digits.length < 8 || digits.length > 15 || !/^[\d+()\s.-]+$/.test(values.telefone))) validation.telefone = 'Informe um telefone válido, com DDD.'
    if (values.viajantes && (!/^\d+$/.test(values.viajantes) || Number(values.viajantes) < 1 || Number(values.viajantes) > 99)) validation.viajantes = 'Informe uma quantidade de 1 a 99.'
    if (values.data && (!/^\d{4}-\d{2}-\d{2}$/.test(values.data) || values.data < labelDate() || !Number.isFinite(Date.parse(values.data)))) validation.data = 'Informe a data de hoje ou uma data futura.'
    setErrors(validation)
    const invalid = fieldNames.find((field) => validation[field])
    if (invalid) { form.current?.querySelector<HTMLElement>('[name="' + invalid + '"]')?.focus(); return }
    const [year, month, day] = values.data.split('-')
    setCopyStatus('')
    setSummary([
      'ATLAS — Solicitação de planejamento', '', 'Nome: ' + values.nome, 'E-mail: ' + values.email,
      'Telefone: ' + values.telefone, 'Destino: ' + values.destino, 'Viajantes: ' + values.viajantes,
      'Data prevista: ' + day + '/' + month + '/' + year, '', 'Mensagem: ' + values.mensagem,
    ].join('\n'))
  }

  useEffect(() => { if (summary) output.current?.focus() }, [summary])

  async function copy() {
    try {
      await navigator.clipboard.writeText(summary)
      setCopyStatus('Resumo copiado.')
    } catch {
      output.current?.focus()
      output.current?.select()
      setCopyStatus('Texto selecionado. Use a opção de copiar do seu dispositivo.')
    }
  }

  function props(field: Field) {
    return { name: field, id: 'contact-' + field, required: true, 'aria-invalid': !!errors[field], 'aria-describedby': errors[field] ? 'error-' + field : undefined }
  }
  const error = (field: Field) => errors[field] && <span className="field-error" id={'error-' + field}>{errors[field]}</span>
  const whatsappUrl = contact.whatsapp && summary ? 'https://wa.me/' + contact.whatsapp + '?text=' + encodeURIComponent(summary) : ''
  const emailUrl = contact.email && summary ? 'mailto:' + contact.email + '?subject=' + encodeURIComponent('Minha próxima viagem com a ATLAS') + '&body=' + encodeURIComponent(summary) : ''

  return <section id="contato" className="section contact">
    <Topography className="contact-topography" />
    <div className="wrap contact-grid">
      <div className="contact-intro" data-reveal>
        <Eyebrow>Planeje sua viagem</Eyebrow><h2>Sua próxima história <em>começa aqui.</em></h2>
        <p>Conte-nos como você imagina sua próxima viagem e descubra novas possibilidades com a ATLAS.</p>
        <CompassMark />
        {contact.phone && <a className="text-link" href={'tel:' + contact.phone.replace(/[^+\d]/g, '')}>{contact.phone}</a>}
      </div>
      <div className="contact-content">
        {!contact.whatsapp && !contact.email && <p className="contact-demo" id="contact-demo">Demonstração de portfólio. Você pode copiar o resumo da solicitação após preencher o formulário.</p>}
        <form ref={form} className="contact-form" noValidate onSubmit={submit} aria-describedby={!contact.whatsapp && !contact.email ? 'contact-demo' : undefined} onChange={() => { if (summary) { setSummary(''); setCopyStatus('') } }}>
          <div className="contact-field"><label htmlFor="contact-nome">Nome<input {...props('nome')} autoComplete="name" maxLength={120} placeholder="Nome completo" /></label>{error('nome')}</div>
          <div className="contact-field"><label htmlFor="contact-email">E-mail<input {...props('email')} type="email" autoComplete="email" maxLength={150} placeholder="Seu melhor e-mail" /></label>{error('email')}</div>
          <div className="contact-field"><label htmlFor="contact-telefone">Telefone<input {...props('telefone')} type="tel" autoComplete="tel" maxLength={30} placeholder="Telefone com DDD" /></label>{error('telefone')}</div>
          <div className="contact-field"><label htmlFor="contact-destino">Destino de interesse<select {...props('destino')} value={destination} onChange={(event) => setDestination(event.target.value)}>
            <option value="">Selecione</option>{destinations.map(({ name }) => <option key={name}>{name}</option>)}<option>Outro destino</option><option>Quero descobrir</option>
          </select></label>{error('destino')}</div>
          <div className="contact-field"><label htmlFor="contact-viajantes">Quantidade de viajantes<input {...props('viajantes')} type="number" min={1} max={99} placeholder="Ex. 2" /></label>{error('viajantes')}</div>
          <div className="contact-field"><label htmlFor="contact-data">Data prevista<input {...props('data')} type="date" min={labelDate()} /></label>{error('data')}</div>
          <div className="contact-field contact-message"><label htmlFor="contact-mensagem">Mensagem<textarea {...props('mensagem')} rows={3} maxLength={1600} placeholder="Como você imagina essa viagem?" /></label>{error('mensagem')}</div>
          <button type="submit" className="button button-gold" data-magnet>Começar minha jornada</button>
        </form>
        {summary && <div className="contact-summary">
          <label htmlFor="contact-summary">Resumo da solicitação</label>
          <textarea id="contact-summary" ref={output} rows={7} readOnly value={summary} />
          <div><button className="button button-outline" type="button" onClick={() => void copy()}><Copy size={16} />Copiar resumo</button>
            {whatsappUrl && <a className="button button-gold" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Abrir no WhatsApp</a>}
            {emailUrl && <a className="button button-outline" href={emailUrl}>Abrir no e-mail</a>}
          </div>
          <span role="status">{copyStatus}</span>
        </div>}
      </div>
    </div>
  </section>
}
