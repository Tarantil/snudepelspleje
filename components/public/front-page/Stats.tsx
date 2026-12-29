import classes from './Stats.module.css';
type Stat = {
    icon: React.ReactNode;
    title: string;
    description?: string;
};

type StatsProps = {
    items: Stat[];
    variant?: 'compact' | 'detailed';
};
export default function Stats({items, variant }:StatsProps){
    return (
        <section className={classes.section}>
        <div className="container">
            <div
            className={`${classes.stats} ${variant && classes[variant]}`}
            style={{ '--columns': items.length } as React.CSSProperties}
        >
                {items.map(item => (
                    <div key={item.title} className={classes.item}>
                        {item.icon}
                        {variant==='detailed' ? (
                            <>
                                <h4>{item.title}</h4>
                                <p>{item.description}</p>
                            </>
                        ) : (
                            <p>{item.title}</p>
                        )
                        }
                        
                    </div>
                ))}
            </div>
        </div>
        </section>
    );
}