import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'nav'
  children: ReactNode
}

export function Button({ variant = 'primary', children, ...props }: ButtonProps) {
  const className = variant === 'nav' ? 'nav-signin' : 'button button-primary'

  return <button {...props} className={className} type="button">{children}</button>
}

type ButtonLinkProps = {
  href: string
  variant: 'primary' | 'secondary'
  children: ReactNode
}

export function ButtonLink({ href, variant, children }: ButtonLinkProps) {
  return <Link className={`button button-${variant}`} to={href}>{children}</Link>
}
