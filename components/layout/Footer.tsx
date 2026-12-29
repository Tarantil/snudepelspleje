import Link from 'next/link';
import classes from './Footer.module.css';
export default function Footer(){
    return (
        <footer className={classes.footer}>
            <div className={`container ${classes.wrapper}`}>
                <Link href='/' className={classes.logo}>
                    <img src="/images/logo.svg" alt="Snudepelspleje footer" />
                </Link>
                <nav>
                    <ul>
                        <li>
                            <Link href="/priser">Priser</Link>
                        </li>
                        <li>
                            <Link href="/galleri">Galleri</Link>
                        </li>
                        <li>
                            <Link href="/om-mig">Om mig</Link>
                        </li>
                    </ul>
                </nav>
            </div>
        </footer>
    );
}