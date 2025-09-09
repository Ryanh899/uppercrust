'use client'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import Image from 'next/image'
export default function Header() {
    const router = useRouter()
    const pathname = usePathname()

    const isActive = (pathname) => {
        return router.pathname === pathname ? 'nav-link active' : 'nav-link'
    }

    return (
        <header>
            <div className="container"  >
                <div className="header-content">
                    {/* <Link href="/" className="logo">
            Uppercrust Pizza
          </Link> */}
                    <Image src="/uppercrust-logo.jpg" alt="Delicious pizza with fresh ingredients" width={225} height={125} style={{ borderRadius: '15px', }} />
                    <nav  >
                        <ul style={{ alignItems: 'center', fontFamily: 'Roboto, sans-serif'}} >
                            <li >
                                <Link href="/" >
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/menu" className={isActive('/menu')}>
                                    Menu
                                </Link>
                            </li>
                            <li>
                                <Link href="/locations" className={isActive('/locations')}>
                                    Locations
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className={isActive('/about')}>
                                    About
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className={isActive('/contact')}>
                                    Contact
                                </Link>
                            </li>
                                <Link href="/contact" className={isActive('/contact')}>
                                    <button className="order-button" >
                                        Order Now
                                    </button>
                                </Link>
                        </ul>
                    </nav>
                </div>
            </div>
        </header>
    )
}