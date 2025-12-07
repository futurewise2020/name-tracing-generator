import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import Script from 'next/script'
import './globals.css'
import { SiteHeader } from '../src/components/SiteHeader'
import { SiteFooter } from '../src/components/SiteFooter'
import { THEME } from '../src/lib/config'

export const metadata: Metadata = {
  title: {
    default: 'FreeNameTrace — Free Name Tracing Worksheet Generator',
    template: '%s · FreeNameTrace',
  },
  description: 'Create free printable name tracing worksheets for preschool and kindergarten. Customizable cursive and print handwriting practice for teachers and parents. Montessori-friendly.',
  keywords: [
    'name tracing',
    'handwriting worksheets',
    'preschool name tracing',
    'kindergarten handwriting',
    'cursive practice',
    'montessori handwriting',
    'zaner bloser lines',
    'svg to pdf worksheets',
    'printable name worksheet',
    'teacher classroom tools',
    'tracing sheets printable pdf',
    'name practice worksheets',
    'worksheet generator online',
    'kids handwriting tracing',
    'pre k writing practice',
    'kinder tracing letters',
    'grade 1 handwriting lines'
  ],
  openGraph: {
    siteName: 'FreeNameTrace',
    title: 'FreeNameTrace — Name Tracing Worksheets',
    description: 'Create free printable name tracing worksheets for preschool and kindergarten. Customizable cursive and print handwriting practice for teachers and parents.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FreeNameTrace — Name Tracing Worksheets',
    description: 'Create free printable name tracing worksheets for preschool and kindergarten. Customizable cursive and print handwriting practice for teachers and parents.',
  },
  alternates: { canonical: '/' },
}


export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-US">
      <body style={{ backgroundColor: THEME.cream }} className={`font-sans text-charcoal antialiased min-h-screen flex flex-col`}>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-G98TDW03CE" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-G98TDW03CE');
          `}
        </Script>
        <SiteHeader />
        <div className="flex-1">
          {children}
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({
          '@context':'https://schema.org',
          '@type':'SoftwareApplication',
          name:'FreeNameTrace',
          applicationCategory:'EducationalApplication',
          operatingSystem:'Web',
          description:'Create free printable name tracing worksheets for preschool and kindergarten. Customizable cursive and print handwriting practice for teachers and parents. Montessori-friendly.',
          offers:[
            { '@type':'Offer', name:'Personal', price:'5', priceCurrency:'USD', availability:'https://schema.org/InStock' },
            { '@type':'Offer', name:'Teacher', price:'19', priceCurrency:'USD', availability:'https://schema.org/InStock' }
          ]
        })}} />
        <SiteFooter />
      </body>
    </html>
  )
}
