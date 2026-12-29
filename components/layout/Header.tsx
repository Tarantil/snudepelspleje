
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import classes from './Header.module.css';

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    const closeMenu = () => setIsOpen(false);

    return (
        <header className={classes.header}>
            <div className={`container ${classes.wrapper}`}>
                <Link href="/" className={classes.logo} onClick={closeMenu}>
                    <img src="/images/logo.svg" alt="Snudepelspleje" />
                </Link>

                <nav className={`${classes.nav} ${isOpen ? classes.open : ''}`}>
                    <ul>
                        <li>
                            <Link href="/priser" onClick={closeMenu}>
                                Priser
                            </Link>
                        </li>
                        <li>
                            <Link href="/galleri" onClick={closeMenu}>
                                Galleri
                            </Link>
                        </li>
                        <li>
                            <Link href="/om-mig" onClick={closeMenu}>
                                Om mig
                            </Link>
                        </li>
                    </ul>

                    <Link
                        href="/book-en-tid"
                        className={`btn ${classes.mobileBooking}`}
                        onClick={closeMenu}
                    >
                        Book en tid
                    </Link>
                </nav>

                <Link href="/book-en-tid" className={`btn ${classes.desktopBooking}`}>
                    Book en tid
                </Link>

                <button
                    type="button"
                    className={classes.menuButton}
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label={isOpen ? 'Luk menu' : 'Åbn menu'}
                    aria-expanded={isOpen}
                    aria-controls="mobile-navigation"
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>
        </header>
    );
}
