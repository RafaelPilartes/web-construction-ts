import { COMPANY } from '../../content'
import { useLocale } from '../../hooks/useLocale'
import { WhatsAppIcon } from '../icons'

/** Floating WhatsApp shortcut, the way most people in Angola first contact a builder. */
export function WhatsAppButton({ visible }: { visible: boolean }) {
  const { copy } = useLocale()
  return (
    <a
      href={COMPANY.contacts.whatsapp.href}
      target="_blank"
      rel="noreferrer"
      aria-label={copy.pages.common.whatsapp}
      tabIndex={visible ? undefined : -1}
      className={`press-feedback fixed bottom-5 right-5 z-20 grid size-13 place-items-center rounded-full bg-[#2f6f4f] text-cal shadow-[0_14px_30px_-12px_rgba(31,30,27,0.6)] transition-[opacity,transform] duration-300 ease-[var(--ease-out-quint)] hover-fine:bg-[#28603f] md:bottom-8 md:right-8 ${
        visible ? 'opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <WhatsAppIcon className="size-6" />
    </a>
  )
}
