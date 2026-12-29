import classes from './TwoColumnSection.module.css';
type TwoColumnSectionProps={
    left:React.ReactNode,
    right:React.ReactNode,
}
export default function TwoColumnSection({left, right}:TwoColumnSectionProps){
    return (
        <section>
            <div className="container">
                <div className={classes.columns}>
                    <div className={classes.left}>{left}</div>
                    <div className={classes.right}>{right}</div>
                </div>
            </div>
        </section>
    );
}