import type { ReactNode } from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pricing · FreeNameTrace',
  description: 'Simple pricing for parents and teachers. Free, Personal, and Teacher plans with clean PDFs, cursive, and classroom tools.',
  keywords: ['pricing', 'name tracing plans', 'personal vs teacher', 'classroom tools', 'clean pdf export']
}

export default function PricingLayout({ children }: { children: ReactNode }) {
  return children
}
