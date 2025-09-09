import Header from './Header'
import Footer from './Footer'
import './globals.css'
import { Inter, Montserrat, Roboto, Playfair_Display, Merriweather } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })
const montserrat = Montserrat({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'] })
const roboto = Roboto({ subsets: ['latin'], weight: ['300', '400', '500', '700'] });
const playfairDisplay = Playfair_Display({ subsets: ['latin'], weight: ['400', '500', '600', '700'] });
const merriweather = Merriweather({ subsets: ['latin'], weight: ['300', '400', '700'] });

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${montserrat.variable}`} >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}