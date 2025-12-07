import type { ReactNode } from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Compare Plans · FreeNameTrace',
  description: 'See what features are included in Free, Personal and Teacher plans.',
}

export default function ComparePlansLayout({ children }: { children: ReactNode }) {
  return children
}
