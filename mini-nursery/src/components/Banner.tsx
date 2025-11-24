import type { ReactNode } from 'react'

interface BannerProps {
  children: ReactNode
}

export default function Banner({ children }: BannerProps) {
  return (
    <div className="container mb-4">
      <div className="p-4 rounded bg-light">
        {children}
      </div>
    </div>
  )
}
