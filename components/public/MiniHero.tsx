import classes from './MiniHero.module.css';
type MiniHeroProps={
    children:React.ReactNode,
}
export default function MiniHero({children}:MiniHeroProps){
    return (
        <section className={classes.banner}>
        <div className="container">
          {children}
        </div>
        <div className={classes.wave}>
          <svg
            
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0,35 C180,65 360,85 540,65 C720,45 900,10 1080,25 C1260,40 1360,65 1440,55 L1440,100 L0,100 Z"
              fill="var(--background)"
            />
          </svg>
        </div>
        
      </section>
    );
}