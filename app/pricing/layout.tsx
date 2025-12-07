import type { ReactNode } from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pricing · FreeNameTrace',
  description: 'Simple pricing for parents and teachers. Upgrade to unlock cursive and class tools.',
}

export default function PricingLayout({ children }: { children: ReactNode }) {
  return children
}
