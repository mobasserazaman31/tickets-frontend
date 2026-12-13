import { ButtonLink } from '../components/Button.tsx'

export default function PlaceholderPage({ eyebrow, title, text, backTo = '/', backLabel = 'Back to home' }: { eyebrow: string; title: string; text: string; backTo?: string; backLabel?: string }) {
  return (
    <section className="placeholder container">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{text}</p>
      <ButtonLink variant="secondary" href={backTo}>{backLabel}</ButtonLink>
    </section>
  )
}
