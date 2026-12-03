export const studioUrl = 'https://nyx-studio-eight.vercel.app/'

const whatsapp = (import.meta.env.VITE_CONTACT_WHATSAPP ?? '').trim().replace(/^\+/, '')
export const contact = {
  whatsapp: /^[1-9]\d{7,14}$/.test(whatsapp) ? whatsapp : '',
  email: (import.meta.env.VITE_CONTACT_EMAIL ?? '').trim(),
  phone: (import.meta.env.VITE_CONTACT_PHONE ?? '').trim(),
}

export const navigation = [
  { label: 'Início', id: 'inicio' },
  { label: 'Destinos', id: 'destinos' },
  { label: 'Experiências', id: 'experiencias' },
  { label: 'Sobre', id: 'sobre' },
  { label: 'Contato', id: 'contato' },
]
