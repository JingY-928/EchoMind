import type { ReactNode } from 'react'

type PageCardProps = {
  children: ReactNode
  className?: string
}

export function PageCard({ children, className = '' }: PageCardProps) {
  return <section className={`paper-panel rounded-[24px] p-5 ${className}`}>{children}</section>
}
