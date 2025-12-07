import type { ReactNode } from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Help · FreeNameTrace',
  description: 'Step-by-step guide for parents and teachers to create and print name tracing worksheets.',
}

export default function HelpLayout({ children }: { children: ReactNode }) {
  return children
}
