import Link from 'next/link';
import classes from './CTA.module.css';

export default function CTA(){
    return (
        <section className={classes.section}>
            <div className="container">
                <div className={classes.cta}>
                    <div className={classes.content}>
                        <h2>
                        Skal vi finde en tid til din bedste ven?
                        </h2>
                        <p>Jeg glæder mig til at tage imod jer!</p>
                        <Link href="/book-en-tid" className={`btn btn-outline-white ${classes.button}`}>Book en tid</Link>
                    </div>
                    <img src="/images/cta.png" alt="" />
                </div>
            </div>
        </section>
    )
}