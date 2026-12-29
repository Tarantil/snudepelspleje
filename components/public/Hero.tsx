import Link from 'next/link';
import classes from './Hero.module.css';
type HeroProps={
    children:React.ReactNode,
    image:string,
    limitHeight?:boolean,
    link?:{
        url:string,
        title:string
    }
}
export default function Hero({children, image, limitHeight, link}:HeroProps){
    return (
        <section className={`${classes.hero} ${limitHeight?classes.limitHeight:''}`}>
            <div className="container">
                <div className={classes.content}>
                    {children}
                    {link && <Link href={link.url} className={`btn ${classes.btn}`}>{link.title}</Link>}
                </div>
            </div>
            <img src={image} alt="" className={classes.heroImg}/>
            <svg className={classes.bubble1} width="922" height="598" viewBox="0 0 922 598" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8.9306 554.104C-21.0693 518.604 187.836 311.268 240.931 144.103C326.286 5.03697 477.431 -5.78044 556.931 13.1035C636.431 31.9874 697 157.103 832.431 68.6035C967.861 -19.8964 902.432 261.825 876.431 567.604C787.488 610.478 38.9305 589.604 8.9306 554.104Z" fill="#F4E8D7" strokeWidth="12" stroke="#F4E8D7"/>
            </svg>
            <svg className={classes.bubble2} width="654" height="603" viewBox="0 0 654 603" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.6266 524.652C-14.3723 470.33 64.1996 251.331 191.618 111.892C297.697 13.5159 357.436 3.69135 464.106 6.36488C604.042 18.8314 617.056 51.881 637.598 111.892C663.053 196.814 642.499 506.626 568.101 568.733C493.703 630.84 35.6254 578.974 10.6266 524.652Z" fill="#D0E9E0" strokeWidth="12" stroke="#D0E9E0"/>
            </svg>


        </section>
    );
}